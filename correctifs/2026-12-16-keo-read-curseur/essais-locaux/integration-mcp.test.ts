// Essai local uniquement (hors correctif) : appels JSON-RPC réels à travers la bibliothèque du pont
// (@lovable.dev/mcp-js 3.7.1 + @modelcontextprotocol/server 2.3.1), avec et sans le contrôle préalable
// placé dans src/server.ts.
import { describe, it, expect } from "vitest";
import { defineMcp } from "@lovable.dev/mcp-js";
import { createTanStackMcpHandler } from "@lovable.dev/mcp-js/stacks/tanstack";
import keoRead from "@/lib/mcp/tools/keo_read";
import keoList from "@/lib/mcp/tools/keo_list";
import keoSearch from "@/lib/mcp/tools/keo_search";
import { gardeMcp, refusParametresMcp, securiser } from "@/lib/keo/guard.server";
import { MASTER_PATH, MASTER_RAW_SHA, sha256Hex } from "@/lib/keo/core";

const mcp = defineMcp({ name: "keo-knowledge-bridge", title: "KEO Knowledge Bridge", version: "15.9.0-1", tools: [keoList, keoRead, keoSearch] });
const bibliotheque = createTanStackMcpHandler(async () => ({ default: mcp }), {
  resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true, trustForwardedProto: true,
});

/** Même enchaînement que la branche /mcp de src/server.ts après le correctif. */
async function serveur(request: Request): Promise<Response> {
  const g = await gardeMcp(request);
  if ("refus" in g) return g.refus;
  const invalide = await refusParametresMcp(g.request);
  if (invalide) return invalide;
  return securiser(await bibliotheque({ request: g.request }));
}
const seule = (r: Request) => bibliotheque({ request: r });
const VERSION = process.env["MCP_VERSION"] ?? "2025-06-18";

let id = 0;
async function rpc(cible: (r: Request) => Promise<Response>, method: string, params: unknown) {
  const req = new Request("https://x.test/mcp", {
    method: "POST",
    body: JSON.stringify({ jsonrpc: "2.0", id: ++id, method, params }),
    headers: { "content-type": "application/json", accept: "application/json, text/event-stream", "mcp-protocol-version": VERSION, "cf-connecting-ip": "203.0.113.9" },
  });
  const res = await cible(req);
  const texte = await res.text();
  const json = res.headers.get("content-type")?.includes("text/event-stream")
    ? JSON.parse(texte.split("\n").filter((l) => l.startsWith("data:")).map((l) => l.slice(5)).join(""))
    : JSON.parse(texte);
  return { status: res.status, json };
}
const appel = (cible: (r: Request) => Promise<Response>, args: Record<string, unknown>) => rpc(cible, "tools/call", { name: "keo_read", arguments: args });

describe(`à travers la bibliothèque MCP du pont (protocole ${VERSION})`, () => {
  it("tools/list : cursor déclaré (avec son motif) ; keo_list et keo_search inchangés", async () => {
    const r = await rpc(serveur, "tools/list", {});
    const outils = Object.fromEntries(r.json.result.tools.map((t: { name: string }) => [t.name, t]));
    expect(outils["keo_read"].inputSchema.properties.cursor).toMatchObject({ type: "string", pattern: "^(k1[A-Za-z0-9_-]{4,80})?$" });
    expect(outils["keo_read"].description).toContain("nextCursor");
    expect(Object.keys(outils["keo_list"].inputSchema.properties)).toEqual(["contains"]);
    expect(Object.keys(outils["keo_search"].inputSchema.properties)).toEqual(["query", "path_contains", "max_results"]);
  });

  it("suivre nextCursor par JSON-RPC jusqu'à null : maître reconstitué (SHA-256)", async () => {
    const parts: string[] = [];
    let cursor: string | null = null;
    let appels = 0;
    do {
      const r = await appel(serveur, { path: MASTER_PATH, ...(cursor ? { cursor } : {}) });
      expect(r.json.result.isError).toBe(false);
      expect(r.json.result.content).toHaveLength(1);
      const out: string = r.json.result.content[0].text;
      const head = out.slice(0, out.indexOf("\n"));
      const m = /\| caractères (\d+)-(\d+) sur (\d+) \| nextCursor=(\S+?)[\] ]/.exec(head)!;
      let corps = out.slice(out.indexOf("\n") + 1);
      if (m[4] !== "null") corps = corps.slice(0, -`\n[suite : offset=${m[2]}]`.length);
      parts.push(corps);
      cursor = m[4] === "null" ? null : m[4]!;
      appels++;
    } while (cursor);
    expect(appels).toBe(4);
    expect(await sha256Hex(new TextEncoder().encode(parts.join("")))).toBe(MASTER_RAW_SHA);
  });

  it("sans le contrôle préalable, la bibliothèque renvoie isError (pas -32602) : constat sur le SDK 2.3.1", async () => {
    const format = await appel(seule, { path: MASTER_PATH, cursor: "pas-un-curseur" });
    expect(format.json.error).toBeUndefined();
    expect(format.json.result.isError).toBe(true);
    console.log("bibliothèque seule, format :", format.json.result.content[0].text.slice(0, 160));
    const autre = await appel(seule, { path: MASTER_PATH, cursor: "k1MTAwLjEwMC4xNWYzYTY3ZQ" });
    expect(autre.json.result).toEqual({ content: [{ type: "text", text: "[BLOQUÉ] cursor invalide : il appartient à un autre fichier" }], isError: true });
  });

  it("avec le contrôle de src/server.ts : erreur JSON-RPC -32602", async () => {
    for (const [args, message] of [
      [{ cursor: "pas-un-curseur" }, "[BLOQUÉ] cursor invalide : format inconnu"],
      [{ cursor: "k1MTAwLjEwMC4xNWYzYTY3ZQ" }, "[BLOQUÉ] cursor invalide : il appartient à un autre fichier"],
      [{ cursor: "k1MTgwNjQ4LjEwMC44NDJhNTNkZA" }, "[BLOQUÉ] cursor invalide : hors limites"],
      [{ cursor: "k1MTAuMTAwLjg0MmE1M2Rk", offset: 5 }, "[BLOQUÉ] offset et cursor ne vont pas ensemble : renvoyer nextCursor seul"],
    ] as const) {
      const r = await appel(serveur, { path: MASTER_PATH, ...args });
      expect(r.status).toBe(200);
      expect(r.json.error).toEqual({ code: -32602, message: `Invalid params: ${message}` });
      expect(r.json.result).toBeUndefined();
    }
  });

  it("keo_list et keo_search répondent comme avant à travers le serveur", async () => {
    const l = await rpc(serveur, "tools/call", { name: "keo_list", arguments: { contains: "keo-udvi-ebp.md" } });
    expect(l.json.result.isError).toBe(false);
    expect(l.json.result.content[0].text).toContain("keo-udvi-ebp.md");
    const s = await rpc(serveur, "tools/call", { name: "keo_search", arguments: { query: "MS024", max_results: 3 } });
    expect(s.json.result.isError).toBe(false);
    expect(s.json.result.content[0].text).toMatch(/occurrence\(s\) de « MS024 »/);
  });
});
