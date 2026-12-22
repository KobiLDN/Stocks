"""A dropped connection to OpenRouter is retried in the Trading Hub analysis (Stocks #173, I16).
Run: python -m unittest trading/bots/test_analysis_retry.py"""
import os
import sys
import unittest
from unittest import mock

import requests

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import generate_analysis as ga  # noqa: E402


class Reply:
    ok = True
    status_code = 200


class AnalysisRetry(unittest.TestCase):
    def setUp(self):
        p = mock.patch.object(ga, "RETRY_PAUSE_S", 0)
        p.start()
        self.addCleanup(p.stop)

    def test_dropped_connection_is_retried(self):
        calls = []

        def post(url, headers=None, json=None, timeout=None):
            calls.append(1)
            if len(calls) < 3:
                raise requests.exceptions.ChunkedEncodingError("Response ended prematurely")
            return Reply()
        with mock.patch.object(ga.requests, "post", post):
            self.assertIsInstance(ga.post_openrouter({}, {}), Reply)
        self.assertEqual(len(calls), 3)

    def test_original_error_after_three_tries(self):
        calls = []

        def post(url, headers=None, json=None, timeout=None):
            calls.append(1)
            raise requests.exceptions.ConnectionError("reset by peer")
        with mock.patch.object(ga.requests, "post", post), self.assertRaises(requests.exceptions.ConnectionError):
            ga.post_openrouter({}, {})
        self.assertEqual(len(calls), 3)

    def test_slow_reply_is_not_retried(self):
        calls = []

        def post(url, headers=None, json=None, timeout=None):
            calls.append(1)
            raise requests.exceptions.ReadTimeout("read timed out")
        with mock.patch.object(ga.requests, "post", post), self.assertRaises(requests.exceptions.ReadTimeout):
            ga.post_openrouter({}, {})
        self.assertEqual(len(calls), 1)


if __name__ == "__main__":
    unittest.main()
