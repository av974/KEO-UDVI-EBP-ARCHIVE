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
