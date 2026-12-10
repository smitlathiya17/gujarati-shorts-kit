# Gujarati Shorts Kit · ગુજરાતી શોર્ટ્સ કિટ

**Idea → script → free Gujarati voice → music → mix → video in 3 ready styles (or 3D)**, for Reels, Shorts and Facebook.

ગુજરાતી રીલ્સ અને શોર્ટ્સ બનાવવા માટેની મફત કિટ: વિચારથી સ્ક્રિપ્ટ, સ્ક્રિપ્ટથી ગુજરાતી અવાજ, સંગીત અને મિક્સ — અને ઇચ્છો તો 3D કાર્ટૂન વિડિયો પણ. કોઈ પેઇડ API નહીં, કોઈ સબ્સ્ક્રિપ્શન નહીં.

Built and tested on a real 20-part devotional series (*મેલડી મા ની કથા*, the full scripts are in [`examples/meldi-maa`](examples/meldi-maa)).

```
 IDEA.md ─► RESEARCH.md ─► series.json ─► gskit check
                                            │
                              gskit audio   ▼
   lines.json ─► Edge TTS (gu-IN Niranjan / Dhwani) ─► voice/*.wav
                                            │
                           timeline.json + subs.srt   (shot & line timing)
                                            │
                score.wav  (tanpura · bansuri · dholak · gong — synthesised, royalty-free)
                                            │
                mix.wav    (voice + ducked music, −14 LUFS)   caption.txt
                                            │
                gskit render --style shadow-puppet | crayon-world | engraving ─► reel_<style>.mp4 1080×1920
                optional: video/ (Remotion + three.js 3D cartoon)
                any of 99 Lemo-Opuscar styles: gskit export-lemo ─► Gujarati voice + timing for that style
```

## Quick start / શરૂઆત

```sh
git clone https://github.com/smitlathiya17/gujarati-shorts-kit && cd gujarati-shorts-kit
python3 -m venv .venv && . .venv/bin/activate
pip install -r requirements.txt          # + ffmpeg: brew install ffmpeg / sudo apt install ffmpeg

python -m gskit new my-series            # IDEA.md, RESEARCH.md, series.json (a Dholavira example to edit)
python -m gskit check my-series/series.json
python -m gskit audio my-series/series.json --all
# -> my-series/out/ep01/mix.wav, subs.srt, caption.txt, timeline.json
```

Try the real example: `python -m gskit audio examples/meldi-maa/series.json --ep 9` → a 53 s mix in ~20 s.

Then make it a video in one of three styles:
```sh
npm install && npm run setup-browser     # once (Node 20+)
python -m gskit render my-series/series.json --ep 1 --style crayon-world    # or shadow-puppet, engraving
```

![The same line of Meldi Maa Part 9 in the three styles](docs/img/styles.jpg)

| `shadow-puppet` (devotional, folk) | `crayon-world` (kids) | `engraving` (history, explainers) |
|---|---|---|
| carved puppets on a lamp-lit screen | a crayon drawing of a 3D village | a copperplate cut line by line, then hand-coloured |

## What's in the box / અંદર શું છે

| Step | Tool | Docs |
|---|---|---|
| 1. Idea — what Gujarati viewers share, series arcs | `templates/idea-worksheet.md` | [docs/01-idea.md](docs/01-idea.md) |
| 2. Research — sources, belief-not-promise wording | `templates/RESEARCH.template.md` | [docs/02-research.md](docs/02-research.md) |
| 3. Script — one `series.json`, linted | `gskit check`, `gskit script` | [docs/03-script.md](docs/03-script.md) |
| 4. Audio — free Gujarati TTS, raag-based music, loudness | `gskit audio` | [docs/04-audio.md](docs/04-audio.md) |
| 5a. Video — 3 ready 2D styles, any script | `gskit render --style …` | [docs/07-styles.md](docs/07-styles.md) |
| 5b. Video — 99 Lemo-Opuscar styles, rated for Gujarati | `gskit export-lemo` | [docs/style-catalogue.md](docs/style-catalogue.md) |
| 5c. Video (optional) — 3D cartoon renderer | `video/` | [docs/05-video.md](docs/05-video.md) |
| 6. Publish — captions, schedule, checklist | `caption.txt` | [docs/06-publish.md](docs/06-publish.md) |
| Gujarati specifics — fonts, digits, honorifics | `gskit/gujarati.py` | [docs/gujarati-notes.md](docs/gujarati-notes.md) |

## A script line looks like this
```json
{"s": "shiva", "text": "ત્યારે મહાદેવ પ્રસન્ન થયા અને નામ આપ્યું, મેલડી.", "verse": true, "beatAt": ["મેલડી"]}
```
`s` = shot, `verse` = the key line (gong + plaque + pause), `beatAt` = drum hit on that word, `mood` = calm / festive / dark, `say` = respelling for the voice only.

## Costs / ખર્ચ
| Part | Cost |
|---|---|
| Script tooling, timing, music, mix | free, offline (Python + numpy + ffmpeg) |
| Gujarati voice | free via [edge-tts](https://github.com/rany2/edge-tts) (online; Microsoft's terms apply — see docs/04-audio.md) |
| 2D style videos (`gskit render`) | free (MIT code, OFL fonts, headless Chromium) |
| 3D video | free for individuals & teams ≤ 3 ([Remotion license](https://www.remotion.dev/license)) |

## Responsible use / જવાબદારીથી ઉપયોગ
Tell miracles as belief ("ભક્તો માને છે", "લોકકથા મુજબ"), never as promises of health, money or court results. Don't pose as a temple's, trust's or person's official account. `gskit check` flags common promise words, but you are the editor.

## Tests
`python -m unittest discover tests` (offline).

## Credits & license
MIT — see [LICENSE](LICENSE) and [NOTICE](NOTICE). The three 2D styles, the renderer approach and the TTS approach come from [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar) by Lemomo (LemoLab) (MIT code); Crayon World 3D is by 2nd1st. Lemo-Opuscar's style guides (CC BY-NC 4.0) are linked, not copied. Fonts: Noto Serif Gujarati, Kumar One, Baloo Bhai 2, Farsan, Rasa (SIL OFL 1.1).
