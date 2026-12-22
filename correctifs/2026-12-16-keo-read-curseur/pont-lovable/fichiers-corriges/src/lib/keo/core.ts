// Portage TypeScript de .github/keo-mcp/keo_mcp_server.py (KEO-UDVI-EBP V15.9.0-FINALE).
// Lecture seule sur l'archive embarquée ; mêmes noms d'outils, mêmes sorties et mêmes refus.
import { unzipSync } from "fflate";
import { ARCHIVE_B64 } from "./archive-data";

export const ZIP_NAME = "iZqojhNDhmHpdXZN.zip";
export const ZIP_SHA = "85f9ce812388e1007f6c6178e2c864e4fe2646d4a786fba64eda0aa9920e5e4b";
export const MASTER_RAW_SHA = "859b4e1110a772dba8bbac5143b9f026b3bb18c0c3f782a3e56727a97227e162";
export const MASTER_NORM_SHA = "250e3e10c945d9c9746d29c6327b8c3d42859094745657e9cf4c69b040119a36";
export const MASTER_PATH = "KEO-UDVI-EBP_maitre-master.zip/KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md";
export const SERVER_INFO = { name: "keo-local-mcp", version: "15.9.0-1" };
export const MAX_CHARS = 60000;
const MAX_RESULTS = 100;
const TEXT_EXT = [".md", ".txt", ".json", ".yaml", ".yml", ".py", ".csv", ".html", ".toml", ".sh"];
const SHA_LINE = new TextEncoder().encode("**SHA-256:**");

export class ToolError extends Error {}
/** Paramètres invalides (curseur surtout) : erreur JSON-RPC -32602 quand l'appel passe par
 *  refusParametresMcp (src/server.ts), résultat isError sinon. */
export class InvalidParams extends ToolError {}

type Entry = { name: string; data: Uint8Array };
type Archive = { raw: Uint8Array; outer: Entry[]; inner: Map<string, Entry[]> };
let archive: Archive | null = null;

function b64(s: string): Uint8Array {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function load(): Archive {
  if (archive) return archive;
  const raw = b64(ARCHIVE_B64);
  const outer = Object.entries(unzipSync(raw)).map(([name, data]) => ({ name, data }));
  const inner = new Map<string, Entry[]>();
  for (const e of outer) {
    if (e.name.toLowerCase().endsWith(".zip")) {
      inner.set(e.name, Object.entries(unzipSync(e.data)).map(([name, data]) => ({ name, data })));
    }
  }
  archive = { raw, outer, inner };
  return archive;
}

const hasExt = (n: string) => TEXT_EXT.some((x) => n.toLowerCase().endsWith(x));

export async function sha256Hex(data: Uint8Array): Promise<string> {
  const h = await crypto.subtle.digest("SHA-256", data as BufferSource);
  return Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, "0")).join("");
}

function startsWith(a: Uint8Array, at: number, p: Uint8Array) {
  if (at + p.length > a.length) return false;
  for (let i = 0; i < p.length; i++) if (a[at + i] !== p[i]) return false;
  return true;
}

/** §7.2.1 : bytes.splitlines(keepends=True), ligne « **SHA-256:** » exclue, \n final ajouté. */
export async function normalizedSha256(data: Uint8Array): Promise<string> {
  const parts: Uint8Array[] = [];
  let i = 0;
  const n = data.length;
  while (i < n) {
    let j = i;
    while (j < n && data[j] !== 0x0a && data[j] !== 0x0d) j++;
    let end = j;
    if (j < n) end = data[j] === 0x0d && data[j + 1] === 0x0a ? j + 2 : j + 1;
    const line = data.subarray(i, end);
    if (!startsWith(data, i, SHA_LINE)) {
      parts.push(line);
      if (line[line.length - 1] !== 0x0a) parts.push(new Uint8Array([0x0a]));
    }
    i = end;
  }
  const total = parts.reduce((s, p) => s + p.length, 0);
  const buf = new Uint8Array(total);
  let o = 0;
  for (const p of parts) { buf.set(p, o); o += p.length; }
  return sha256Hex(buf);
}

