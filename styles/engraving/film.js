// Copperplate Engraving for Gujarati history and explainer shorts (gujarati-shorts-kit).
// Each shot is a plate: its subject is cut line by line with the burin (outline, then three hatching passes), then hand-coloured
// with a wash. Engine (engine/*) from Lemo-Opuscar's Copperplate Engraving style (MIT); subjects in subjects.js; text in Rasa.
import * as B from './engine/burin.js';
import { drawSheet, borderInk, writeScript, PAL } from './engine/plate.js';
import { Wash } from './engine/wash.js';
import { clamp, eio, seg } from '../lib.js';
import { loadEpisode, loadFonts, balance, endLines } from '../common.js';
import { SUBJECTS } from './subjects.js';

const W = 1080, H = 1920, PLATE = [40, 40, 1040, 1880], BORDER = [70, 70, 1010, 1850];
const BOX = { x: 40, y: 250, s: 1 };   // the subject's 1000 x 1000 box on the page
const FONT = 'Rasa';
const qs = new URLSearchParams(location.search);
let D, EP, ctx, frameInk;
const plates = new Map();   // shot index -> { ink, wash }

const tx = ([x, y]) => [BOX.x + x * BOX.s, BOX.y + y * BOX.s];
function buildPlate(s) {
  const make = SUBJECTS[s.scene] || SUBJECTS.village, parts = make(), ink = new B.Ink(), wash = new Wash({ scale: 1 });
  const cut = clamp((s.t1 - s.t0) * .45, 1.6, 3.2), t0 = s.t0 + .15;
  parts.forEach((p, i) => {
    const polys = (p.polys || []).map(r => r.map(tx)), lines = (p.lines || []).map(l => B.resample(l.map(tx), 3));
    if (polys.length) {
      const base = p.tone === 'light' ? .0 : p.tone === 'dark' ? .55 : .1, k = p.tone === 'light' ? .55 : p.tone === 'dark' ? 1.3 : 1;
      const tone = B.formTone(polys, { light: [-.6, -.7], base, k });
      ink.group('ol'); for (const q of polys) B.outline(ink, q, { w: 1.8, light: [-.6, -.7], seed: i + 1 });
      const sp = 4.2, a = p.angle ?? -.6;
      if (p.style === 'contour') { ink.group('h1'); B.contourHatch(ink, polys, { spacing: sp, tone, wMax: 1.5, thr: .12, seed: i + 3 }); }
      else { ink.group('h1'); B.hatch(ink, polys, { angle: a, spacing: sp, tone, thr: .14, wMax: 1.5, seed: i + 3 }); }
      ink.group('h2'); B.hatch(ink, polys, { angle: a + 1.05, spacing: sp * 1.1, tone, thr: .5, wMax: 1.2, seed: i + 5 });
      ink.group('h3'); B.hatch(ink, polys, { angle: a - .5, spacing: sp * 1.25, tone, thr: .78, wMax: .9, seed: i + 7 });
      if (p.wash) { const sh = B.fromSubs(polys.map(q => ({ pts: q, closed: true }))); wash.add({ path: sh.path, polys, color: p.wash, alpha: .6, t0: t0 + cut * .75 + i * .04, dur: 1.3, seed: i + 1 }); }
    }
    if (lines.length) { ink.group('ol'); for (const l of lines) B.stroke(ink, l, 1.5); }
  });
  ink.schedule('ol', t0, t0 + cut * .45, { conc: 10 });
  ink.schedule('h1', t0 + cut * .25, t0 + cut * .8, { conc: 60 });
  ink.schedule('h2', t0 + cut * .45, t0 + cut * .95, { conc: 60 });
  ink.schedule('h3', t0 + cut * .55, t0 + cut, { conc: 60 });
  ink.build();
  return { ink, wash };
}

// ——— text (Rasa, wiped in from the right like wet ink) ———
const font = (px, w = 600) => `${w} ${px}px "${FONT}"`;
function fit(str, maxW, hi, w = 600) { for (let px = hi; px > 24; px -= 2) { ctx.font = font(px, w); if (ctx.measureText(str).width <= maxW) return px; } return 24; }
const write = (str, x, y, px, o = {}) => writeScript(ctx, str, x, y, { size: px, font: FONT, weight: o.w ?? 600, color: o.col ?? PAL.ink, p: o.p ?? 1, alpha: o.a ?? 1 });
function rule(y, x0 = 200, x1 = 880, p = 1) { ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + (x1 - x0) * clamp(p), y); ctx.stroke(); ctx.restore(); }

