// Garde commune des routes /mcp et A2A : débit par IP, clé Bearer, taille du corps, en-têtes de sécurité.
export const MAX_CORPS = 64 * 1024; // 64 Kio
const env = () => process.env as Record<string, string | undefined>;
export const cles = (nom: string) => (env()[nom] ?? "").split(",").map((k) => k.trim()).filter(Boolean);
export const limiteDebit = () => parseInt(env()["KEO_RATE_LIMIT"] ?? "30", 10) || 30;

const EN_TETES = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...EN_TETES, ...headers } });

/** Recopie une réponse en y ajoutant les en-têtes de sécurité (le corps reste un flux). */
export function securiser(res: Response): Response {
  const headers = new Headers(res.headers);
  for (const [k, v] of Object.entries(EN_TETES)) headers.set(k, v);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

/** Seul cf-connecting-ip est fiable : la plateforme le réécrit ; x-forwarded-for est fourni par le client. */
export const ipClient = (request: Request) => request.headers.get("cf-connecting-ip") ?? "?";

/** Compteur partagé entre instances dans la base (IP hachée en SHA-256, jamais stockée en clair).
 *  Base indisponible : on laisse passer et on le journalise. */
export async function debitDepasse(prefixe: string, ip: string): Promise<boolean> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(prefixe + ip));
    const ipHash = Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, "0")).join("");
    const { data, error } = await supabaseAdmin.rpc("keo_rate_hit", { p_ip_hash: ipHash, p_limit: limiteDebit() });
    if (error) { console.error(`keo.garde compteur de débit indisponible (${prefixe})`); return false; }
    return data === true;
  } catch {
    console.error(`keo.garde compteur de débit indisponible (${prefixe})`);
    return false;
  }
}

function safeEqual(a: string, b: string) {
  let d = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return d === 0;
}
/** Bearer comparé en temps constant à chacune des clés (sans sortie anticipée). */
export function bearerValide(request: Request, valides: string[]) {
  const auth = request.headers.get("authorization") ?? "";
  if (!auth.toLowerCase().startsWith("bearer ")) return false;
  const fournie = auth.slice(7).trim();
  let ok = false;
  for (const k of valides) if (safeEqual(fournie, k)) ok = true;
  return ok;
}

/** Lit le corps sans dépasser MAX_CORPS ; null si trop gros. */
export async function lireCorps(request: Request): Promise<Uint8Array | null> {
  const annonce = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(annonce) && annonce > MAX_CORPS) return null;
  if (!request.body) return new Uint8Array(0);
  const reader = request.body.getReader();
  const morceaux: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > MAX_CORPS) { await reader.cancel().catch(() => undefined); return null; }
    morceaux.push(value);
  }
  const out = new Uint8Array(total);
  let o = 0;
  for (const m of morceaux) { out.set(m, o); o += m.length; }
  return out;
}

export const corpsTropGros = () => json({ erreur: "[BLOQUÉ] corps de requête > 64 Kio" }, 413);

/** keo_read : paramètres invalides (curseur surtout) → erreur JSON-RPC -32602, comme le serveur local.
 *  La bibliothèque MCP (SDK 2.3.1) renvoie toute erreur d'outil, validation comprise, en résultat
 *  isError : ce contrôle, placé devant elle, garde le code -32602. Toute autre requête, ou tout
 *  imprévu : null, et la bibliothèque répond comme avant. */
export async function refusParametresMcp(request: Request): Promise<Response | null> {
  try {
    if (request.method !== "POST") return null;
    const msg: unknown = JSON.parse(await request.clone().text());
    if (!msg || typeof msg !== "object" || Array.isArray(msg)) return null;
    const m = msg as { id?: unknown; method?: unknown; params?: { name?: unknown; arguments?: unknown } };
    if (m.method !== "tools/call" || m.id === undefined || m.id === null) return null;
    if (!m.params || typeof m.params !== "object" || m.params.name !== "keo_read") return null;
    const args = m.params.arguments;
    if (!args || typeof args !== "object" || Array.isArray(args)) return null;
    const { verifierLecture } = await import("./core");
    const erreur = await verifierLecture(args as Record<string, unknown>);
    if (erreur === null) return null;
    return json({ jsonrpc: "2.0", id: m.id, error: { code: -32602, message: `Invalid params: ${erreur}` } });
  } catch {
    return null;
  }
}

/** Garde de /mcp : public par défaut ; clé exigée seulement si KEO_MCP_API_KEYS est définie.
 *  Renvoie un refus, ou la requête à transmettre (corps relu et borné). */
export async function gardeMcp(request: Request): Promise<{ refus: Response } | { request: Request }> {
  if (await debitDepasse("keo-mcp:", ipClient(request))) {
    console.warn("keo.mcp 429 débit dépassé");
    return { refus: json({ erreur: "[BLOQUÉ] trop de requêtes, réessayez dans une minute" }, 429, { "Retry-After": "60" }) };
  }
  const valides = cles("KEO_MCP_API_KEYS");
  if (valides.length && !bearerValide(request, valides)) {
    console.warn("keo.mcp 401 clé absente ou invalide");
    return { refus: json({ erreur: "[BLOQUÉ] authentification requise (Bearer)" }, 401, { "WWW-Authenticate": "Bearer" }) };
  }
  if (request.method === "GET" || request.method === "HEAD" || !request.body) return { request };
  const corps = await lireCorps(request);
  if (!corps) return { refus: corpsTropGros() };
  return { request: new Request(request.url, { method: request.method, headers: request.headers, body: corps as BodyInit }) };
}
