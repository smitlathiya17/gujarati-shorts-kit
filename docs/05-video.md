# 5. Video (optional) / વિડિયો

Have `mix.wav` + `subs.srt`? You can already make a reel in any editor (CapCut, DaVinci Resolve, Kdenlive): drop the mix, cut images/clips at the shot times in `timeline.json`, import the SRT.

For a ready-made look from your script alone, use one of the three 2D styles: `python -m gskit render … --style shadow-puppet | crayon-world | engraving` (see [07-styles.md](07-styles.md)).

This repo also ships the **3D cartoon renderer** used for the 20 example reels: Remotion + three.js, 2D ink-outlined character cards in painted 3D sets, gliding cameras, depth of field, Gujarati title/plaque/subtitle cards. Everything is code; there are no video assets to buy.

## Run it
Needs Node 18+ and Chrome (or let Remotion download its own).
```sh
python -m gskit audio      examples/meldi-maa/series.json --ep 9
python -m gskit video-sync examples/meldi-maa/series.json --ep 9    # copies timeline + mix into video/
cd video && npm install
npm run studio                                   # preview in the browser, pick "Meldi9"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" sh scripts/render_eps.sh 9
# -> video/out/ep09/reel.mp4 (1080x1920, H.264/AAC) + poster.jpg
sh scripts/ep_sheet.sh 9 "30,200,600,1000,1500"   # contact sheet of frames, to check framing quickly
```

## How it is built
```
video/src/videos/meldi/
  story.ts     timeline → shots, camera keys K(u, pos, look, fov), DOF, easing — makeEpisode()
  kit.ts       stage helpers: person(), deity(), icon(), glow(), petals(), shrineAt() …
  chars*.ts    the cartoon characters (drawn on canvas, shown as cards in 3D)
  village.ts   the 3D sets (village, fields, temple, heaven, peak, plain …)
  toon.ts, paint.ts, ink.ts, shade.ts, grade.ts, lensblur.ts   the look: toon shading, painted textures, ink lines, colour grade, blur
  Meldi.tsx    the composition: 3D layers + Gujarati title/plaque/subtitle/end cards + audio
  eps/epNN.ts  one file per episode: a list of shots, one per shot in tl/epNN.json, in the same order
  tl/epNN.json timelines written by `gskit video-sync`
```
A shot is `{ light, name, sets, sunAz, sunEl, dof, cams: [K(0,…), K(1,…)], stage(st, f) }`: the camera glides from key 0 to key 1 over the shot, and `stage` places characters for frame `f`.

## Making your own series in 3D
The renderer is a **worked example**, not a general engine: its sets and characters were built for the Meldi Maa story. For a new topic:
1. Write the series and run `audio`. The number and order of shots comes from your `s`/`v` keys.
2. Copy an episode file (e.g. `eps/ep09.ts`) to `eps/epNN.ts`, set `import TL from "../tl/epNN.json"`, and write one shot per timeline shot.
3. Reuse sets in `village.ts` or add new ones; add characters in `chars*.ts`.
4. Register it in `eps/index.ts`. Composition id: `Meldi<N>`.
5. Check framing with `ep_sheet.sh` before a full render. A 9:16 frame is narrow: things more than ~0.2 × camera distance left/right of the look point are off screen.

An AI coding assistant is good at steps 2–3 if you give it `story.ts`, `kit.ts`, one example episode and your timeline.

## License note
Remotion is free for individuals and companies of up to 3 people; bigger teams need a Remotion company license — see remotion.dev/license. three.js is MIT. Fonts: Noto Serif Gujarati and Kumar One, both SIL OFL (licenses in `video/public/meldi/fonts/`).
