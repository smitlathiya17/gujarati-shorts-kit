# 4. Audio (free) / અવાજ અને સંગીત

```sh
python -m gskit audio my-series/series.json --ep 1      # or --all
```
Per episode, in `out/epNN/`:

| File | What |
|---|---|
| `voice/L01.wav …`, `voice/dur.json` | narration, one file per line, silence trimmed |
| `timeline.json` | when each line and shot starts (the contract with the video step) |
| `subs.srt` | Gujarati subtitles (upload to YouTube/Facebook, or burn in with any editor) |
| `score.wav` | the music, composed for this timeline |
| `mix.wav` | final audio: voice + ducked music, **−14 LUFS / −1.5 dBTP** |
| `caption.txt` | post caption |

Part 9 of the example: 9 lines → 53 s mix in about 20 s on a laptop.

## Voice: Microsoft Edge neural TTS (free)
- `gu-IN-NiranjanNeural` (male, warm narrator) — used for all 20 example reels at `rate: +8%`.
- `gu-IN-DhwaniNeural` (female).
- `python -m gskit voices` lists what Microsoft currently offers.
- Needs internet; no account or key. MP3s are cached in `voice/.cache`, so only changed lines are fetched again.
- **Terms:** edge-tts talks to Microsoft's online read-aloud service. It's widely used for free, but it is not an official API and Microsoft's terms apply. For commercial or large-scale use, consider Azure Speech (same voices, paid, with a free tier).

### Pronunciation fixes
TTS reads what it sees. If a word comes out wrong, keep the subtitle in `text` and give the voice a respelling in `say`:
- numbers & years → words: `"say": "વર્ષ બે હજાર એકવીસમાં"`
- English words → Gujarati script: "UNESCO" → "યુનેસ્કો"
- names stressed wrong → add a comma or split with a space: "અમરત બાપા" vs "અમરતબાપા"
- abbreviations → spell out.

## Music: synthesised, royalty-free
`gskit/music.py` builds the score from scratch with numpy — no samples, no loops, nothing to license. You can monetise it.
- **Tanpura** drone on Sa (D), Karplus–Strong strings with a jawari buzz.
- **Bansuri**-like flute improvising inside the series' raag (`yaman`, `bhupali`, `bhairavi`).
- **Dholak** (dha / ta / ge) theka for `festive` lines, heartbeat for `dark`, a hit on every `beatAt` word.
- **Gong + manjira + drum roll** on the `verse` line.
- Each episode gets its own seed, so every part sounds related but different.

Want your own music instead? Replace `score.wav` and re-run only the mix:
```python
from gskit import mix, music; import json, soundfile as sf
d = "my-series/out/ep01"; tl = json.load(open(f"{d}/timeline.json"))
score, sr = sf.read("my_track.wav"); mix.mix(d, tl, score)   # must be 48 kHz stereo
```

## Mix
Voice levelled + 3:1 compression + warmth + small room; music ducks 12 dB under speech; two-pass ffmpeg `loudnorm` to −14 LUFS — the level Instagram, Facebook and YouTube normalise to, so your reel won't be turned down or sound weak.

## Requirements
Python 3.9+, `ffmpeg` on PATH, `pip install -r requirements.txt` (edge-tts, numpy, scipy, soundfile).
