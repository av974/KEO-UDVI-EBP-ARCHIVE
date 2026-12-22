// Essai local uniquement : remplace le client Supabase du projet (compteur de débit jamais dépassé).
export const supabaseAdmin = {
  rpc: async (_fn: string, _a: unknown) => ({ data: false as boolean | null, error: null as { message: string } | null }),
};
