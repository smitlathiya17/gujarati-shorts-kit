"""gskit - Gujarati Shorts Kit command line.

  python -m gskit new  my-series            start a series folder from the templates
  python -m gskit check my-series/series.json
  python -m gskit script my-series/series.json            -> out/epNN/{episode.json,lines.json,caption.txt}
  python -m gskit audio  my-series/series.json --ep 1 2   -> voice/, timeline.json, subs.srt, score.wav, mix.wav
  python -m gskit audio  my-series/series.json --all
  python -m gskit voices                                  list Gujarati voices
  python -m gskit video-sync my-series/series.json --ep 1 --video video   copy timeline + mix into the 3D renderer"""
import argparse
import json
import os
import shutil
import sys

import soundfile as sf

from . import script as S

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def _eps(series, args):
    if getattr(args, "all", False) or not getattr(args, "ep", None):
        return series["episodes"]
    want = set(args.ep)
    found = [e for e in series["episodes"] if e["n"] in want]
    if len(found) != len(want):
        sys.exit(f"gskit: no such episode(s): {sorted(want - {e['n'] for e in found})}")
    return found


def cmd_new(a):
    if os.path.exists(a.dir) and os.listdir(a.dir):
        sys.exit(f"gskit: {a.dir} already exists and is not empty")
    os.makedirs(a.dir, exist_ok=True)
    for src, dst in [("series.template.json", "series.json"), ("RESEARCH.template.md", "RESEARCH.md"), ("idea-worksheet.md", "IDEA.md")]:
        shutil.copy(os.path.join(ROOT, "templates", src), os.path.join(a.dir, dst))
    print(f"created {a.dir}/: IDEA.md -> RESEARCH.md -> series.json, then: python -m gskit check {a.dir}/series.json")


def cmd_check(a):
    series = S.load_series(a.series)
    probs = S.check(series)
    for lvl, msg in probs:
        print(f"{'ERROR' if lvl == 'error' else 'warn '}  {msg}")
    errs = sum(1 for p in probs if p[0] == "error")
    print(f"{len(series['episodes'])} episodes, {errs} errors, {len(probs) - errs} warnings")
    return 1 if errs else 0


def cmd_script(a):
    series = S.load_series(a.series)
    for ep in _eps(series, a):
        d, built = S.write_episode(series, ep, a.out)
        print(f"ep{ep['n']:02d}  {len(built['lines'])} lines  {sum(len(l['text']) for l in built['lines'])} chars  -> {d}")


def cmd_audio(a):
    from . import tts, timeline, music, mix
    series = S.load_series(a.series)
    for ep in _eps(series, a):
        d, built = S.write_episode(series, ep, a.out)
        print(f"ep{ep['n']:02d}  {built['title']}")
        with open(os.path.join(d, "lines.json"), encoding="utf-8") as f:
            dur = tts.synth_lines(json.load(f), os.path.join(d, "voice"))
        tl = timeline.write(d, built, dur)
        score = music.compose(tl, seed=ep["n"] * 7 + 1, raag=ep.get("raag", series.get("raag", "yaman")))
        sf.write(os.path.join(d, "score.wav"), score, music.SR, subtype="FLOAT")
        lufs = mix.mix(d, tl, score)
        print(f"  -> {d}/mix.wav  {tl['dur']:.1f}s  ({len(tl['shots'])} shots; loudness {lufs:.1f} -> -14 LUFS)")


def cmd_voices(a):
    from . import tts
    for v in tts.list_voices():
        print(v["ShortName"], v["Gender"])


def cmd_video_sync(a):
    series = S.load_series(a.series)
    tl_dir = os.path.join(a.video, "src", "videos", "meldi", "tl")
    pub = os.path.join(a.video, "public", "meldi")
    for ep in _eps(series, a):
        d = S.out_dir(series, ep["n"], a.out)
        src = os.path.join(d, "timeline.json")
        if not os.path.exists(src):
            sys.exit(f"gskit: run `audio` for ep{ep['n']} first")
        os.makedirs(tl_dir, exist_ok=True)
        shutil.copy(src, os.path.join(tl_dir, f"ep{ep['n']:02d}.json"))
        os.makedirs(os.path.join(pub, f"ep{ep['n']:02d}"), exist_ok=True)
        shutil.copy(os.path.join(d, "mix.wav"), os.path.join(pub, f"ep{ep['n']:02d}", "mix.wav"))
        print(f"ep{ep['n']:02d} -> {tl_dir}, {pub}")


def main(argv=None):
    p = argparse.ArgumentParser(prog="gskit", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    x = sub.add_parser("new"); x.add_argument("dir"); x.set_defaults(f=cmd_new)
    for name, f in [("check", cmd_check), ("script", cmd_script), ("audio", cmd_audio), ("video-sync", cmd_video_sync)]:
        x = sub.add_parser(name); x.add_argument("series"); x.set_defaults(f=f)
        if name != "check":
            x.add_argument("--ep", type=int, nargs="+"); x.add_argument("--all", action="store_true")
            x.add_argument("--out", help="output root (default: <series folder>/out)")
        if name == "video-sync":
            x.add_argument("--video", default=os.path.join(ROOT, "video"))
    x = sub.add_parser("voices"); x.set_defaults(f=cmd_voices)
    a = p.parse_args(argv)
    return a.f(a) or 0
