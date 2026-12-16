# Message pour l'agent Lovable — projet « KEO Knowledge Bridge »

Texte à envoyer tel quel (connecteur Lovable, ou fenêtre de discussion de l'éditeur Lovable), à partir
de la ligne « Correctif de l'outil MCP ». Il a été généré à partir des fichiers testés de
`fichiers-corriges/` ; le résultat attendu se vérifie avec `SHA256SUMS`.

---

Correctif de l'outil MCP `keo_read` : pagination par curseur (`cursor` en entrée, `nextCursor` en
sortie), avec le même contrat que le serveur local Python du dépôt KEO. Applique exactement les 5
changements ci-dessous, sans reformater le code et sans toucher à d'autres fichiers. Ne modifie pas
`src/routes/mcp.ts` (généré) ni `.lovable/mcp/manifest.json` à la main. Ensuite, lance les tests
(`vitest run`) et donne-moi le résultat brut.

## 1. `src/lib/keo/core.ts` — trois modifications

**1a.** Juste après la ligne `export class ToolError extends Error {}`, ajoute :

```ts
/** Paramètres invalides (curseur surtout) : erreur JSON-RPC -32602 quand l'appel passe par
 *  refusParametresMcp (src/server.ts), résultat isError sinon. */
export class InvalidParams extends ToolError {}
```

**1b.** Juste avant la ligne `export async function callTool(name: string, args: Args): Promise<string> {`, ajoute ce bloc (il se termine par une ligne vide) :

```ts
// Pagination de keo_read : même curseur que le serveur local Python (keo_mcp_server.py), donc
// un curseur de l'un vaut pour l'autre. Curseur opaque : « k1 » + base64url(« position.taille.marque »),
// marque = 8 premiers caractères hexadécimaux du SHA-256 du chemin.
export const CURSOR_RE = /^k1[A-Za-z0-9_-]{4,80}$/;
const pathTag = async (path: string) => (await sha256Hex(new TextEncoder().encode(path))).slice(0, 8);

async function cursorEncode(path: string, offset: number, limit: number): Promise<string> {
  const b = btoa(`${offset}.${limit}.${await pathTag(path)}`);
  return "k1" + b.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function cursorDecode(cursor: unknown, path: string, total: number): Promise<[number, number]> {
  const inconnu = () => new InvalidParams("[BLOQUÉ] cursor invalide : format inconnu");
  if (typeof cursor !== "string" || !CURSOR_RE.test(cursor)) throw inconnu();
  const corps = cursor.slice(2).replace(/-/g, "+").replace(/_/g, "/");
  let payload: string;
  try { payload = atob(corps + "=".repeat((4 - (corps.length % 4)) % 4)); } catch { throw inconnu(); }
  const m = /^(\d{1,9})\.(\d{1,6})\.([0-9a-f]{8})$/.exec(payload);
  if (!m) throw inconnu();
  const off = Number(m[1]);
  const lim = Number(m[2]);
  if (m[3] !== (await pathTag(path))) throw new InvalidParams("[BLOQUÉ] cursor invalide : il appartient à un autre fichier");
  if (!(off >= 0 && off < total) || !(lim >= 1 && lim <= MAX_CHARS)) throw new InvalidParams("[BLOQUÉ] cursor invalide : hors limites");
  return [off, lim];
}

/** Position et taille de la tranche demandée ; InvalidParams si les paramètres sont invalides. */
async function bornesLecture(args: Args, path: string, total: number): Promise<[number, number]> {
  const cursor = args["cursor"] === "" ? undefined : args["cursor"]; // cursor vide = absent (premier appel)
  let off: number;
  let lim: number;
  if (cursor !== undefined && cursor !== null) {
    if (args["offset"] !== undefined && args["offset"] !== null)
      throw new InvalidParams("[BLOQUÉ] offset et cursor ne vont pas ensemble : renvoyer nextCursor seul");
    [off, lim] = await cursorDecode(cursor, path, total);
  } else {
    off = int(args["offset"], 0);
    lim = MAX_CHARS;
  }
  if (args["limit"] !== undefined && args["limit"] !== null) lim = int(args["limit"], MAX_CHARS);
  if (off < 0) throw new InvalidParams("[BLOQUÉ] offset doit être un entier positif ou nul");
  if (lim < 1) throw new InvalidParams(`[BLOQUÉ] limit doit être un entier entre 1 et ${MAX_CHARS}`);
  return [off, Math.min(lim, MAX_CHARS)];
}

/** Une tranche. Première ligne : position et nextCursor ; dernière ligne, s'il reste du texte :
 *  « [suite : offset=N] », inchangée pour les clients existants (orchestrateur compris).
 *  Tranche exacte = texte après la première ligne, moins ce suffixe « \n[suite : offset=N] ». */
async function readPage(args: Args): Promise<string> {
  const path = String(args["path"]);
  const text = cachedText(path, zipBytes(path));
  if (text === null) throw new ToolError("[INDISPONIBLE ICI] fichier binaire : utiliser local_sha256");
  const total = cpLen(text);
  const [off, lim] = await bornesLecture(args, path, total);
  const part = cpSlice(text, off, off + lim);
  const end = off + cpLen(part);
  const etat = end < total ? `nextCursor=${await cursorEncode(path, end, lim)} (ou offset=${end})` : "nextCursor=null (fin du fichier)";
  const more = end < total ? `\n[suite : offset=${end}]` : "";
  return `[${path} | caractères ${off}-${end} sur ${total} | ${etat}]\n${part}${more}`;
}

/** Contrôle des paramètres de keo_read sans lire la tranche : message de l'InvalidParams, ou null
 *  (appel valide, ou autre refus laissé à l'outil). Sert à refusParametresMcp (-32602). */
export async function verifierLecture(args: Args): Promise<string | null> {
  try {
    borner(args);
    const path = String(args["path"]);
    const text = cachedText(path, zipBytes(path));
    if (text !== null) await bornesLecture(args, path, cpLen(text));
    return null;
  } catch (e) {
    return e instanceof InvalidParams ? e.message : null;
  }
}
```

