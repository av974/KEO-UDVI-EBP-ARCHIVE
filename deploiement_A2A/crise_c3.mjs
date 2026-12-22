// Pont entre l'orchestrateur Python et le module de crise C3 (JavaScript).
//
// C3 est le module de crise retenu le 2026-12-16 (correctifs/2026-12-16-crise-v3/,
// fichier a-deposer/C3/cg/keo.js, le même que celui de chatgpt.site). Ce pont le
// charge sans le modifier et répond ligne par ligne, en JSON :
//   entrée  : {"q": "texte de la personne", "suivi": "code d'état renvoyé au tour précédent"}
//   sortie  : {"reponse": null}  (pas de situation de crise repérée)
//             {"reponse": {"answer": "...", "urgent": true|false, "doubt": true|false, "follow": "..."}}
//             {"erreur": "..."}    (exception du module)
// Première ligne écrite au démarrage : {"pret": true, "exports": [...], "node": "vXX"}.
//
// Usage : node crise_c3.mjs <chemin du module C3>
import readline from 'node:readline';
import { pathToFileURL } from 'node:url';

const [, , chemin] = process.argv;
const m = await import(pathToFileURL(chemin).href);
if (typeof m.crisisReply !== 'function') {
  process.stderr.write('[ÉCHEC OBSERVÉ] crisisReply absent du module de crise\n');
  process.exit(2);
}
const ecrire = (obj) => process.stdout.write(JSON.stringify(obj) + '\n');
ecrire({ pret: true, exports: Object.keys(m).sort(), node: process.version });

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const ligne of rl) {
  try {
    const { q, suivi } = JSON.parse(ligne);
    const r = m.crisisReply(String(q ?? ''), String(suivi ?? ''), false);
    ecrire({
      reponse: r ? {
        answer: String(r.answer ?? ''),
        urgent: !!r.urgent,
        doubt: !!r.doubt,
        follow: String(r.follow ?? ''),
      } : null,
    });
  } catch (e) {
    ecrire({ erreur: String((e && e.message) || e).slice(0, 300) });
  }
}
