"""Offline tests (no network): python -m unittest discover tests"""
import json, os, tempfile, unittest
import numpy as np
from gskit import script as S, timeline as T, music as M
from gskit.gujarati import num_word, gu_digits, is_gujarati, risky_phrases

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Gujarati(unittest.TestCase):
    def test_numbers(self):
        self.assertEqual(num_word(10), "દસ"); self.assertEqual(num_word(20), "વીસ"); self.assertEqual(gu_digits(12), "૧૨")

    def test_checks(self):
        self.assertTrue(is_gujarati("જય મા મેલડી")); self.assertFalse(is_gujarati("hello world"))
        self.assertIn("ગેરંટી", risky_phrases("૧૦૦ ટકા ગેરંટી"))


class Pipeline(unittest.TestCase):
    def setUp(self):
        self.series = S.load_series(os.path.join(ROOT, "templates", "series.template.json"))

    def test_template_is_clean(self):
        self.assertEqual([p for p in S.check(self.series) if p[0] == "error"], [])

    def test_examples_are_clean(self):
        ex = S.load_series(os.path.join(ROOT, "examples", "meldi-maa", "series.json"))
        self.assertEqual([p for p in S.check(ex) if p[0] == "error"], [])
        self.assertEqual(len(ex["episodes"]), 20)

    def test_script_timeline_music(self):
        with tempfile.TemporaryDirectory() as d:
            ep = self.series["episodes"][0]
            out, built = S.write_episode(self.series, ep, d)
            self.assertTrue(built["lines"][-1]["s"] == "theatre")
            for f in ("episode.json", "lines.json", "caption.txt"):
                self.assertTrue(os.path.exists(os.path.join(out, f)))
            dur = {l["id"]: 3.0 + 0.1 * i for i, l in enumerate(built["lines"])}
            tl = T.write(out, built, dur)
            ts = [l["t"] for l in tl["lines"]]
            self.assertEqual(ts, sorted(ts))
            self.assertGreaterEqual(tl["lines"][2]["t"] - tl["lines"][1]["t"] + 0.3, T.TITLE_MIN - 1e-6)
            self.assertAlmostEqual(sum(s["d"] for s in tl["shots"]), tl["dur"], places=2)
            self.assertIn("-->", open(os.path.join(out, "subs.srt"), encoding="utf-8").read())
            sc = M.compose(tl, seed=1)
            self.assertEqual(sc.shape[1], 2)
            self.assertLess(np.abs(sc).max(), 0.9); self.assertGreater(np.abs(sc).max(), 0.01)

    def test_beats(self):
        self.assertEqual(S.beats_from_words("એક બે ત્રણ", ["એક"]), [0.02])


if __name__ == "__main__":
    unittest.main()
