"""A dropped connection to the AI service is retried in the theme signal scripts (AI, Defence, Crypto),
as in generate_group_signals.py (Stocks #173, I16). The network is faked; nothing is written.

Run: python -m unittest test_theme_signals_retry.py   (also run in CI)
"""
import importlib.util
import os
import unittest
from unittest import mock

import requests

ROOT = os.path.dirname(os.path.abspath(__file__))


def load(folder, name):
    spec = importlib.util.spec_from_file_location(f"{folder}_signals_under_test", os.path.join(ROOT, folder, name))
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


MODULES = {
    "AI": ("AI", "AI_generate_signals_local.py"),
    "Defence": ("Defence", "Defence_generate_signals_local.py"),
    "Crypto": ("Crypto", "Crypto_generate_signals_local.py"),
}


class Reply:
    status_code = 200

    def json(self):
        return {"choices": [{"finish_reason": "stop", "message": {"content": '{"picks": []}'}}], "usage": {}}


class ThemeRetry(unittest.TestCase):
    def each(self):
        for label, (folder, name) in MODULES.items():
            mod = load(folder, name)
            with self.subTest(label), mock.patch.object(mod, "RETRY_PAUSE_S", 0):
                yield mod

    def test_dropped_connection_is_retried(self):
        for mod in self.each():
            calls = []

            def post(url, headers=None, data=None, timeout=None, calls=calls):
                calls.append(1)
                if len(calls) < 3:
                    raise requests.exceptions.ChunkedEncodingError("Response ended prematurely")
                return Reply()
            with mock.patch.object(mod.requests, "post", post):
                self.assertEqual(mod.call_api("k", "sys", "user"), '{"picks": []}')
            self.assertEqual(len(calls), 3)

    def test_gives_up_after_three_tries(self):
        for mod in self.each():
            calls = []

            def post(url, headers=None, data=None, timeout=None, calls=calls):
                calls.append(1)
                raise requests.exceptions.ConnectionError("reset by peer")
            with mock.patch.object(mod.requests, "post", post), self.assertRaises(SystemExit):
                mod.call_api("k", "sys", "user")
            self.assertEqual(len(calls), 3)

    def test_slow_reply_is_not_retried(self):
        for mod in self.each():
            calls = []

            def post(url, headers=None, data=None, timeout=None, calls=calls):
                calls.append(1)
                raise requests.exceptions.ReadTimeout("read timed out")
            with mock.patch.object(mod.requests, "post", post), self.assertRaises(SystemExit):
                mod.call_api("k", "sys", "user")
            self.assertEqual(len(calls), 1)


if __name__ == "__main__":
    unittest.main()
