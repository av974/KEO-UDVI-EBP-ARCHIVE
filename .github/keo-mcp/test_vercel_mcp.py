#!/usr/bin/env python3
"""Tests du point d'accès MCP pour Vercel (`api/mcp.py`), par de vraies requêtes HTTP locales."""
import http.client
import importlib.util
import json
import os
import threading
import unittest
from http.server import ThreadingHTTPServer

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
spec = importlib.util.spec_from_file_location("vercel_mcp", os.path.join(ROOT, "api", "mcp.py"))
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


class VercelMcp(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.srv = ThreadingHTTPServer(("127.0.0.1", 0), mod.handler)
        threading.Thread(target=cls.srv.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.srv.shutdown()
        cls.srv.server_close()

    def http(self, method, body=None):
        c = http.client.HTTPConnection("127.0.0.1", self.srv.server_port, timeout=30)
        c.request(method, "/mcp", body, {"Content-Type": "application/json"})
        r = c.getresponse()
        data = r.read()
        c.close()
        return r.status, json.loads(data) if data else None

    def rpc(self, method, params=None):
        status, d = self.http("POST", json.dumps(
            {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}))
        self.assertEqual(status, 200)
        return d

    def tool(self, name, **args):
        return self.rpc("tools/call", {"name": name, "arguments": args})["result"]

    def test_connexion(self):
        self.assertEqual(self.rpc("initialize", {"protocolVersion": "2025-06-18"})
                         ["result"]["protocolVersion"], "2025-06-18")
        self.assertIn(self.rpc("initialize", {"protocolVersion": "1900-01-01"})
                      ["result"]["protocolVersion"], mod.VERSIONS)
        self.assertEqual(self.http("POST", '{"jsonrpc":"2.0","method":"notifications/initialized"}'),
                         (202, None))
        self.assertEqual(len(self.rpc("tools/list")["result"]["tools"]), 8)
        self.assertEqual(self.rpc("ping")["result"], {})

    def test_outils(self):
        self.assertIn("V15.9.2-FINALE", self.tool("keo_status")["content"][0]["text"])
        self.assertIn("### PSY001 —", self.tool("keo_psy_fiche", numero=1)["content"][0]["text"])
        self.assertIn("### MS060 —", self.tool("keo_ms_fiche", numero=60)["content"][0]["text"])
        self.assertIn("§8.3", self.tool("keo_crisis_protocol")["content"][0]["text"])
        self.assertIn("MS060", self.tool("keo_search", query="MS060")["content"][0]["text"])
        page = self.tool("keo_read", path=mod.keo.MASTER_PATH, limit=100)
        self.assertIn("nextCursor=k1", page["content"][0]["text"])
        self.assertFalse(self.tool("local_sha256", path=mod.keo.MASTER_PATH)["isError"])

    def test_refus(self):
        for path in ("vercel.json", "../../etc/passwd", "/etc/passwd"):
            self.assertTrue(self.tool("local_sha256", path=path)["isError"])
            self.assertTrue(self.tool("keo_read", path=path)["isError"])
        self.assertTrue(self.tool("keo_ms_fiche", numero=61)["isError"])
        self.assertEqual(self.rpc("tools/call", {"name": "inconnu"})["error"]["code"], -32602)
        self.assertEqual(self.rpc("tools/call", {"name": "keo_list", "arguments": {"contains": 5}})
                         ["error"]["code"], -32602)
        self.assertEqual(self.rpc("inconnue")["error"]["code"], -32601)

    def test_http(self):
        self.assertEqual(self.http("GET")[0], 405)
        self.assertEqual(self.http("OPTIONS")[0], 204)
        self.assertEqual(self.http("POST", "{")[0], 400)
        self.assertEqual(self.http("POST", "[]")[0], 400)
        self.assertEqual(self.http("POST", " " * (mod.MAX_BODY + 1))[0], 413)


if __name__ == "__main__":
    unittest.main()
