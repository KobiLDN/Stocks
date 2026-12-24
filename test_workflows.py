"""Guards on the GitHub workflows (stock-desk I22). Run: python -m unittest test_workflows.py   (also run in CI)

A bot that pushes its output to a fixed `main` does so from any branch it is dispatched on, so a branch
test run changes the live site (22 Dec 2026: a branch run of Trading: Generate AI Analysis committed to main).
"""
import glob
import os
import re
import unittest

import yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
PUSH_TO_MAIN = re.compile(r"git push[^\n]*(origin main\b|HEAD:main\b)")


def load():
    for path in sorted(glob.glob(os.path.join(ROOT, ".github", "workflows", "*.yml"))):
        with open(path, encoding="utf-8") as f:
            yield os.path.basename(path), yaml.safe_load(f)


def steps():
    for name, wf in load():
        for job_name, job in (wf.get("jobs") or {}).items():
            for st in job.get("steps") or []:
                yield name, job_name, job, st


class PushTargets(unittest.TestCase):
    def test_a_push_to_a_fixed_main_only_runs_on_main(self):
        bad = []
        for name, job_name, job, st in steps():
            if PUSH_TO_MAIN.search(st.get("run") or ""):
                guard = f"{st.get('if', '')} {job.get('if', '')}"
                if "refs/heads/main" not in guard:
                    bad.append(f"{name}: job {job_name}, step {st.get('name')!r}")
        self.assertEqual(bad, [], "pushes to main that also run on branches")

    def test_trading_workflows_push_to_their_own_branch(self):
        for name in ("trading-prices.yml", "trading-analysis.yml"):
            found = [st for n, _, _, st in steps() if n == name and "git push" in (st.get("run") or "")]
            self.assertEqual(len(found), 1, name)
            st = found[0]
            self.assertEqual(st["env"]["TARGET"], "${{ github.ref_name }}", name)
            self.assertIn('git push origin "HEAD:$TARGET"', st["run"], name)

    def test_branch_runs_get_their_own_concurrency_group(self):
        """One shared group would queue a branch test run in front of a scheduled main run."""
        for name, wf in load():
            group = (wf.get("concurrency") or {}).get("group", "")
            if name in ("trading-prices.yml", "trading-analysis.yml"):
                self.assertIn("github.ref", group, name)
                self.assertIn("format(", group, name)


if __name__ == "__main__":
    unittest.main()
