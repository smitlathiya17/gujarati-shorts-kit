// Shared by every style page: loads the episode the renderer mounted at /@ep/, groups lines into shots,
// picks a scene for each shot, and lays out Gujarati text.
//
// Page contract (same as Lemo-Opuscar's core/render): the page sets window.DUR, window.render(t) and finally window.READY = true.

// The shared scene vocabulary. Every ported style draws all of these; styles may add their own.
export const SCENES = ['title', 'village', 'field', 'temple', 'deity', 'people', 'king', 'journey', 'festival', 'night', 'battle', 'sage', 'theatre'];

export async function loadEpisode(have) {
  const get = async (p, d) => { try { const r = await fetch(p); return r.ok ? await r.json() : d; } catch { return d; } };
  const tl = await get('/@ep/timeline.json', null);
  if (!tl) throw new Error('no /@ep/timeline.json: run `python -m gskit audio` for this episode first');
  const cfg = await get('/@ep/render.json', {});
  const sceneMap = cfg.scenes || {};
  const lines = tl.lines.map(l => ({ ...l, beats: l.beats || [] }));
  const DUR = tl.dur;
  // a shot owns the lines that start inside it
  const SH = tl.shots.map((s, i) => {
    const t0 = s.t, t1 = s.t + s.d, ls = lines.filter(l => l.t >= t0 - 1e-3 && l.t < t1 - 1e-3);
    const p = ls[0] || { s: s.s, v: s.v };
    const scene = pickScene(p, s.s, sceneMap, have, i);
    return { i, s: s.s, v: s.v || '', scene, p, lines: ls, t0, t1, verse: ls.find(l => l.verse) };
  });
  const shotAt = t => SH.find(s => t >= s.t0 && t < s.t1) || SH[SH.length - 1];
  const beatsOf = s => s.lines.flatMap(l => l.beats.map(b => l.t + b * l.d));
  const subs = lines.map((l, i) => {
    const nx = lines[i + 1]; let t1 = l.t + Math.max(1.8, l.d + .6);
    t1 = nx ? Math.min(t1, nx.t - .25) : Math.min(t1, DUR - 1.6);
    return { t0: l.t, t1, text: l.text, id: l.id };
  });
  const n = tl.n || 1;
  const ep = {
    n, series: tl.series || cfg.series || '', title: tl.title || '', next: tl.next, plaque: tl.plaque || [], tag: tl.tag,
    signOff: cfg.sign_off || '', follow: cfg.follow || 'ફૉલો કરો', partWord: cfg.part_word || 'ભાગ',
  };
  // pages that register their scenes after loading call this to pick again
  const repick = have2 => SH.forEach((s, i) => { s.scene = pickScene(s.p, s.s, sceneMap, have2, i); });
  return { tl, ep, lines, SH, DUR, shotAt, beatsOf, subs, cfg, repick };
}

// line.scene > the shot key itself, if this style draws it > the series' "scenes" map (shot key -> shared scene) > a rotation of neutral scenes
const FALLBACK = ['village', 'people', 'field', 'temple', 'journey', 'night'];
export function pickScene(line, s, map, have, i) {
  if (s === 'title' || s === 'theatre') return s;
  for (const c of [line.scene, s, map[s]]) if (c && have(c)) return c;
  return FALLBACK[i % FALLBACK.length];
}

// ——— Gujarati text ———
// Break only between words (never inside an akshara), fit the box, return lines.
export function wrap(ctx, text, maxW) {
  const words = text.split(/\s+/).filter(Boolean), out = [];
  let cur = '';
  for (const w of words) {
    const tryL = cur ? cur + ' ' + w : w;
    if (ctx.measureText(tryL).width <= maxW || !cur) cur = tryL; else { out.push(cur); cur = w; }
  }
  if (cur) out.push(cur);
  return out;
}
// Balanced 2-line subtitle: pick the break that makes both lines closest in width.
export function balance(ctx, text, maxW) {
  const one = ctx.measureText(text).width;
  if (one <= maxW) return [text];
  const w = text.split(' '); let best = null;
  for (let k = 1; k < w.length; k++) {
    const a = w.slice(0, k).join(' '), b = w.slice(k).join(' ');
    const m = Math.max(ctx.measureText(a).width, ctx.measureText(b).width);
    if (!best || m < best[0]) best = [m, [a, b]];
  }
  return best && best[0] <= maxW ? best[1] : wrap(ctx, text, maxW);
}
// Largest font size (px) at which `lines` fit maxW, between lo and hi.
export function fitSize(ctx, font, lines, maxW, hi, lo = 24) {
  for (let px = hi; px > lo; px -= 2) { ctx.font = font.replace('{px}', px); if (lines.every(l => ctx.measureText(l).width <= maxW)) return px; }
  return lo;
}
export async function loadFonts(specs, sample = 'મેલડી મા ગુજરાત ભાગ ૧૨૩ ક્ષ જ્ઞ શ્ર') {
  await Promise.all(specs.map(f => document.fonts.load(f, sample)));
}
export const endLines = ep => ep.next
  ? [`${ep.partWord} ${ep.n + 1}`, ep.next, ep.follow]
  : [ep.series, ep.signOff || '🙏', ep.follow];