const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
function decode(data: Uint8Array): string | null {
  try { return decoder.decode(data); } catch { return null; }
}

export function archiveRaw(): Uint8Array { return load().raw; }

function entries(): string[] {
  const a = load();
  const out: string[] = [];
  for (const e of a.outer) {
    if (e.name.endsWith("/")) continue;
    const inner = a.inner.get(e.name);
    if (inner) for (const i of inner) { if (!i.name.endsWith("/")) out.push(`${e.name}/${i.name}`); }
    else out.push(e.name);
  }
  return out;
}

function* textFiles(): Generator<[string, Uint8Array]> {
  const a = load();
  for (const e of a.outer) {
    const inner = a.inner.get(e.name);
    if (inner) { for (const i of inner) if (hasExt(i.name)) yield [`${e.name}/${i.name}`, i.data]; }
    else if (hasExt(e.name)) yield [e.name, e.data];
  }
}

export function zipBytes(path: string): Uint8Array {
  const a = load();
  const direct = a.outer.find((e) => e.name === path);
  if (direct) return direct.data;
  const k = path.indexOf(".zip/");
  if (k !== -1) {
    const inner = a.inner.get(path.slice(0, k) + ".zip");
    const hit = inner?.find((e) => e.name === path.slice(k + 5));
    if (hit) return hit.data;
  }
  throw new ToolError(`[INDISPONIBLE ICI] chemin absent du ZIP : ${path}`);
}

/** Dépôt virtuel : seul le ZIP d'archive y est présent (pas de clone du dépôt en ligne). */
function repoBytes(path: string): Uint8Array {
  const segs: string[] = [];
  let outside = path.startsWith("/");
  if (!outside) {
    for (const s of path.split("/")) {
      if (s === "" || s === ".") continue;
      if (s === "..") { if (segs.length === 0) { outside = true; break; } segs.pop(); }
      else segs.push(s);
    }
  }
  if (outside) throw new ToolError("[BLOQUÉ] chemin hors du dépôt refusé (moindre privilège)");
  if (segs.join("/") === ZIP_NAME) return load().raw;
  throw new ToolError(`[INDISPONIBLE ICI] fichier absent : ${path}`);
}

const textCache = new Map<string, string | null>();
function cachedText(path: string, data: Uint8Array) {
  if (!textCache.has(path)) textCache.set(path, decode(data));
  return textCache.get(path) ?? null;
}

export function master(): string {
  const t = cachedText(MASTER_PATH, zipBytes(MASTER_PATH));
  if (t === null) throw new ToolError("[ÉCHEC OBSERVÉ] maître non UTF-8");
  return t;
}

const cpLen = (s: string) => { let n = 0; for (const _ of s) n++; return n; };
const cpSlice = (s: string, a: number, b?: number) => Array.from(s).slice(a, b).join("");
const LINE_SPLIT = /\r\n|[\n\r\v\f\x1c\x1d\x1e\x85\u2028\u2029]/;
function pySplitLines(t: string): string[] {
  const l = t.split(LINE_SPLIT);
  if (l.length && l[l.length - 1] === "") l.pop();
  return l;
}
const countNl = (t: string, end: number) => { let c = 0; for (let i = 0; i < end; i++) if (t.charCodeAt(i) === 10) c++; return c; };

export function section(text: string, heading: RegExp): [number, string] {
  const re = new RegExp(heading.source, "gm");
  const matches = [...text.matchAll(re)];
  if (matches.length !== 1) throw new ToolError(`[ÉCHEC OBSERVÉ] section attendue une fois, trouvée ${matches.length} fois`);
  const m = matches[0]!;
  const start = m.index;
  const mEnd = start + m[0].length;
  const following = /^#{1,3} /m.exec(text.slice(mEnd));
  if (!following) throw new ToolError("[ÉCHEC OBSERVÉ] fin de section introuvable");
  const end = mEnd + following.index;
  return [countNl(text, start) + 1, text.slice(start, end).trimEnd()];
}

