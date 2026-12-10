"""Stage 3a - Voice: free Gujarati narration with Microsoft Edge neural voices (edge-tts).

Voices: gu-IN-NiranjanNeural (male) and gu-IN-DhwaniNeural (female). No API key, no cost.
It is an online service: it needs internet, and Microsoft's terms apply to how you use the audio.

Each line -> voice/<id>.wav (24 kHz mono, silence trimmed) + voice/dur.json. MP3s are cached by
(voice, rate, pitch, text), so re-running only fetches lines you changed.
The cache/retry/trim approach follows core/tts/tts_zh.py in Lemo-Opuscar (MIT), rewritten for this kit."""
import asyncio
import hashlib
import io
import json
import os
import re
import subprocess
import sys

import numpy as np
import soundfile as sf

SR = 24000
VOICES = {"male": "gu-IN-NiranjanNeural", "female": "gu-IN-DhwaniNeural"}


async def _synth(text, voice, rate, pitch, path):
    import edge_tts
    part = path + ".part"
    last = None
    try:
        for attempt in range(3):
            try:
                await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(part)
                if os.path.getsize(part) == 0:
                    raise OSError("empty audio")
                os.replace(part, path)
                return
            except Exception as e:  # network hiccups: retry; a bad voice name won't fix itself
                last = e
                if type(e).__name__ == "NoAudioReceived":
                    break
                await asyncio.sleep(1.5 * (attempt + 1))
        raise last
    finally:
        if os.path.exists(part):
            os.remove(part)


def _decode(mp3):
    try:
        r = subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-ar", str(SR), "-ac", "1", "-f", "wav", "-"],
                           capture_output=True, check=True)
    except FileNotFoundError:
        sys.exit("gskit: ffmpeg is needed (brew install ffmpeg / apt install ffmpeg / winget install ffmpeg)")
    except subprocess.CalledProcessError:
        return None
    try:
        a, _ = sf.read(io.BytesIO(r.stdout), dtype="float32")
    except Exception:
        return None
    return a if len(a) > 0.15 * SR and float(np.abs(a).max()) > 1e-3 else None


def synth_lines(lines, out):
    """lines = [{id, text, say?, voice, rate, pitch}] -> out/<id>.wav, out/dur.json. Returns {id: seconds}."""
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        sys.exit("gskit: edge-tts is missing: pip install -r requirements.txt")
    cache = os.path.join(out, ".cache")
    os.makedirs(cache, exist_ok=True)
    dur = {}
    for L in lines:
        voice, rate, pitch = L.get("voice", VOICES["male"]), L.get("rate", "+0%"), L.get("pitch", "+0Hz")
        if not re.fullmatch(r"[+-]\d+%", rate) or not re.fullmatch(r"[+-]\d+Hz", pitch):
            sys.exit(f"gskit: line {L['id']}: rate must look like '+8%' and pitch like '+0Hz'")
        say = L.get("say") or L["text"]
        key = hashlib.sha1(json.dumps([voice, rate, pitch, say], ensure_ascii=False).encode()).hexdigest()[:16]
        mp3 = os.path.join(cache, key + ".mp3")
        y = _decode(mp3) if os.path.exists(mp3) else None
        if y is None:
            try:
                asyncio.run(_synth(say, voice, rate, pitch, mp3))
            except Exception as e:
                sys.exit(f"gskit: could not get audio for {L['id']} ({type(e).__name__}: {str(e)[:160]}). "
                         "edge-tts needs internet; check the voice name with `python -m gskit voices`.")
            y = _decode(mp3)
            if y is None:
                sys.exit(f"gskit: audio for {L['id']} could not be decoded; run again")
        nz = np.where(np.abs(y) > np.abs(y).max() * 0.02)[0]
        y = y[max(0, nz[0] - int(0.03 * SR)): nz[-1] + int(0.10 * SR)]
        sf.write(os.path.join(out, f"{L['id']}.wav"), y, SR)
        dur[L["id"]] = round(len(y) / SR, 3)
        print(f"  {L['id']} {dur[L['id']]:5.2f}s  {L['text']}")
    with open(os.path.join(out, "dur.json"), "w") as f:
        json.dump(dur, f, indent=1)
    return dur


def list_voices():
    import edge_tts
    vs = asyncio.run(edge_tts.list_voices())
    return [v for v in vs if v["Locale"].startswith("gu-")]
