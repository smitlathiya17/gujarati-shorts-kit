"""Stage 2 - Script: series.json -> one folder per episode with episode.json, lines.json (for TTS) and caption.txt.

A series file holds everything a writer decides; the kit only formats it. See templates/series.template.json."""
import json
import os

from .gujarati import num_word, risky_phrases, is_gujarati, word_count, BELIEF_MARKERS

# Scenes the 2D styles draw (styles/common.js SCENES + each style's extras); see docs/07-styles.md
SCENES = {"village", "field", "temple", "deity", "people", "king", "journey", "festival", "night", "battle", "sage"}
EXTRA_SCENES = {"fort", "stepwell", "ship", "scroll", "shrine", "devotee", "meldi", "vahans", "grandma", "shadow", "tapas", "heaven", "pray",
                "carcass", "birth", "slay", "flowers", "items", "crown", "sorcery", "diyas", "garba", "map", "pilgrims", "seva", "aarti"}

DEFAULTS = {
    "voice": "gu-IN-NiranjanNeural",
    "rate": "+8%",
    "pitch": "+0Hz",
    "hashtags": "#Gujarati #ગુજરાત",
    "hook_emoji": "",
    "share_line": "",
    "sign_off": "",
    "finale_line": "",
    "next_line": "ભાગ {next_num} માં, {next}. {sign_off}",
    "caption_next": "આગલો ભાગ: \"{next}\" — ફૉલો કરો",
    "caption_finale": "શ્રેણી સંપૂર્ણ 🙏 — ફૉલો કરો",
}


def load_series(path):
    with open(path, encoding="utf-8") as f:
        s = json.load(f)
    for k, v in DEFAULTS.items():
        s.setdefault(k, v)
    s.setdefault("total", max(e["n"] for e in s["episodes"]))
    s["_dir"] = os.path.dirname(os.path.abspath(path))
    return s


def out_dir(series, n, root=None):
    root = root or os.path.join(series["_dir"], "out")
    return os.path.join(root, f"ep{n:02d}")


def beats_from_words(text, words):
    """Place a beat at each word, as a fraction (0..1) of the line. Words are searched in order."""
    out, pos = [], 0
    for w in words:
        i = text.find(w, pos)
        if i < 0:
            i = text.find(w)
        out.append(round(max(0.02, i / len(text)), 3) if i >= 0 else 0.5)
        pos = max(pos, i + 1)
    return out


def build_episode(series, ep):
    """Episode dict with numbered lines and the spoken end card appended."""
    lines = []
    for i, l in enumerate(ep["lines"]):
        l = dict(l)
        l["id"] = f"L{i + 1:02d}"
        if "beatAt" in l:
            l["beats"] = beats_from_words(l["text"], l.pop("beatAt"))
        lines.append(l)
    if ep.get("next"):
        end = series["next_line"].format(next_num=num_word(ep["n"] + 1), next=ep["next"], sign_off=series["sign_off"]).strip()
    else:
        end = (series["finale_line"] or series["sign_off"]).strip()
    if end:
        lines.append({"id": f"L{len(lines) + 1:02d}", "s": "theatre", "text": end})
    out = {k: ep.get(k) for k in ("n", "title", "next", "plaque", "tag")}
    out["series"] = series["series"]
    out["lines"] = lines
    return out


def tts_lines(series, ep_built):
    return [{"id": l["id"], "text": l["text"], "say": l.get("say", l["text"]),
             "voice": l.get("voice", series["voice"]), "rate": l.get("rate", series["rate"]),
             "pitch": l.get("pitch", series["pitch"])} for l in ep_built["lines"]]


def caption(series, ep):
    """Post caption: hook, body, question, share line, part counter + teaser, hashtags."""
    n, total = ep["n"], series["total"]
    nxt = series["caption_next"].format(next=ep["next"]) if ep.get("next") else series["caption_finale"]
    hook = ep.get("hook", ep["lines"][0]["text"])
    parts = [f"{hook} {series['hook_emoji']}".strip(), ep.get("body", "")]
    ask = "\n".join(x for x in (ep.get("q", ""), series["share_line"]) if x)
    parts += [ask, f"ભાગ {n}/{total} · {nxt}" if total > 1 else "", series["hashtags"]]
    return "\n\n".join(p for p in parts if p) + "\n"


def write_episode(series, ep, root=None):
    d = out_dir(series, ep["n"], root)
    os.makedirs(d, exist_ok=True)
    built = build_episode(series, ep)
    with open(os.path.join(d, "episode.json"), "w", encoding="utf-8") as f:
        json.dump(built, f, ensure_ascii=False, indent=1)
    with open(os.path.join(d, "lines.json"), "w", encoding="utf-8") as f:
        json.dump(tts_lines(series, built), f, ensure_ascii=False, indent=1)
    with open(os.path.join(d, "caption.txt"), "w", encoding="utf-8") as f:
        f.write(caption(series, ep))
    return d, built


def check(series):
    """Lint a series. Returns a list of (level, message). level is 'error' or 'warn'."""
    probs = []
    seen = set()
    for ep in series["episodes"]:
        n = ep.get("n")
        tag = f"ep{n}"
        if n in seen:
            probs.append(("error", f"{tag}: episode number used twice"))
        seen.add(n)
        for k in ("title", "lines"):
            if not ep.get(k):
                probs.append(("error", f"{tag}: missing '{k}'"))
        lines = ep.get("lines", [])
        if len(lines) < 5 or len(lines) > 12:
            probs.append(("warn", f"{tag}: {len(lines)} lines (8 is the sweet spot for a 50-60 s reel)"))
        if lines and lines[1].get("s") != "title":
            probs.append(("warn", f"{tag}: line 2 is usually the title shot (s='title')"))
        if lines and word_count(lines[0]["text"]) > 16:
            probs.append(("warn", f"{tag}: hook is {word_count(lines[0]['text'])} words; keep it under ~14 so it lands in 3 s"))
        all_text = " ".join(l["text"] for l in lines) + " " + ep.get("body", "")
        for l in lines:
            t = l["text"]
            if not is_gujarati(t):
                probs.append(("warn", f"{tag} '{t[:30]}…': not mostly Gujarati script"))
            if word_count(t) > 24:
                probs.append(("warn", f"{tag} '{t[:30]}…': {word_count(t)} words; split long lines (subtitles get crowded)"))
            for w in risky_phrases(t):
                probs.append(("error", f"{tag}: '{w}' sounds like a promise/claim; tell it as belief or remove it"))
            sc = l.get("scene")
            if sc and sc not in SCENES and sc not in EXTRA_SCENES:
                probs.append(("warn", f"{tag}: scene '{sc}' is not drawn by any style (see docs/07-styles.md)"))
            for w in l.get("beatAt", []):
                if w not in t:
                    probs.append(("error", f"{tag}: beatAt word '{w}' not found in its line"))
        if ep.get("legend") and not any(m in all_text for m in BELIEF_MARKERS):
            probs.append(("warn", f"{tag}: marked as legend but never says 'લોકકથા મુજબ' / 'ભક્તો માને છે'"))
        if ep.get("next") is None and n != series["total"]:
            probs.append(("warn", f"{tag}: no 'next' but it isn't the last part"))
    return probs
