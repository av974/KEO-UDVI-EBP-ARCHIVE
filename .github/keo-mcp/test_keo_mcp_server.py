#!/usr/bin/env python3
"""Tests de lecture MCP KEO, sans dépendance externe."""
import hashlib
import importlib.util
import json
import pathlib
import re
import subprocess
import sys
import unittest
from unittest import mock

SERVER = pathlib.Path(__file__).with_name("keo_mcp_server.py")
spec = importlib.util.spec_from_file_location("keo_mcp_server", SERVER)
server = importlib.util.module_from_spec(spec)
spec.loader.exec_module(server)
verifier_spec = importlib.util.spec_from_file_location(
    "verifier_keo", SERVER.parent.parent / "keo-ci" / "verifier_keo.py")
verifier = importlib.util.module_from_spec(verifier_spec)
verifier_spec.loader.exec_module(verifier)


class TargetedToolsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.master = server._master()

    def test_all_fiches_are_complete_and_sourced(self):
        for kind, maximum in (("PSY", 30), ("MS", 60)):
            for number in range(1, maximum + 1):
                with self.subTest(kind=kind, number=number):
                    heading = f"### {kind}{number:03d} —"
                    start = self.master.index(heading)
                    end = re.search(r"^#{1,3} ", self.master[start + len(heading):],
                                    re.MULTILINE)
                    self.assertIsNotNone(end)
                    expected = self.master[start:start + len(heading) + end.start()].rstrip()
                    result = server.call_tool(f"keo_{kind.lower()}_fiche", {"numero": number})
                    self.assertIn(expected, result)
                    self.assertIn("**Règles communes:**", result)
                    self.assertIn(server.MASTER_PATH, result)

    def test_invalid_fiche_numbers_are_errors(self):
        for kind, maximum in (("psy", 30), ("ms", 60)):
            for number in (0, maximum + 1, -1, True, "1", None, 1.5):
                with self.subTest(kind=kind, number=number):
                    with self.assertRaises(server.ToolError):
                        server.call_tool(f"keo_{kind}_fiche", {"numero": number})

    def test_missing_and_duplicate_sections_are_errors(self):
        with self.assertRaises(server.ToolError):
            server._section("## autre\n", r"^### PSY001 —[^\n]*$")
        with self.assertRaises(server.ToolError):
            server._section("### PSY001 — A\n### PSY001 — B\n## Fin\n",
                            r"^### PSY001 —[^\n]*$")
        with self.assertRaises(server.ToolError):
            server._section("### PSY001 — A\n", r"^### PSY001 —[^\n]*$")

    def test_crisis_protocol_is_verbatim_and_has_no_emergency_number(self):
        result = server.call_tool("keo_crisis_protocol", {})
        self.assertIn(self.master[self.master.index("### §8.3 — Crise"):
                                  self.master.index("### §8.4")].rstrip(), result)
        self.assertNotRegex(result, r"\b(?:15|17|18|112|114|119|3114|3919)\b")

    def test_status_rejects_mismatched_hash(self):
        with mock.patch.object(server, "_zip_bytes", return_value=(
            b"**Version:** V0\n**SHA-256:** `" + b"0" * 64 + b"`\n")):
            with self.assertRaisesRegex(server.ToolError, "SHA-256 normalisé différent"):
                server.call_tool("keo_status", {})

    def test_stdio_protocol_and_error_result(self):
        calls = [
            {"jsonrpc": "2.0", "id": 1, "method": "tools/list"},
            {"jsonrpc": "2.0", "id": 2, "method": "tools/call",
             "params": {"name": "keo_psy_fiche", "arguments": {"numero": 4}}},
            {"jsonrpc": "2.0", "id": 3, "method": "tools/call",
             "params": {"name": "keo_ms_fiche", "arguments": {"numero": 61}}},
            {"jsonrpc": "2.0", "id": 4, "method": "tools/call",
             "params": {"name": "keo_crisis_protocol", "arguments": {}}},
            {"jsonrpc": "2.0", "id": 5, "method": "tools/call",
             "params": {"name": "keo_status", "arguments": {}}},
        ]
        proc = subprocess.run([sys.executable, "-I", str(SERVER)],
                              input="\n".join(json.dumps(c) for c in calls) + "\n",
                              capture_output=True, text=True, check=True)
        replies = [json.loads(line) for line in proc.stdout.splitlines()]
        self.assertEqual(len(replies), len(calls))
        names = {tool["name"] for tool in replies[0]["result"]["tools"]}
        self.assertTrue({"keo_psy_fiche", "keo_ms_fiche", "keo_crisis_protocol",
                         "keo_status"}.issubset(names))
        self.assertFalse(replies[1]["result"]["isError"])
        self.assertTrue(replies[2]["result"]["isError"])
        self.assertFalse(replies[3]["result"]["isError"])
        self.assertFalse(replies[4]["result"]["isError"])

    def test_vscode_configuration_starts_server(self):
        root = SERVER.parents[2]
        config = json.loads((root / ".vscode" / "mcp.json").read_text())
        template = json.loads((root / "mcp.json").read_text())
        self.assertEqual(config, template)
        settings = config["servers"]["keo-local"]
        args = [arg.replace("${workspaceFolder}", str(root)) for arg in settings["args"]]
        proc = subprocess.run(
            [settings["command"], *args],
            input=json.dumps({"jsonrpc": "2.0", "id": 1, "method": "tools/list"}) + "\n",
            capture_output=True, text=True, check=True,
        )
        tools = json.loads(proc.stdout)["result"]["tools"]
        self.assertIn("keo_status", {tool["name"] for tool in tools})

    def test_master_dimensions_check_each_threshold(self):
        master = server._zip_bytes(server.MASTER_PATH)
        for data, expected in ((master, [True, True]),
                               (master + b"x", [False, True]),
                               (master.replace(b"\n", b"x", 1), [True, False])):
            with self.subTest(expected=expected), mock.patch.object(verifier, "check") as check:
                verifier.check_master_dimensions(data)
                self.assertEqual([call.args[1] for call in check.call_args_list], expected)


