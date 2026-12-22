// Essai local uniquement (hors correctif) : 1) les 7 autres outils donnent les mêmes sorties avant
// et après le correctif ; 2) keo_read du pont patché donne exactement les sorties du serveur Python.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import * as apres from "@/lib/keo/core";
import * as avant from "../../../tsc-orig/src/lib/keo/core";

type Cas = { args: Record<string, unknown>; ok?: string; invalid?: string; tool_error?: string };
const python: Cas[] = JSON.parse(readFileSync(`${process.cwd()}/src/test-local/python-keo_read.json`, "utf-8"));

async function issue(core: typeof apres | typeof avant, name: string, args: Record<string, unknown>) {
  try { return { ok: await core.callTool(name, args) }; }
  catch (e) { return { err: `${(e as Error).constructor.name}: ${(e as Error).message}` }; }
}

describe("7 autres outils : sorties identiques avant/après", () => {
  it("99 appels", async () => {
    const cas: [string, Record<string, unknown>][] = [
      ["keo_list", {}], ["keo_list", { contains: "maitre" }], ["keo_search", { query: "MS024" }],
      ["keo_search", { query: "e", max_results: 100 }], ["keo_search", { query: "suicid", path_contains: "keo-udvi-ebp.md" }],
      ["keo_crisis_protocol", {}], ["keo_status", {}],
      ["local_sha256", { path: "iZqojhNDhmHpdXZN.zip" }], ["local_sha256", { path: apres.MASTER_PATH }],
    ];
    for (let n = 1; n <= 30; n++) cas.push(["keo_psy_fiche", { numero: n }]);
    for (let n = 1; n <= 60; n++) cas.push(["keo_ms_fiche", { numero: n }]);
    expect(cas.length).toBe(99);
    for (const [name, args] of cas) expect(await issue(apres, name, args), `${name} ${JSON.stringify(args)}`).toEqual(await issue(avant, name, args));
  });
  it("keo_read par offset : même tranche et même suffixe qu'avant (seule la 1re ligne change)", async () => {
    for (const off of [0, 60000, 120000, 180000, 180648, 200000]) {
      const a = await avant.callTool("keo_read", { path: apres.MASTER_PATH, offset: off });
      const b = await apres.callTool("keo_read", { path: apres.MASTER_PATH, offset: off });
      expect(b.slice(b.indexOf("\n"))).toBe(a.slice(a.indexOf("\n")));
    }
  });
});

describe("keo_read : pont patché = serveur Python", () => {
  it(`${python.length} cas, sorties et messages identiques`, async () => {
    let compares = 0;
    for (const c of python) {
      const r = await apres.runTool("keo_read", c.args);
      if (c.ok !== undefined) { expect(r, JSON.stringify(c.args)).toEqual({ text: c.ok, isError: false }); compares++; }
      else if (c.invalid !== undefined) {
        expect(r, JSON.stringify(c.args)).toEqual({ text: c.invalid, isError: true });
        expect(await apres.verifierLecture(c.args)).toBe(c.invalid);
        compares++;
      } else {
        expect(r.isError).toBe(true);
        expect(await apres.verifierLecture(c.args)).toBeNull();
        console.log(`refus de l'outil (hors curseur) : Python « ${c.tool_error} » ; pont « ${r.text} »`);
      }
    }
    console.log(`${compares} sorties comparées à l'identique`);
  });
});