**1c.** Dans `callTool`, remplace tout ce bloc :

```ts
  if (name === "keo_read") {
    const path = String(args["path"]);
    const text = cachedText(path, zipBytes(path));
    if (text === null) throw new ToolError("[INDISPONIBLE ICI] fichier binaire : utiliser local_sha256");
    const off = int(args["offset"], 0);
    const lim = Math.min(int(args["limit"], MAX_CHARS), MAX_CHARS);
    const total = cpLen(text);
    const part = cpSlice(text, off, off + lim);
    const end = off + cpLen(part);
    const more = end < total ? `\n[suite : offset=${end}]` : "";
    return `[${path} | caractères ${off}-${end} sur ${total}]\n${part}${more}`;
  }
```

par cette seule ligne :

```ts
  if (name === "keo_read") return readPage(args);
```

## 2. `src/lib/mcp/tools/keo_read.ts` — remplace tout le fichier par :

```ts
import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { runTool, MAX_CHARS } from "../../keo/core";

export default defineTool({
  name: "keo_read",
  title: "KEO — lire un fichier",
  description:
    "Lit un fichier texte du ZIP KEO, par tranches. Chemin au format '<zip-interne>.zip/<chemin>' tel que donné par keo_list. " +
    "La première ligne de chaque réponse donne nextCursor : le renvoyer tel quel dans cursor pour lire la tranche suivante, jusqu'à nextCursor=null.",
  inputSchema: {
    path: z.string(),
    offset: z.number().int().min(0).optional().describe("Premier caractère (défaut 0)."),
    limit: z.number().int().min(1).max(MAX_CHARS).optional(),
    cursor: z.string().regex(/^(k1[A-Za-z0-9_-]{4,80})?$/).optional().describe("nextCursor de la réponse précédente, tel quel. Pas avec offset."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async (args) => {
    const r = await runTool("keo_read", { ...args });
    return { content: [{ type: "text", text: r.text }], isError: r.isError };
  },
});
```

