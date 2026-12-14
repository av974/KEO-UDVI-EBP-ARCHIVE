#!/usr/bin/env python3
"""Tests de lecture MCP KEO, sans dépendance externe."""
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


if __name__ == "__main__":
    unittest.main()
