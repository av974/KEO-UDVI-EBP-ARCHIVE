#!/usr/bin/env python3
"""Confronte au serveur et au maître réels ce que montrent les captures des 4 appels keo_read de HuggingChat (2026-12-17).

Usage : python3 -I verifier_captures_huggingchat.py <dépôt KEO-UDVI-EBP-ARCHIVE>
Les textes ci-dessous ont été recopiés depuis les captures (retours à la ligne de l'affichage retirés).
Lit le maître dans le ZIP d'archive, en mémoire, sans extraction.
"""
import importlib.util
import io
import pathlib
import sys
import zipfile

depot = pathlib.Path(sys.argv[1])
spec = importlib.util.spec_from_file_location("s", depot / ".github/keo-mcp/keo_mcp_server.py")
s = importlib.util.module_from_spec(spec)
spec.loader.exec_module(s)
M = s.MASTER_PATH
maitre = zipfile.ZipFile(io.BytesIO(zipfile.ZipFile(depot / "iZqojhNDhmHpdXZN.zip").read("KEO-UDVI-EBP_maitre-master.zip"))).read(
    "KEO-UDVI-EBP_maitre-master/keo-udvi-ebp.md").decode("utf-8")

# Appels tels que montrés par les captures : arguments, puis en-tête de la sortie (après le chemin).
appels = [
    ({"path": M}, "caractères 0-60000 sur 180648 | nextCursor=k1NjAwMDAuNjAwMDAuODQyYTUzZGQ (ou offset=60000)]"),
    ({"path": M, "cursor": "k1NjAwMDAuNjAwMDAuODQyYTUzZGQ"},
     "caractères 60000-120000 sur 180648 | nextCursor=k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk (ou offset=120000)]"),
    ({"cursor": "k1MTIwMDAwLjYwMDAwLjg0MmE1M2Rk", "path": M},
     "caractères 120000-180000 sur 180648 | nextCursor=k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk (ou offset=180000)]"),
    ({"cursor": "k1MTgwMDAwLjYwMDAwLjg0MmE1M2Rk", "path": M},
     "caractères 180000-180648 sur 180648 | nextCursor=null (fin du fichier)]"),
]
print("== 1. Mêmes arguments rejoués sur le serveur Python : en-tête identique à celui des captures ?")
for i, (args, entete) in enumerate(appels, 1):
    reel = s.call_tool("keo_read", args).split("\n", 1)[0]
    attendu = f"[{M} | {entete}"
    print(f"appel {i} : arguments {sorted(args)} | {'identique' if reel == attendu else 'DIFFÉRENT : ' + reel}")

# Débuts de tranche lisibles sur les captures : ils doivent commencer exactement à la limite de la tranche.
debuts = {
    0: "# KEO-UDVI-EBP — SYSTÈME DE PROMPTS OPÉRATIONNEL",
    60000: "hèses séparés; choix de la personne préservé; champs inconnus identifiés; validation humaine signalée. "
           "**Repli commun:** brouillon partiel avec champs `À CONFIRMER` et sources/outils manquants. "
           "**Test commun non exécuté:** cas synthétique + cas ambigu; vérifier exactitude, respect du choix, absence de biais",
    120000: " C19 |\n| C20 | P926-P960 | Méta-prompting | Tous les IDs routables par le résolveur C20 |\n\n"
            "**Contrôle des décomptes:** P001-P960 représente 960 identifiants potentiels. Aucun nombre historique de fiches n’est",
    180000: "s et normes internationales\n\nLes standards internationaux (NIST, OMS, ISO, etc.) conservent leur statut "
            "documentaire d’origine; leur champ d’application géographique ou sectoriel doit être précisé. Un standard "
            "publié n’est ni une implémentation, ni un déploiement, ni une conformité (§7.4).\n\n### §22.8 — Limites",
}
def norm(t):
    """L'affichage des captures ne distingue pas « – » de « - », ni « É » de « E » : on les confond."""
    return t.replace("–", "-").replace("É", "E")


def comparer(reel, recopie):
    if reel == recopie:
        return "identique"
    return "identique après normalisation (– → -, É → E)" if norm(reel) == norm(recopie) else "DIFFÉRENT"


print("\n== 2. Début de chaque tranche lu sur les captures : présent exactement à la limite ?")
for pos, t in debuts.items():
    print(f"tranche à {pos} : {comparer(maitre[pos:pos + len(t)], t)} ({len(t)} caractères comparés)")

# Passages lus plus bas dans les sorties défilantes : dans quelle tranche ?
passages = {
    "sortie de l'appel 1": "**Version:** V15.9.0-FINALE — posture du bénévole et retour d’expérience, accessibilité motrice, "
                           "déploiement pilote progressif; reprend V15.8.0 (territoire par personne, question directe sur les "
                           "idées de suicide, état de validation ex",
    "sortie de l'appel 1 (bas de la zone affichée)": "édition Balise Psy. Etat de l’affiliation et de la validation: §13.2 (établies uniquement par les actes signés).",
    "sortie de l'appel 2 (bas de la zone affichée)": "- PSY010 → 10 (Psychoéducation sourcée)",
}
print("\n== 3. Autres passages lisibles : tranche où ils se trouvent")
m_norm = norm(maitre)  # même longueur que le maître : les positions restent valables
for nom, t in passages.items():
    exactes = [i for i in range(len(maitre)) if maitre.startswith(t, i)]
    normalisees = [i for i in range(len(m_norm)) if m_norm.startswith(norm(t), i)]
    print(f"{nom} : {len(exactes)} occurrence(s) exacte(s), {len(normalisees)} après normalisation ; "
          f"tranche(s) {[p // 60000 + 1 for p in normalisees]}")
