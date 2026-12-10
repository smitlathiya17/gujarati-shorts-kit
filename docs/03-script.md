# 3. Script / સ્ક્રિપ્ટ

Everything a writer decides lives in one `series.json`. `gskit` only formats it.

```json
{
 "series": "મેલડી મા ની કથા",          // shown on the title card
 "total": 20,                          // for "ભાગ 9/20" in captions
 "voice": "gu-IN-NiranjanNeural",      // or gu-IN-DhwaniNeural
 "rate": "+8%", "pitch": "+0Hz",       // edge-tts prosody
 "raag": "yaman",                      // music: yaman | bhupali | bhairavi
 "hashtags": "#…", "hook_emoji": "🙏",
 "share_line": "…, એને મોકલો ❤️",
 "sign_off": "જય મા મેલડી.",
 "next_line": "ભાગ {next_num} માં, {next}. {sign_off}",   // spoken end card
 "finale_line": "જય મા મેલડી. જય અમરત બાપા.",            // last part's end card
 "episodes": [ { … } ]
}
```

## An episode
```json
{
 "n": 9, "title": "નનામી દેવી", "next": "કામરૂની પરીક્ષા",
 "plaque": ["મહાદેવે આપ્યું", "નામ, મેલડી"],   // big text shown on the 'verse' line
 "tag": "લોકકથા મુજબ", "legend": true,        // tag goes under the title; legend=true makes `check` look for belief words
 "hook": "…", "body": "…", "q": "…",           // caption parts
 "lines": [
  {"s": "nanami", "v": "hook", "text": "એક દેવી… જેનું કોઈ નામ જ નહોતું!"},
  {"s": "title",  "text": "સૌરાષ્ટ્રની એક લોકકથા મુજબ, …"},
  {"s": "stand",  "text": "…", "beatAt": ["નામ"]},
  {"s": "shiva",  "text": "…", "verse": true, "beatAt": ["મેલડી"]},
  {"s": "lesson", "text": "…", "mood": "festive"}
 ]
}
```

| Line field | Meaning |
|---|---|
| `s` | shot key. Consecutive lines with the same `s` (and `v`) share one shot. For the 3D renderer this picks the scene. |
| `v` | variant of a shot (`hook`, `win`…): forces a new shot even with the same `s` |
| `text` | what is shown as subtitle *and* spoken |
| `say` | optional: spoken text if it must differ from the subtitle (e.g. spell out a number: `"say": "બે હજાર એકવીસ"`) |
| `verse` | the key line: drum roll + gong, plaque on screen, 2 s pause after |
| `beatAt` | words that land a drum hit (and a camera/visual kick in the 3D renderer) |
| `mood` | `calm` (default), `festive` (dholak theka), `dark` (heartbeat + raag Bhairavi) |
| `voice`/`rate`/`pitch` | per-line override (e.g. a second character in Dhwani's voice) |

Line 2 should be `s: "title"`: the title card is held ≥ 5.45 s. The end card line (`s: "theatre"`) is added for you.

## Writing rules that work
- **8 lines, 50–60 s.** ~90–110 Gujarati words in total at `+8%`.
- **Hook ≤ 14 words**, said in ≤ 3.5 s. A question or a surprise. No greetings.
- **One sentence per line, ≤ 20 words**, so subtitles fit two rows.
- **Numbers as words** in `say` (or in text): "ભાગ દસ", "બે હજાર એકવીસ". `gskit.gujarati.num_word(n)` helps.
- **Spoken Gujarati, not textbook.** "એટલે જ ભક્તો કહે છે…" over "આથી કરીને…".
- `…` and commas give the voice a short pause; use them for drama.
- End on meaning (`lesson`), then the teaser for the next part.

## Commands
```sh
python -m gskit check  my-series/series.json        # lint: missing fields, long lines, promise words, beatAt typos
python -m gskit script my-series/series.json        # out/epNN/episode.json, lines.json, caption.txt
```
