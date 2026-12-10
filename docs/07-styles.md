# 7. Styles / શૈલીઓ (2D film styles from Lemo-Opuscar)

Besides the 3D renderer in `video/`, the kit ships **three film styles ported from [Lemo-Opuscar](https://github.com/lemomo-ai/lemo-opuscar)** that turn any `series.json` into a finished reel. No per-episode code is needed.

| Style | Best for | Look | Fonts |
|---|---|---|---|
| `shadow-puppet` | devotional series, lok-katha, myths | carved leather puppets on a lamp-lit screen, rods, gold plaques, an end card on a little stage | Noto Serif Gujarati, Kumar One |
| `crayon-world` | kids' stories, simple history for children | a child's crayon drawing of a 3D village world, redrawn 12 times a second | Baloo Bhai 2 |
| `engraving` | history, heritage, explainers | each shot is a copperplate, cut line by line and then hand-coloured | Rasa |

Same script, three looks: the Dholavira template and Meldi Maa Part 9 render in all three.

## Run it
```sh
npm install                  # once: playwright-core + three
npm run setup-browser        # once: headless Chromium (or set CHROME=/path/to/chrome)
python -m gskit audio  my-series/series.json --ep 1
python -m gskit render my-series/series.json --ep 1 --style engraving --stills 2,9,20,40   # quick contact sheet
python -m gskit render my-series/series.json --ep 1 --style engraving                     # -> out/ep01/reel_engraving.mp4
```
Output: 1080×1920 H.264 at 24 fps with the episode's `mix.wav` as AAC. Measured on an Apple-silicon Mac: a 48 s reel took 35 s in `engraving` and 2.5 min in `crayon-world`, and a 53 s reel took 1.5 min in `shadow-puppet`. Set `"style": "engraving"` in `series.json` to make it the default.

## Scenes: what each shot shows
Every line has a shot key `s`. The style picks a scene for each shot:
1. `"scene"` on the line, if the style draws it;
2. else `s` itself, if the style draws a scene with that name;
3. else the series' `"scenes"` map (`{"shiva": "sage", "raja": "king", …}`);
4. else a neutral rotation (village, people, field, temple, journey, night).

**Shared vocabulary**: all three styles draw these:

| scene | shows |
|---|---|
| `village` | houses, trees, a well, villagers |
| `field` | crops, a farmer, a field shrine |
| `temple` | a shikhara temple, flag, lamps, devotees |
| `deity` | a goddess in glory with a halo and lotus (`v: "many"` in shadow-puppet: a row of devis) |
| `people` | an elder telling a story to children |
| `king` | a palace, a king on his throne, courtiers |
| `journey` | walkers on a road through the hills |
| `festival` | garba around the garbo, bunting |
| `night` | moon, stars, a row of diyas lighting up |
| `battle` | two sides with flags (mild, kid-safe in crayon-world) |
| `sage` | a sage meditating under a banyan |
| `title`, `theatre` | the title card and the end card (automatic) |

**Extras** that only some styles draw:
- `shadow-puppet`: `shrine`, `devotee`, `meldi`, `vahans`, `grandma`, `shadow`, `tapas`, `heaven`, `pray`, `carcass`, `birth`, `slay`, `flowers`, `items`, `crown`, `sorcery`, `diyas`, `garba`, `map`, `pilgrims`, `seva`, `aarti` (from the Meldi Maa series).
- `engraving`: `fort`, `stepwell`, `ship`, `scroll` (for history).

```json
{"s": "city", "scene": "village", "text": "પથ્થરનાં મકાનો, પહોળા રસ્તા, અને ઊંચો કિલ્લો.", "beatAt": ["કિલ્લો"]}
```
Beats (`beatAt`) make things react: in shadow-puppet the lamps flare and figures move on the beat, and in crayon-world the king raises his hand. The `verse` line puts the `plaque` on screen in every style.

## How a style page works
`styles/<name>/index.html` is a normal web page following the Lemo-Opuscar page contract. It sets `window.DUR`, `window.render(t)` and `window.READY`, and it draws any time `t` on request, so frames can render in parallel. `render/render.mjs` serves the repo, mounts the episode folder at `/@ep/`, screenshots frames in 3 browser workers, encodes them with ffmpeg and muxes in the mix. `styles/common.js` loads `timeline.json`, picks scenes and lays out Gujarati text: it breaks lines only between words, balances two-line subtitles and fits text to its box.

Gujarati needs whole-word text handling: two of the original engines drew text one code point at a time, which breaks vowel signs and conjuncts (ક્ષ, શ્ર). The ported versions draw whole words or whole lines.

## Using any other Lemo-Opuscar style
The other styles (watercolor, woodcut, paper-popup, map-explainer, chalkboard … see the [catalogue](style-catalogue.md)) are bespoke films with an AI director, not script-driven templates. Use them through Lemo-Opuscar (its Claude Code plugin or repo) and give them your Gujarati audio:
```sh
python -m gskit audio       my-series/series.json --ep 1
python -m gskit export-lemo my-series/series.json --ep 1 --to ~/films/dholavira-woodcut
# -> lines.json, voices/L01.wav… + voices/dur.json, timeline.json, subs.srt, mix.wav, score.wav
```
Then tell the Lemo-Opuscar skill something like: *"Make a woodcut film from ~/films/dholavira-woodcut. The narration is already recorded in voices/ (Gujarati), timed in timeline.json; use mix.wav as the soundtrack and Noto Serif Gujarati for any text."*

## Licences
- Style code ported from Lemo-Opuscar is **MIT** (© SecondFirst Pty Ltd t/a LemoLab, created by Lemomo). Crayon World 3D was created by **2nd1st** (LEOYUN) and contributed to Lemo-Opuscar. Each ported file says where it came from.
- Lemo-Opuscar's style **guides** (`STYLE.md`, `DEMO.md`) are **CC BY-NC 4.0** and are *not* copied here; the catalogue links to them.
- Fonts in `styles/fonts/` are SIL OFL 1.1 (licence texts alongside).
