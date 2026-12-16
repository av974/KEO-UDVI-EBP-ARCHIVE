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