function texts(t, s) {
  const u = k => clamp(k);
  if (s.scene === 'title') {
    const p = (a, d = .9) => u((t - s.t0 - a) / d);
    write(EP.series, W / 2, 1230, fit(EP.series, 880, 104, 700), { w: 700, p: p(.6) });
    rule(1275, 300, 780, p(1.2));
    write(`${EP.partWord} ${EP.n} · ${EP.title}`, W / 2, 1350, fit(`${EP.partWord} ${EP.n} · ${EP.title}`, 880, 62), { p: p(1.3) });
    if (EP.tag) write(`( ${EP.tag} )`, W / 2, 1420, 40, { w: 500, p: p(1.8), col: PAL.inkSoft });
  } else if (s.scene === 'theatre') {
    const [a, b, c] = endLines(EP), p = (k, d = .9) => u((t - s.t0 - k) / d);
    write(a, W / 2, 1210, fit(a, 880, 72), { p: p(.5) });
    write(b, W / 2, 1310, fit(b, 880, 92, 700), { w: 700, p: p(1.0), col: '#7a2a1a' });
    write(c, W / 2, 1395, 52, { p: p(1.6), col: PAL.inkSoft });
  } else {
    write(EP.series, W / 2, 150, fit(EP.series, 760, 42), { col: PAL.inkSoft });
    rule(172, 330, 750);
    write(`${EP.partWord} ${EP.n} · ${EP.title}`, W / 2, 1810, 30, { w: 500, col: PAL.inkSoft });
  }
  // verse: a cartouche over the plate
  if (s.verse && s.scene !== 'title' && s.scene !== 'theatre' && t > s.verse.t - .3) {
    const k = u((t - s.verse.t + .3) / .6), pl = EP.plaque.length ? EP.plaque : [EP.title];
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = PAL.paper; ctx.fillRect(120, 250, 840, 110 + pl.length * 95);
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.4; ctx.strokeRect(120, 250, 840, 110 + pl.length * 95); ctx.lineWidth = .8; ctx.strokeRect(131, 261, 818, 88 + pl.length * 95); ctx.restore();
    pl.forEach((l, i) => write(l, W / 2, 350 + i * 95, fit(l, 760, 84, 700), { w: 700, p: u(k * 1.3 - i * .3), col: '#7a2a1a' }));
  }
  // subtitles
  const sub = qs.get('nosub') === '1' ? null : D.subs.find(x => t >= x.t0 && t < x.t1);
  if (sub) {
    ctx.font = font(52); const ls = balance(ctx, sub.text, 900), y0 = 1560 - (ls.length - 1) * 34, p = u((t - sub.t0) / .35);
    rule(y0 - 70, 380, 700, 1);
    ls.forEach((l, i) => write(l, W / 2, y0 + i * 68, 52, { p }));
  }
}

export async function init() {
  D = await loadEpisode(k => !!SUBJECTS[k]); EP = D.ep;
  await loadFonts([font(60), font(60, 700), font(60, 500)]);
  ctx = document.getElementById('c').getContext('2d');
  frameInk = new B.Ink(); borderInk(frameInk, BORDER); frameInk.schedule('main', .1, 1.6, { conc: 1.2 }); frameInk.build();
  D.SH.forEach(s => plates.set(s.i, buildPlate(s)));
  return D.DUR;
}

export function frame(t) {
  const s = D.shotAt(t), pl = plates.get(s.i), u = eio(seg(t, s.t0, s.t1)), z = 1 + .045 * u;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
  drawSheet(ctx, { W, H, plate: PLATE });
  ctx.save(); ctx.beginPath(); ctx.rect(BORDER[0] + 12, BORDER[1] + 12, BORDER[2] - BORDER[0] - 24, BORDER[3] - BORDER[1] - 24); ctx.clip();
  ctx.translate(W / 2, 760); ctx.scale(z, z); ctx.translate(-W / 2, -760);
  pl.wash.draw(ctx, t); pl.ink.draw(ctx, t);
  ctx.restore();
  frameInk.draw(ctx, t);
  texts(t, s);
  const fade = Math.max(t < .25 ? 1 - t / .25 : 0, t > D.DUR - .7 ? (t - D.DUR + .7) / .7 : 0);
  if (fade > 0) { ctx.fillStyle = `rgba(20,14,8,${fade})`; ctx.fillRect(0, 0, W, H); }
}