class KeoReadCursorTest(unittest.TestCase):
    """keo_read par cursor/nextCursor (2026-12-16), sans changer la lecture par offset."""
    MASTER_SHA = "6ba1368f089900a0b29c188a6ed81290a316c1a5baf641646c2c7215fd822f46"

    @classmethod
    def setUpClass(cls):
        cls.raw = server._zip_bytes(server.MASTER_PATH)
        cls.text = cls.raw.decode("utf-8")

    @staticmethod
    def rpc(args):
        """tools/call comme un client MCP : (texte, None) ou (None, erreur -32602)."""
        msg = {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
               "params": {"name": "keo_read", "arguments": args}}
        try:
            res = server.handle(msg)
        except server.InvalidParams as e:
            return None, e
        assert not res["isError"], res
        return res["content"][0]["text"], None

    @staticmethod
    def decouper(text):
        """(début, fin, nextCursor, tranche exacte) d'une réponse."""
        head, _, body = text.partition("\n")
        m = re.fullmatch(r"\[(.+) \| caractères (\d+)-(\d+) sur (\d+) \| nextCursor=(\S+) .*\]", head)
        debut, fin, cur = int(m.group(2)), int(m.group(3)), m.group(5)
        if cur == "null":
            return debut, fin, None, body
        suffixe = f"\n[suite : offset={fin}]"
        assert body.endswith(suffixe)
        return debut, fin, cur, body[:-len(suffixe)]

    def lire_par_curseur(self, premier):
        parts, args, appels = [], dict(premier), 0
        while True:
            text, err = self.rpc(args)
            self.assertIsNone(err)
            appels += 1
            _, _, cur, tranche = self.decouper(text)
            parts.append(tranche)
            if cur is None:
                return "".join(parts), appels
            args = {"path": premier["path"], "cursor": cur}

    def test_sans_cursor_premier_segment_et_suffixe_inchanges(self):
        text, _ = self.rpc({"path": server.MASTER_PATH})
        self.assertTrue(text.startswith(f"[{server.MASTER_PATH} | caractères 0-60000 sur {len(self.text)} | "))
        self.assertTrue(text.endswith("\n[suite : offset=60000]"))
        self.assertEqual(self.decouper(text)[3], self.text[:60000])

    def test_suivre_nextCursor_reconstitue_le_maitre_octet_pour_octet(self):
        for premier, appels_attendus in (({"path": server.MASTER_PATH}, 4),
                                         ({"path": server.MASTER_PATH, "limit": 7000}, 26)):
            with self.subTest(premier=premier):
                lu, appels = self.lire_par_curseur(premier)
                self.assertEqual(appels, appels_attendus)
                self.assertEqual(hashlib.sha256(lu.encode("utf-8")).hexdigest(), self.MASTER_SHA)
                self.assertEqual(lu.encode("utf-8"), self.raw)

    def test_lecture_par_offset_toujours_valide(self):
        parts, off = [], 0
        while True:
            text, err = self.rpc({"path": server.MASTER_PATH, "offset": off})
            self.assertIsNone(err)
            debut, fin, cur, tranche = self.decouper(text)
            self.assertEqual(debut, off)
            parts.append(tranche)
            if cur is None:
                break
            off = fin
        self.assertEqual("".join(parts), self.text)

    def test_cursor_vide_vaut_premier_appel(self):
        self.assertEqual(self.rpc({"path": server.MASTER_PATH, "cursor": ""})[0],
                         self.rpc({"path": server.MASTER_PATH})[0])

    def test_parametres_invalides_donnent_32602(self):
        autre = "keo-memoire-knowledge-connaissances.zip/keo-memoire-knowledge-connaissances/knowledge/ps-ms-catalog.md"
        cas = {
            "format": {"cursor": "pas-un-curseur"},
            "base64 illisible": {"cursor": "k1!!!!"},
            "contenu inconnu": {"cursor": "k1" + "eC55Lno"},
            "autre fichier": {"cursor": server._cursor_encode(autre, 100, 100)},
            "hors limites": {"cursor": server._cursor_encode(server.MASTER_PATH, len(self.text), 100)},
            "limit nulle dans le curseur": {"cursor": server._cursor_encode(server.MASTER_PATH, 10, 0)},
            "offset et cursor": {"cursor": server._cursor_encode(server.MASTER_PATH, 10, 100), "offset": 5},
            "offset négatif": {"offset": -1},
            "limit nulle": {"limit": 0},
            "cursor nombre": {"cursor": 0},
            "cursor liste": {"cursor": []},
        }
        for nom, args in cas.items():
            with self.subTest(cas=nom):
                text, err = self.rpc({"path": server.MASTER_PATH, **args})
                self.assertIsNone(text)
                self.assertIn("[BLOQUÉ]", str(err))

    def test_erreur_32602_par_le_protocole_stdio(self):
        appels = [
            {"jsonrpc": "2.0", "id": 1, "method": "tools/call",
             "params": {"name": "keo_read", "arguments": {"path": server.MASTER_PATH, "cursor": "k1AAAA"}}},
            {"jsonrpc": "2.0", "id": 2, "method": "tools/call",
             "params": {"name": "keo_read", "arguments": {"path": server.MASTER_PATH, "limit": 5}}},
        ]
        proc = subprocess.run([sys.executable, "-I", str(SERVER)],
                              input="\n".join(json.dumps(c) for c in appels) + "\n",
                              capture_output=True, text=True, check=True)
        r1, r2 = [json.loads(line) for line in proc.stdout.splitlines()]
        self.assertEqual(r1["error"]["code"], -32602)
        self.assertNotIn("result", r1)
        self.assertFalse(r2["result"]["isError"])
        self.assertIn("nextCursor=k1", r2["result"]["content"][0]["text"].partition("\n")[0])

    def test_schema_declare_cursor_et_nextCursor(self):
        outil = next(t for t in server.TOOLS if t["name"] == "keo_read")
        self.assertEqual(set(outil["inputSchema"]["properties"]), {"path", "offset", "limit", "cursor"})
        self.assertRegex("", outil["inputSchema"]["properties"]["cursor"]["pattern"])
        self.assertRegex(server._cursor_encode(server.MASTER_PATH, 1, 1),
                         outil["inputSchema"]["properties"]["cursor"]["pattern"])
        self.assertIn("nextCursor", outil["description"])


if __name__ == "__main__":
    unittest.main()
