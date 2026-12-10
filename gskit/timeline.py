"""Stage 3b - Timing: place every line on the clock from the real voice durations, group lines into shots,
and write timeline.json (the contract between audio and video) plus subtitles (SRT).

Rules (tuned on 20 reels, 50-60 s each):
  - first line starts at 0.4 s; 1.0 s pause after the hook
  - 0.55 s between lines in the same shot, 0.95 s when the shot changes, 2.0 s after a 'verse' line
  - the title shot is held at least 5.45 s so the title card can be read
  - +0.8 s breath before the end card ('theatre' line); video ends 2.4 s after the last word
  - consecutive lines with the same s|v (shot key|variant) share one shot; each shot starts 0.35 s before its first line"""
import json
import os

GAP_SAME, GAP_CHANGE, GAP_VERSE, GAP_HOOK = 0.55, 0.95, 2.0, 1.0
TITLE_MIN, START, TAIL = 5.45, 0.4, 2.4


def build(episode, dur):
    lines = [dict(l, d=dur[l["id"]]) for l in episode["lines"]]
    tc = START
    for i, l in enumerate(lines):
        l["t"] = round(tc, 3)
        nx = lines[i + 1] if i + 1 < len(lines) else None
        gap = GAP_SAME
        if nx and nx["s"] != l["s"]:
            gap = GAP_CHANGE
        if l.get("verse"):
            gap = GAP_VERSE
        if i == 0:
            gap = GAP_HOOK
        tc = l["t"] + l["d"] + gap
        if i == 1:
            tc = max(tc, l["t"] - 0.3 + TITLE_MIN)
        if nx and nx["s"] == "theatre":
            tc += 0.8
    key = lambda l: l["s"] + "|" + (l.get("cam") or l.get("v") or "")
    shots = []
    for l in lines:
        if shots and key(shots[-1]["lines"][0]) == key(l) and l["s"] != "title":
            shots[-1]["lines"].append(l)
        else:
            shots.append({"s": l["s"], "v": l.get("v", ""), "lines": [l]})
    for i, s in enumerate(shots):
        s["t"] = 0 if i == 0 else round(s["lines"][0]["t"] - (1.6 if s["s"] == "theatre" else 0.35), 3)
    last = lines[-1]
    total = round(last["t"] + last["d"] + TAIL, 2)
    for i, s in enumerate(shots):
        s["d"] = round((shots[i + 1]["t"] if i + 1 < len(shots) else total) - s["t"], 3)
    return {
        "n": episode["n"], "title": episode.get("title"), "next": episode.get("next"), "plaque": episode.get("plaque"),
        "tag": episode.get("tag"), "series": episode.get("series"), "dur": total,
        "lines": [{"id": l["id"], "s": l["s"], "v": l.get("v", ""), "t": l["t"], "d": l["d"], "text": l["text"],
                   "beats": l.get("beats", []), "verse": bool(l.get("verse")), "mood": l.get("mood"), "scene": l.get("scene")} for l in lines],
        "shots": [{"t": s["t"], "d": s["d"], "s": s["s"], "v": s["v"]} for s in shots],
    }


def _ts(t):
    ms = int(round(t * 1000))
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"


def srt(tl):
    rows = []
    for i, l in enumerate(tl["lines"], 1):
        rows.append(f"{i}\n{_ts(l['t'])} --> {_ts(l['t'] + l['d'] + 0.25)}\n{l['text']}\n")
    return "\n".join(rows)


def write(d, episode, dur):
    tl = build(episode, dur)
    with open(os.path.join(d, "timeline.json"), "w", encoding="utf-8") as f:
        json.dump(tl, f, ensure_ascii=False, indent=1)
    with open(os.path.join(d, "subs.srt"), "w", encoding="utf-8") as f:
        f.write(srt(tl))
    return tl