## 3. `src/lib/keo/guard.server.ts` — juste avant la ligne `/** Garde de /mcp : public par défaut ; …`, ajoute ce bloc (suivi d'une ligne vide) :

```ts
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
```

## 4. `src/server.ts` — dans la branche `/mcp`, remplace ces lignes :

```ts
        const { gardeMcp, securiser } = await import("./lib/keo/guard.server");
        const g = await gardeMcp(request);
        if ("refus" in g) return g.refus;
        return securiser(await handler.fetch(g.request, env, ctx));
```

par :

```ts
        const { gardeMcp, refusParametresMcp, securiser } = await import("./lib/keo/guard.server");
        const g = await gardeMcp(request);
        if ("refus" in g) return g.refus;
        // keo_read : paramètres invalides (curseur) → erreur JSON-RPC -32602, avant la bibliothèque.
        const invalide = await refusParametresMcp(g.request);
        if (invalide) return invalide;
        return securiser(await handler.fetch(g.request, env, ctx));
```

## 5. Crée `src/test/keo-read-curseur.test.ts` avec exactement ce contenu :

```ts
import { describe, it, expect } from "vitest";
import { callTool, runTool, verifierLecture, InvalidParams, MASTER_PATH, MASTER_RAW_SHA, MAX_CHARS, master, sha256Hex } from "@/lib/keo/core";
import { refusParametresMcp } from "@/lib/keo/guard.server";

// Curseurs calculés par le serveur local Python (.github/keo-mcp/keo_mcp_server.py) : les deux
// serveurs doivent produire et accepter les mêmes.
const PY = {
  suivant60000: "k1NjAwMDAuNjAwMDAuODQyYTUzZGQ", // maître, position 60000, taille 60000
  autreFichier: "k1MTAwLjEwMC4xNWYzYTY3ZQ", // catalogue ps-ms, position 100, taille 100
  horsLimites: "k1MTgwNjQ4LjEwMC44NDJhNTNkZA", // maître, position 180648 = fin
  limiteNulle: "k1MTAuMC44NDJhNTNkZA", // maître, taille 0
  valide10: "k1MTAuMTAwLjg0MmE1M2Rk", // maître, position 10, taille 100
};
const TOTAL = 180648;
const ENTETE = /^\[(.+?) \| caractères (\d+)-(\d+) sur (\d+) \| nextCursor=(k1[A-Za-z0-9_-]+|null)[^\]]*\]$/;

/** Sépare une réponse : en-tête, tranche exacte (sans le suffixe « \n[suite : offset=N] »), nextCursor. */
function decouper(out: string) {
  const nl = out.indexOf("\n");
  const m = ENTETE.exec(out.slice(0, nl));
  if (!m) throw new Error(`en-tête inattendu : ${out.slice(0, nl)}`);
  const fin = Number(m[3]);
  const total = Number(m[4]);
  let tranche = out.slice(nl + 1);
  if (fin < total) {
    const suffixe = `\n[suite : offset=${fin}]`;
    expect(tranche.endsWith(suffixe)).toBe(true);
    tranche = tranche.slice(0, -suffixe.length);
  }
  return { debut: Number(m[2]), fin, total, next: m[5] === "null" ? null : (m[5] ?? null), tranche };
}

async function lireParCurseur(path: string, extra: Record<string, unknown> = {}) {
  const parts: string[] = [];
  let cursor: string | null = null;
  let appels = 0;
  do {
    const d = decouper(await callTool("keo_read", { path, ...extra, ...(cursor ? { cursor } : {}) }));
    parts.push(d.tranche);
    cursor = d.next;
    if (++appels > 1000) throw new Error("boucle");
  } while (cursor);
  return { texte: parts.join(""), appels };
}

const sha = (t: string) => sha256Hex(new TextEncoder().encode(t));

describe("keo_read : pagination par curseur", () => {
  it("sans cursor : première tranche, en-tête avec nextCursor, suffixe « [suite : offset=N] » gardé", async () => {
    const out = await callTool("keo_read", { path: MASTER_PATH });
    expect(out.split("\n", 1)[0]).toBe(`[${MASTER_PATH} | caractères 0-60000 sur ${TOTAL} | nextCursor=${PY.suivant60000} (ou offset=60000)]`);
    expect(out.endsWith("\n[suite : offset=60000]")).toBe(true);
    expect(decouper(out).tranche).toBe(Array.from(master()).slice(0, MAX_CHARS).join(""));
  });

  it("suivre nextCursor jusqu'à null reconstitue le maître octet pour octet (SHA-256)", async () => {
    const r = await lireParCurseur(MASTER_PATH);
    expect(r.appels).toBe(4);
    expect(await sha(r.texte)).toBe(MASTER_RAW_SHA);
    const petit = await lireParCurseur(MASTER_PATH, { limit: 7000 });
    expect(petit.appels).toBe(26);
    expect(await sha(petit.texte)).toBe(MASTER_RAW_SHA);
  });

  it("dernière tranche : nextCursor=null, sans suffixe", async () => {
    const out = await callTool("keo_read", { path: MASTER_PATH, offset: 180000 });
    expect(out.split("\n", 1)[0]).toBe(`[${MASTER_PATH} | caractères 180000-${TOTAL} sur ${TOTAL} | nextCursor=null (fin du fichier)]`);
    expect(out.includes("[suite : offset=")).toBe(false);
  });

  it("curseur du serveur Python accepté ; lecture par offset toujours valide", async () => {
    const parCurseur = await callTool("keo_read", { path: MASTER_PATH, cursor: PY.suivant60000 });
    const parOffset = await callTool("keo_read", { path: MASTER_PATH, offset: 60000 });
    expect(parCurseur).toBe(parOffset);
    expect(decouper(parOffset).debut).toBe(60000);
    const valide = decouper(await callTool("keo_read", { path: MASTER_PATH, cursor: PY.valide10 }));
    expect([valide.debut, valide.fin]).toEqual([10, 110]);
  });

  it("lecture à l'ancienne par le suffixe (comme l'orchestrateur) : maître identique", async () => {
    const parts: string[] = [];
    let off = 0;
    for (;;) {
      const out = await callTool("keo_read", { path: MASTER_PATH, offset: off });
      const body = out.slice(out.indexOf("\n") + 1);
      const m = /\[suite : offset=(\d+)\]\s*$/.exec(body);
      if (m) { parts.push(body.slice(0, m.index).replace(/\n+$/, "")); off = Number(m[1]); }
      else { parts.push(body); break; }
    }
    expect(await sha(parts.join(""))).toBe(MASTER_RAW_SHA);
  });

  it("cursor vide = premier appel", async () => {
    expect(await callTool("keo_read", { path: MASTER_PATH, cursor: "" })).toBe(await callTool("keo_read", { path: MASTER_PATH }));
  });
});

describe("keo_read : paramètres invalides", () => {
  const cas: Record<string, Record<string, unknown>> = {
    "format": { cursor: "pas-un-curseur" },
    "base64 illisible": { cursor: "k1!!!!" },
    "contenu inconnu": { cursor: "k1eC55Lno" },
    "autre fichier": { cursor: PY.autreFichier },
    "hors limites": { cursor: PY.horsLimites },
    "taille nulle dans le curseur": { cursor: PY.limiteNulle },
    "offset et cursor": { cursor: PY.valide10, offset: 5 },
    "offset négatif": { offset: -1 },
    "limit nulle": { limit: 0 },
    "cursor nombre": { cursor: 0 },
    "cursor liste": { cursor: [] },
  };
  for (const [nom, args] of Object.entries(cas)) {
    it(`${nom} → InvalidParams [BLOQUÉ], isError par runTool`, async () => {
      const a = { path: MASTER_PATH, ...args };
      await expect(callTool("keo_read", a)).rejects.toBeInstanceOf(InvalidParams);
      const r = await runTool("keo_read", a);
      expect(r.isError).toBe(true);
      expect(r.text.startsWith("[BLOQUÉ]")).toBe(true);
      expect(await verifierLecture(a)).toBe(r.text);
    });
  }
  it("appel valide ou autre refus : verifierLecture renvoie null", async () => {
    expect(await verifierLecture({ path: MASTER_PATH, cursor: PY.valide10 })).toBeNull();
    expect(await verifierLecture({ path: MASTER_PATH, offset: 60000, limit: 10 })).toBeNull();
    expect(await verifierLecture({ path: "absent.md", cursor: "pas-un-curseur" })).toBeNull(); // refus de l'outil : [INDISPONIBLE ICI]
    expect(await verifierLecture({ path: "../x", cursor: "pas-un-curseur" })).toBeNull(); // refus de l'outil : [BLOQUÉ] hors dépôt
  });
});

describe("/mcp : refusParametresMcp (devant la bibliothèque)", () => {
  const post = (body: unknown) =>
    new Request("https://x.test/mcp", { method: "POST", body: typeof body === "string" ? body : JSON.stringify(body), headers: { "content-type": "application/json" } });
  const appel = (name: string, args: Record<string, unknown>, id: unknown = 7) =>
    post({ jsonrpc: "2.0", id, method: "tools/call", params: { name, arguments: args } });

  it("keo_read avec un curseur invalide → JSON-RPC -32602, même id, en-têtes de sécurité", async () => {
    const r = await refusParametresMcp(appel("keo_read", { path: MASTER_PATH, cursor: PY.autreFichier }, "abc"));
    expect(r?.status).toBe(200);
    expect(r?.headers.get("content-type")).toBe("application/json");
    expect(r?.headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(await r?.json()).toEqual({ jsonrpc: "2.0", id: "abc", error: { code: -32602, message: "Invalid params: [BLOQUÉ] cursor invalide : il appartient à un autre fichier" } });
  });
  it("le corps reste lisible pour la bibliothèque après le contrôle", async () => {
    const req = appel("keo_read", { path: MASTER_PATH, cursor: PY.valide10 });
    expect(await refusParametresMcp(req)).toBeNull();
    expect(JSON.parse(await req.text()).params.arguments.cursor).toBe(PY.valide10);
  });
  it("autres cas : null (la bibliothèque répond comme avant)", async () => {
    const cas = [
      appel("keo_read", { path: MASTER_PATH }),
      appel("keo_read", { path: MASTER_PATH, offset: 60000 }),
      appel("keo_list", { contains: "maitre" }),
      appel("keo_search", { query: "MS024" }),
      appel("keo_search", { query: "MS024", cursor: "pas-un-curseur" }),
      post({ jsonrpc: "2.0", method: "tools/call", params: { name: "keo_read", arguments: { path: MASTER_PATH, cursor: "x" } } }), // notification
      post([{ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "keo_read", arguments: { path: MASTER_PATH, cursor: "x" } } }]), // lot
      post("{pas du json"),
      post({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      new Request("https://x.test/mcp", { method: "GET" }),
    ];
    for (const req of cas) expect(await refusParametresMcp(req)).toBeNull();
  });
});
```

## Résultat attendu

- `vitest run` : tous les tests passent, dont les 21 de `keo-read-curseur.test.ts`.
- `keo_read` sans `cursor` renvoie la première tranche comme avant ; la première ligne de chaque
  réponse donne `nextCursor` ; le suffixe `[suite : offset=N]` reste en fin de tranche.
- Un `cursor` invalide envoyé à `/mcp` donne une erreur JSON-RPC `-32602`.
- Aucun autre fichier ne change.