function fiche(kind: "PSY" | "MS", numero: unknown): string {
  const maximum = kind === "PSY" ? 30 : 60;
  if (typeof numero !== "number" || !Number.isInteger(numero) || numero < 1 || numero > maximum)
    throw new ToolError(`[BLOQUÉ] numero doit être un entier entre 1 et ${maximum}`);
  const text = master();
  const [line, f] = section(text, new RegExp(`^### ${kind}${String(numero).padStart(3, "0")} —[^\\n]*$`));
  const common = /^\*\*Règles communes:\*\*.*$/m.exec(text);
  if (!common) throw new ToolError("[ÉCHEC OBSERVÉ] règles communes §9 introuvables");
  const cl = countNl(text, common.index) + 1;
  return `Source : ${MASTER_PATH}:${line} (§9)\n${f}\n\nSource : ${MASTER_PATH}:${cl} (§9)\n${common[0]}`;
}

export type Args = Record<string, unknown>;
const int = (v: unknown, d: number) => {
  if (v === undefined || v === null) return d;
  const n = typeof v === "number" ? Math.trunc(v) : parseInt(String(v), 10);
  if (Number.isNaN(n)) throw new ToolError(`[ÉCHEC OBSERVÉ] ValueError: invalid literal for int(): '${String(v)}'`);
  return n;
};

// Bornes d'entrée (durcissement en ligne, absent du serveur Python local).
export const MAX_QUERY = 200;
export const MAX_PATH = 512;
const HORS_DEPOT = "[BLOQUÉ] chemin hors du dépôt refusé (moindre privilège)";
function borner(args: Args) {
  const borne = (cle: string, max: number) => {
    const v = args[cle];
    if (v === undefined || v === null) return null;
    const s = String(v);
    if (s.includes("\0")) throw new ToolError(`[BLOQUÉ] ${cle} : octet nul refusé`);
    if (cpLen(s) > max) throw new ToolError(`[BLOQUÉ] ${cle} > ${max} caractères`);
    return s;
  };
  borne("query", MAX_QUERY);
  borne("contains", MAX_QUERY);
  borne("path_contains", MAX_QUERY);
  borne("expected", 128);
  const path = borne("path", MAX_PATH);
  if (path !== null && (/^[\\/]/.test(path) || /^[a-zA-Z]:/.test(path) || path.split(/[\\/]/).includes("..")))
    throw new ToolError(HORS_DEPOT);
}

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

export async function callTool(name: string, args: Args): Promise<string> {
  borner(args);
  if (name === "keo_list") {
    const sub = String(args["contains"] ?? "").toLowerCase();
    const items = entries().filter((e) => e.toLowerCase().includes(sub));
    return `${items.length} fichier(s) [RÉEL NATIF]\n` + items.join("\n");
  }
  if (name === "keo_read") return readPage(args);
  if (name === "keo_search") {
    const query = String(args["query"]).trim();
    if (!query) throw new ToolError("[BLOQUÉ] requête vide");
    const q = query.toLowerCase();
    const flt = String(args["path_contains"] ?? "").toLowerCase();
    const cap = Math.max(1, Math.min(int(args["max_results"], 20), MAX_RESULTS));
    const hits: string[] = [];
    let total = 0;
    for (const [path, data] of textFiles()) {
      if (flt && !path.toLowerCase().includes(flt)) continue;
      const text = cachedText(path, data);
      if (text === null) continue;
      pySplitLines(text).forEach((line, i) => {
        if (line.toLowerCase().includes(q)) {
          total++;
          if (hits.length < cap) hits.push(`${path}:${i + 1}: ${cpSlice(line.trim(), 0, 240)}`);
        }
      });
    }
    let head = `${total} occurrence(s) de « ${query} » [RÉEL NATIF]`;
    if (total > hits.length) head += ` — ${hits.length} affichée(s), augmenter max_results ou filtrer path_contains`;
    return head + (hits.length ? "\n" + hits.join("\n") : "");
  }
  if (name === "local_sha256") {
    const path = String(args["path"]);
    const data = path.includes(".zip/") ? zipBytes(path) : repoBytes(path);
    const norm = await normalizedSha256(data);
    const raw = await sha256Hex(data);
    const lines = [`fichier   : ${path}`, `octets    : ${data.length}`,
      `normalisé : ${norm}  (§7.2.1, ligne **SHA-256:** exclue)`, `brut      : ${raw}`];
    const exp = String(args["expected"] ?? "").trim().toLowerCase();
    if (exp) lines.push(exp === norm || exp === raw ? "comparaison : [RÉEL NATIF] correspond" : "comparaison : [ÉCHEC OBSERVÉ] divergence");
    lines.push("note : un hash n'est ni un chiffrement ni une signature (§7.4)");
    return lines.join("\n");
  }
  if (name === "keo_psy_fiche" || name === "keo_ms_fiche") return fiche(name === "keo_psy_fiche" ? "PSY" : "MS", args["numero"]);
  if (name === "keo_crisis_protocol") {
    const [line, s] = section(master(), /^### §8\.3 — Crise \(`\/505`\)$/);
    return `Source : ${MASTER_PATH}:${line} (§8.3)\n${s}`;
  }
  if (name === "keo_status") {
    const data = zipBytes(MASTER_PATH);
    const text = decode(data);
    if (text === null) throw new ToolError("[ÉCHEC OBSERVÉ] maître non UTF-8");
    const version = /^\*\*Version:\*\* (.+)$/m.exec(text);
    const declared = /^\*\*SHA-256:\*\* `([0-9a-f]{64})`$/m.exec(text);
    if (!version || !declared) throw new ToolError("[ÉCHEC OBSERVÉ] version ou SHA-256 déclaré introuvable dans le maître");
    const normalized = await normalizedSha256(data);
    if (normalized !== declared[1])
      throw new ToolError(`[ÉCHEC OBSERVÉ] SHA-256 normalisé différent de l'en-tête : calculé=${normalized}, déclaré=${declared[1]}`);
    return `Source : ${MASTER_PATH}\nVersion : ${version[1]}\nSHA-256 normalisé calculé : ${normalized}\n` +
      `SHA-256 brut calculé : ${await sha256Hex(data)}\n` +
      "Limites : lecture seule ; pas d'activation ni d'accès à l'état de la conversation ; aucune validation clinique ni certification établie.";
  }
  throw new ToolError(`outil inconnu : ${name}`);
}

/** Équivalent du bloc tools/call de handle() : { text, isError }. */
export async function runTool(name: string, args: Args): Promise<{ text: string; isError: boolean }> {
  try { return { text: await callTool(name, args), isError: false }; }
  catch (e) {
    if (e instanceof ToolError) return { text: e.message, isError: true };
    return { text: `[ÉCHEC OBSERVÉ] ${e instanceof Error ? e.name : "Error"}: ${String(e)}`, isError: true };
  }
}

export const TOOL_NAMES = ["keo_list", "keo_read", "keo_search", "local_sha256", "keo_psy_fiche", "keo_ms_fiche", "keo_crisis_protocol", "keo_status"];

/** Contrôle de démarrage : empreintes brutes du ZIP et du maître embarqués. */
export async function integrity() {
  const zip = await sha256Hex(load().raw);
  const m = zipBytes(MASTER_PATH);
  const raw = await sha256Hex(m);
  const norm = await normalizedSha256(m);
  const version = /^\*\*Version:\*\* (.+)$/m.exec(master())?.[1] ?? null;
  return { version, zip_sha256: zip, zip_ok: zip === ZIP_SHA, master_octets: m.length,
    master_lignes: countNl(master(), master().length), master_sha256_brut: raw, master_brut_ok: raw === MASTER_RAW_SHA,
    master_sha256_normalise: norm, master_normalise_ok: norm === MASTER_NORM_SHA };
}
