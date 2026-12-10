// Shadow Puppetry for Gujarati stories (gujarati-shorts-kit).
// Engine (carve.js, gl.js, puppets.js, props*.js) from Lemo-Opuscar's Shadow Puppetry style (MIT, Lemomo / LemoLab),
// adapted for 1080x1920 Gujarati shorts. One page renders any episode the renderer mounts at /@ep/.
// Scenes: the shared vocabulary in ../common.js plus extras (see README.md).
import { makeGL } from './gl.js';
import { canvas, DYE, drawPiece } from './carve.js';
import { clamp, lerp, seg, ss, eio, eo, ei, vnoise } from '../lib.js';
import { fig, CAST, drawFigure, drawRods, mul, Tr, Ro, Sc, ap, COL } from './puppets.js';
import { buildProps, plaque, put, drawPlacard, drawStage, drawAudience } from './props.js';
import { buildP3 } from './props3.js';
import { buildEp2 } from './props2.js';
import { buildM } from './mprops.js';
import { buildM2 } from './mprops2.js';
import { loadEpisode, loadFonts, endLines } from '../common.js';

const qs = new URLSearchParams(location.search);
const W = 1080, H = 1920;
const [trc, tr] = canvas(W, H), [frc, fr] = canvas(W, H);
const GL = makeGL(document.getElementById('gl'));
await loadFonts(['600 60px "Noto Serif Gujarati"', '400 60px "Kumar One"']);
const SC = {};
const have = k => !!SC[k];
// ================= Cast =================
CAST.meldi = { skin: '#efcf98', face: 'open', tint: '#e8b070', crown: 'kirit', crownCol: COL.yellow, crownCol2: COL.red, dhoti: '#a81c1c', border: COL.yellow, sash: COL.yellow, mala: COL.yellow, garland: COL.saffron, belt: COL.gold, tilak: COL.red, long: true };
CAST.farmer = { skin: '#c99a62', face: 'open', crown: 'turban', crownCol: COL.red, dhoti: COL.cream, border: COL.red, sash: COL.saffron, mala: COL.yellow, belt: COL.red, long: true, tilak: COL.red };
CAST.dadi = { skin: '#d9b27c', face: 'open', hairCol: COL.grey, dhoti: COL.maroon, border: COL.yellow, sash: COL.maroon, mala: COL.yellow, belt: COL.maroon, long: true, tilak: COL.red };
CAST.kid1 = { skin: '#efcf98', face: 'open', dhoti: COL.green, border: COL.yellow, sash: COL.yellow, mala: COL.yellow, belt: COL.red, short: true };
CAST.kid2 = { skin: '#e2bd80', face: 'open', dhoti: COL.saffron, border: COL.red, sash: COL.red, mala: COL.yellow, belt: COL.green, long: true };
CAST.girl = { skin: '#efcf98', face: 'open', tint: '#e8b070', dhoti: '#a81c1c', border: COL.yellow, sash: COL.yellow, mala: COL.yellow, belt: COL.gold, tilak: COL.red, long: true };
CAST.amba = { ...CAST.meldi, crown: 'mukut', dhoti: COL.saffron, border: COL.red, garland: COL.red, tint: '#f0c080' };
CAST.chamunda = { ...CAST.meldi, skin: '#8a4a2a', tint: '#7a3a20', crown: 'king', crownCol2: COL.maroon, dhoti: '#3a2a20', border: COL.red, garland: COL.red, sash: COL.red };
CAST.durga = { ...CAST.meldi, dhoti: COL.indigo, border: COL.yellow, garland: COL.red };
CAST.deva = { ...CAST.prince, armour: COL.gold, crownCol2: COL.green };
CAST.deva2 = { ...CAST.prince, armour: COL.green, crownCol2: COL.red };
CAST.ascetic = { skin: '#b9ab94', face: 'open', crown: 'jata', hairCol: '#3a2a20', dhoti: COL.saffron, border: COL.maroon, sash: COL.cream, mala: '#6b3a1c', belt: COL.maroon, long: true, tilak: COL.cream };
CAST.bapa = { skin: '#d9b27c', face: 'open', crown: 'turban', crownCol: COL.saffron, beard: COL.beard, hairCol: COL.beard, dhoti: COL.cream, border: COL.saffron, sash: COL.saffron, mala: COL.red, belt: COL.saffron, long: true, tilak: COL.red };
CAST.pil1 = { ...CAST.farmer, crownCol: COL.green, dhoti: COL.saffron };
CAST.pil2 = { ...CAST.dadi, dhoti: COL.green, sash: COL.green, hairCol: DYE.ink, skin: '#e2bd80' };
['meldi', 'farmer', 'dadi', 'kid1', 'kid2', 'girl', 'amba', 'chamunda', 'durga', 'deva', 'deva2', 'ascetic', 'bapa', 'pil1', 'pil2'].forEach(fig);
const PR = buildProps(), P3 = buildP3(), P2 = buildEp2(), MP = buildM(), M2 = buildM2();
// ================= Timeline (from gskit: timeline.json) =================
const D = await loadEpisode(have);
const EP = D.ep, L = D.lines, DUR = D.DUR, CLAP2 = L[L.length - 1].t + L[L.length - 1].d + .4;
const SH = D.SH.map(s => ({ ...s, key: s.s, s: s.scene }));   // engine scenes are looked up by s
const shotAt = t => SH.find(s => t >= s.t0 && t < s.t1) || SH[SH.length - 1];
const beatsOf = D.beatsOf;
const fitPx = (txt, max, hi) => { const g = document.createElement('canvas').getContext('2d'); for (let px = hi; px > 30; px -= 2) { g.font = `400 ${px}px "Kumar One"`; if (g.measureText(txt).width <= max) return px; } return 30; };
const PL = {
  title: EP.tag ? plaque(900, 480, [{ text: EP.series, font: `400 ${fitPx(EP.series, 820, 104)}px "Kumar One"`, y: -86 }, { text: `${EP.partWord} ${EP.n} · ${EP.title}`, font: '600 54px "Noto Serif Gujarati"', y: 74 }, { text: `( ${EP.tag} )`, font: '600 40px "Noto Serif Gujarati"', y: 160 }], 1)
               : plaque(900, 420, [{ text: EP.series, font: `400 ${fitPx(EP.series, 820, 104)}px "Kumar One"`, y: -56 }, { text: `${EP.partWord} ${EP.n} · ${EP.title}`, font: `600 ${EP.title.length > 18 ? 46 : 54}px "Noto Serif Gujarati"`, y: 104 }], 1),
  verse: plaque(920, 400, EP.plaque[1] ? [{ text: EP.plaque[0], font: `400 ${fitPx(EP.plaque[0], 840, 80)}px "Kumar One"`, y: -64 }, { text: EP.plaque[1], font: `400 ${fitPx(EP.plaque[1], 840, 80)}px "Kumar One"`, y: 70 }] : [{ text: EP.plaque[0] || EP.title, font: `400 ${fitPx(EP.plaque[0] || EP.title, 840, 110)}px "Kumar One"`, y: 0 }], 3),
  end: (([a, b, c]) => plaque(900, 460, [{ text: a, font: `400 ${fitPx(a, 820, 96)}px "Kumar One"`, y: -120 }, { text: b, font: `400 ${fitPx(b, 820, 72)}px "Kumar One"`, y: 6 }, { text: c, font: '600 56px "Noto Serif Gujarati"', y: 124 }], 2))(endLines(EP))
};
// ================= Helpers =================
const E = (t, a, b) => ss(seg(t, a, b));
const camM = ([cx, cy, z]) => [z, 0, 0, z, W / 2 - cx * z, H / 2 - cy * z];
const nz = (t, k, a) => (vnoise(t * k + a) - .5) * 2;
const flick = (t, k) => 1 + .06 * nz(t, 7, k * 13) + .03 * Math.sin(t * 23 + k);
const flare = (t, a, d = .35) => t < a ? 0 : (t - a < d ? lerp(0, 1, eo((t - a) / d)) + .5 * Math.sin((t - a) / d * Math.PI) : 1);
const trem = (t, k = 1, s = 1) => ({ dx: nz(t, 2.1, s) * 3 * k, dy: nz(t, 2.7, s + 9) * 2.4 * k, dr: nz(t, 1.7, s + 4) * .018 * k });
function press(t, tin, tout, k) { const u = eo(seg(t, tin, tin + .55)), v = tout ? seg(t, tout, tout + .9) : 0; return { s: (1 + (1 - u) * 1.6) * (1 + ei(v) * .9), blur: ((1 - u) * 34 + v * 30) * k, a: (.35 + .65 * u) * (1 - ei(v)), on: t >= tin && (!tout || t < tout + .9) }; }
function rodsFor(r, k, spread = 1) { if (r && r.rods && r.rods.length) drawRods(tr, r.rods, r.rods.map((q, j) => [q[0] + (60 - j * 50) * k * spread, q[1] + 900 * k]), 2.4 * k, .62); }
function drawPlaque(pc, C, t, tin, tout, x, y, k, sc = 1) {
  if (t < tin || (tout && t > tout + .9)) return;
  const p = press(t, tin, tout, k), s = sc * p.s;
  tr.save(); tr.globalCompositeOperation = 'multiply'; tr.globalAlpha = p.a; if (p.blur > .3) tr.filter = `blur(${p.blur}px)`;
  tr.setTransform(C[0] * s, 0, 0, C[3] * s, C[0] * x + C[4], C[3] * y + C[5]); tr.drawImage(pc.c, pc.x0, pc.y0, pc.w, pc.h); tr.restore();
  if (p.blur < 1) { const r = [[-300 * sc, 190 * sc], [300 * sc, 190 * sc]].map(([a, b]) => [C[0] * (x + a) + C[4], C[3] * (y + b) + C[5]]); drawRods(tr, r, r.map(q => [q[0] - 60 * k, q[1] + 1400]), 2.4 * k, .6); }
}
const putP = (pc, C, x, y, s = 1, rot = 0, o = {}) => put(tr, C, mul(Tr(x, y), mul(Ro(rot), Sc(s))), pc, o);
const putM = (Mx, pc, o = {}) => { tr.save(); tr.globalCompositeOperation = 'multiply'; if (o.alpha != null) tr.globalAlpha = o.alpha; if (o.blur) tr.filter = `blur(${o.blur}px)`; tr.setTransform(...Mx); drawPiece(tr, pc); tr.restore(); };
const verseIn = s => s.verse ? s.verse.t - .25 : 1e9;
const VY = 560;
const diya = (C, x, y, s, t, fl = 1, sw = 0) => { putP(P3.bowl, C, x, y, s); if (fl > .02) putP(P3.flame, C, x, y - 10 * s / 1.5, s * fl, sw + nz(t, 1.3, x * .001) * .05); };

// ================= World anchors =================
const X = { shrine: 40000, title: 60000, dev: 80000, meldi: 100000, vahan: 120000, grandma: 140000, field: 160000, shadow: 180000 };
const CHX = 420, CC = [CHX + 200, 1250], R_END = [CC[0] - 600, 360, CC[0] + 600, 1840];
const REL = [[330, -720], [-330, 760], [340, 640], [-340, -560], [320, 120], [-320, 300], [180, -140], [-110, -330]];
const rel = (cam, t, n, I = () => 1) => REL.slice(0, n).map(([dx, dy], k) => [cam[0] + dx / cam[2], cam[1] + dy / cam[2], I(k) * flick(t, k), .95]);

// ================= Meldi Maa on her goat =================
// x,y = goat origin (middle of its back). o.weapons = array of reveal times (trishul, sword, chakra, gada); o.alpha
const ARMS = [
  { B: [-120, -150], F: [96, -168], wB: 'trishul', wF: 'sword' },
  { B: [-160, -30], F: [150, -56], wB: 'chakra', wF: 'gada' },
  { B: [-140, 86], F: [140, 50], wB: 'shield', wF: 'bell' }
];
const WKEY = ['trishul', 'sword', 'chakra', 'gada'];
function drawMeldi(t, C, k, x, y, sc = 1, o = {}) {
  const m = trem(t, .5, 4), g = trem(t, .4, 12), bob = Math.sin(t * 1.4) * 3 * sc, fl = o.flip || 1, goat = o.goat !== false, F = fig(o.fig || 'meldi');
  if (goat) put(tr, C, mul(Tr(x + g.dx, y + g.dy + bob * .3), mul(Ro(g.dr * .4), Sc(fl * sc, sc))), MP.goat, { alpha: o.alpha });
  const base = goat ? { x: x - 18 * sc * fl + m.dx, y: y - 36 * sc + m.dy + bob, scale: 1.05 * sc, seated: true, head: -.03, rot: m.dr, bendB: 1, bendF: -1, flip: fl }
                    : { x: x + m.dx, y: y + m.dy, scale: sc, head: -.03, rot: m.dr * .5, bendB: 1, bendF: -1, flip: fl };
  const wt = o.weapons || [-1, -1, -1, -1];
  const wOf = name => { const i = WKEY.indexOf(name); return i < 0 ? (wt[3] ?? -1) : wt[i]; };
  const weapon = (Mh, name, flipSide) => { const tin = wOf(name); if (t < tin - .3) return; const p = press(t, tin - .3, null, k);
    putM(mul(Mh, mul(Tr(1.5, 13), mul(Ro(Math.PI + flipSide * .25), Sc(p.s)))), MP[name], { alpha: (o.alpha ?? 1) * p.a, blur: p.blur > .5 ? p.blur : 0 }); };
  ARMS.forEach((a, i) => {
    const sw = Math.sin(t * 1.3 + i * 1.7) * 6;
    if (o.arms === false) return;
    const r = drawFigure(tr, C, F, { ...base, handB: [a.B[0], a.B[1] + sw], handF: [a.F[0], a.F[1] - sw], bendB: a.B[0] < 0 ? 1 : -1, bendF: -1, fGrip: true }, { armsOnly: true, alpha: o.alpha });
    weapon(r.MhB, a.wB, -1); weapon(r.MhF, a.wF, 1);
  });
  const r = drawFigure(tr, C, F, { ...base, handB: [40, 96], handF: o.handF || [86, -34], bendB: -1, bendF: -1 }, { alpha: o.alpha });
  putM(r.Mhead, MP.odhni, { alpha: o.alpha });
  putM(mul(r.MhB, Tr(1.5, 13)), MP.lotus, { alpha: o.alpha });
  if (o.rods !== false) rodsFor(r, k, .5);
  return r;
}

// ================= Scenes =================
// Hook: the village at night, lamps lighting house by house, push into the shrine
const HUTS = [[-430, 1520, 0, .95], [430, 1540, 1, 1], [-260, 1180, 2, .7], [300, 1170, 0, .7]];
SC.shrine = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X.shrine, lerp(1150, 1240, u), lerp(.82, 1.25, u)]; },
  lamps(t, s, cam) { const out = [[X.shrine, 1380, 1.4 * flick(t, 1), 1.6]]; HUTS.forEach(([dx, y], i) => out.push([X.shrine + dx, y - 80, .7 * flare(t, s.t0 + 1.2 + i * .9, .4) * flick(t, i + 3), 1.1])); return out; },
  draw(t, C, k, s) {
    HUTS.forEach(([dx, y, h, sc], i) => { putP(MP.huts[h], C, X.shrine + dx, y, sc); if (t > s.t0 + 1.2 + i * .9) diya(C, X.shrine + dx - 60 * sc, y - 4, .28 * sc / .7, t); });
    put(tr, C, mul(Tr(X.shrine, 1640), Sc(1.2, 1)), PR.ground);
    putP(MP.shrine, C, X.shrine, 1600, 1.0);
    putP(MP.murti, C, X.shrine, 1500, 1.0);
    diya(C, X.shrine, 1540, .45, t);
  }
};
SC.title = {
  cam(t, s) { return [X.title, 980, 1.0]; },
  lamps(t, s, cam) { return [[X.title, 1150 - 190, 1.6 * flick(t, 3), 2.2], [X.title, 520, .35, .6]]; },
  draw(t, C, k, s) { put(tr, C, Tr(X.title, 1170), P2.stand); diya(C, X.title, 1150, 1.5, t); drawPlaque(PL.title, C, t, s.t0 + .15, s.t1 - .95, X.title, VY, k, .95); }
};
// Devotee with folded hands before the shrine; the shrine lamp flares when the prayer is "heard"
SC.devotee = {
  cam(t, s) { return [X.dev, 1180, lerp(1.0, 1.08, eio(seg(t, s.t0, s.t1)))]; },
  lamps(t, s, cam) { const l = s.lines[0], f = flare(t, l.t + l.d * .7, .5); return [[X.dev + 170, 1320, (1.0 + .8 * f) * flick(t, 1), 1.6], ...rel(cam, t, 2, () => .6)]; },
  draw(t, C, k, s) {
    putP(MP.shrine, C, X.dev + 190, 1620, .8); putP(MP.murti, C, X.dev + 190, 1540, .8); diya(C, X.dev + 190, 1570, .36, t);
    const v = s.p.v, m = trem(t, .5, 6);
    const r = v === 'bapa' ? drawFigure(tr, C, fig('bapa'), { x: X.dev - 170 + m.dx, y: 1500 + m.dy, scale: 1.15, seated: true, head: .15, rot: .08, handB: [70, -16], handF: [66, -12], bendB: -1, bendF: -1 })
      : drawFigure(tr, C, fig(v === 'offer' ? 'pil2' : 'farmer'), { x: X.dev - 170 + m.dx, y: 1440 + m.dy, scale: 1.15, head: .12, rot: .06, handB: v === 'offer' ? [90, 20] : [70, -16], handF: v === 'offer' ? [96, 10] : [66, -12], bendB: -1, bendF: -1 });
    if (v === 'offer') { putM(r.Mhead, MP.odhni); putM(mul(r.MhF, mul(Tr(1.5, 13), Ro(-1.4))), MP.kumkum); }
    rodsFor(r, k, .5);
    put(tr, C, Tr(X.dev, 1650), PR.ground);
  }
};
// Reveal: close on the eight arms (weapons press in on the beats), pull back to reveal the goat
SC.meldi = {
  cam(t, s) { if (s.p.v) { const u = eio(seg(t, s.t0, s.t1)); return [X.meldi, lerp(1120, 1080, u), lerp(.95, 1.04, u)]; } const b = beatsOf(s), gb = b[4] ?? s.t0 + 4, u = eio(seg(t, gb - .6, gb + .9)); return [X.meldi, lerp(1020, 1150, u), lerp(1.5, 1.0, u) + nz(t, .9, 3) * .01]; },
  lamps(t, s, cam) { if (s.p.v) return [[X.meldi, 980, 1.5 * flick(t, 1), 2.0], [X.meldi, 1450, .5, 1.4], ...rel(cam, t, 3, () => .5)]; const b = beatsOf(s); const hit = b.reduce((a, h) => a + Math.max(0, 1 - Math.abs(t - h - .15) / .35), 0); return [[X.meldi, 980, (1.3 + .5 * hit) * flick(t, 1), 2.0], [X.meldi, 1450, .6 * flare(t, (b[4] ?? 1e9) - .2, .5), 1.4], ...rel(cam, t, 3, () => .5)]; },
  draw(t, C, k, s) {
    const b = beatsOf(s), on = s.p.v ? 1 : E(t, s.t0, s.t0 + 1.0);
    if (s.p.v === 'cloth') { putP(M2.pachedi, C, X.meldi, 1150, 1.0); drawMeldi(t, C, k, X.meldi, 1300, .95, { weapons: [0, 0, 0, 0] }); return; }
    if (s.p.v) { putP(P3.halo, C, X.meldi, 1000, .8, t * .1); putP(P3.mandala, C, X.meldi, 1000, .86, -t * .07); const r = drawMeldi(t, C, k, X.meldi, 1300, 1.0, { weapons: [0, 0, 0, 0] }); if (s.p.v === 'crowned') putM(mul(r.Mhead, mul(Tr(6, -120), Sc(.36))), M2.crown); return; }
    putP(P3.halo, C, X.meldi, 1000, .8, t * .1, { alpha: on }); putP(P3.mandala, C, X.meldi, 1000, .86, -t * .07, { alpha: on });
    drawMeldi(t, C, k, X.meldi, 1300, 1.0, { weapons: b.slice(0, 4) });
  }
};
// Three vahans: crocodile (Khodiyar), rooster (Bahuchar), goat (Meldi)
SC.vahans = {
  cam(t, s) { return [X.vahan, 1060, lerp(.92, .97, eio(seg(t, s.t0, s.t1)))]; },
  lamps(t, s, cam) { const b = beatsOf(s); return [[X.vahan, 700, .5 + .7 * flare(t, b[0] ?? 0, .3), 1.3], [X.vahan - 240, 1150, .5 + .7 * flare(t, b[1] ?? 1e9, .3), 1.2], [X.vahan + 220, 1150, .5 + .9 * flare(t, b[2] ?? 1e9, .3), 1.3]]; },
  draw(t, C, k, s) {
    const b = beatsOf(s), sw = Math.sin(t * 1.2);
    const items = [[MP.croc, X.vahan, 760, 1.2, sw * .01], [MP.rooster, X.vahan - 250, 1380, .95, sw * .02], [MP.goat, X.vahan + 210, 1130, .72, sw * .01]];
    items.forEach(([pc, x, y, sc, rot], i) => { const tin = (b[i] ?? s.t0) - .3; if (t < tin) return; const p = press(t, tin, null, k); putP(pc, C, x, y, sc * p.s, rot, { alpha: p.a, blur: p.blur }); });
  }
};
// Grandmother tells the story to two children by a diya
SC.grandma = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X.grandma, lerp(1250, 1220, u), lerp(1.05, 1.15, u)]; },
  lamps(t, s, cam) { return [[X.grandma + 20, 1330, 1.4 * flick(t, 2), 1.8], ...rel(cam, t, 2, () => .5)]; },
  draw(t, C, k, s) {
    const g = Math.sin(t * 1.6) * .5 + .5, m = trem(t, .6, 2);
    const r1 = drawFigure(tr, C, fig('dadi'), { x: X.grandma - 230 + m.dx, y: 1440 + m.dy, scale: 1.1, seated: true, rot: .04, head: .1, handB: [60, 60], handF: [80 + 20 * g, -20 - 30 * g], bendB: -1, bendF: 1 });
    putM(r1.Mhead, MP.odhni);
    const k1 = trem(t, .8, 5), k2 = trem(t, .8, 9);
    const r2 = drawFigure(tr, C, fig('kid1'), { x: X.grandma + 190 + k1.dx, y: 1500 + k1.dy, scale: .7, flip: -1, seated: true, head: -.12, handB: [50, 40], handF: [60, 30], bendB: -1, bendF: -1 });
    const r3 = drawFigure(tr, C, fig('kid2'), { x: X.grandma + 320 + k2.dx, y: 1500 + k2.dy, scale: .66, flip: -1, seated: true, head: -.18, handB: [40, 50], handF: [56, 20], bendB: -1, bendF: -1 });
    putM(r3.Mhead, MP.odhni);
    diya(C, X.grandma + 20, 1560, .5, t);
    rodsFor(r1, k, .5); rodsFor(r2, k * .7, -.4); rodsFor(r3, k * .7, -.4);
    put(tr, C, Tr(X.grandma, 1660), PR.ground);
  }
};
// Farmer walking through the crops, small shrine at the field's edge
SC.field = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X.field + lerp(-80, 80, u), 1180, 1.0]; },
  lamps(t, s, cam) { return [[X.field, 800, 1.2 * flick(t, 1), 1.4], [X.field + 330, 1400, .6 * flick(t, 4), 1], ...rel(cam, t, 2)]; },
  draw(t, C, k, s) {
    put(tr, C, Tr(X.field, 1690), PR.ground); putP(P3.crops, C, X.field, 1680);
    putP(MP.shrine, C, X.field + 360, 1660, .55); putP(MP.murti, C, X.field + 360, 1605, .55); diya(C, X.field + 360, 1625, .25, t);
    const x = X.field - 320 + ((t * 40) % 560), ph = t * 6, m = trem(t, .7, 3);
    const r = drawFigure(tr, C, fig('farmer'), { x: x + m.dx, y: 1440 - Math.abs(Math.sin(ph)) * 4, scale: 1.05, rot: .05, head: .05, handB: [80, 40], handF: [90, 30], bendB: -1, bendF: -1 }); rodsFor(r, k, .5);
  }
};
// A demon's shadow rises over the village; the lamps gutter
SC.shadow = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X.shadow, lerp(1150, 1080, u), lerp(.86, .8, u) + nz(t, 3, 2) * .006 * u]; },
  lamps(t, s, cam) { const u = s.p.v === 'stand' ? .7 : seg(t, s.t0 + .5, s.t1 - .5), g = (1 - .7 * u) * (.75 + .25 * Math.abs(nz(t, 6, 2))); return [[X.shadow - 300, 1440, .8 * g, 1.2], [X.shadow + 300, 1440, .8 * g, 1.2], [X.shadow, 1480, .9 * g, 1.2], [X.shadow, 600, .5, 2.2]]; },
  draw(t, C, k, s) {
    const u = s.p.v === 'stand' ? .8 + .2 * eio(seg(t, s.t0, s.t1)) : eio(seg(t, s.t0 + .2, s.t1 - .8));
    putP(MP.demon, C, X.shadow + nz(t, .5, 1) * 20, lerp(2500, 1560, u), 1.0, nz(t, .4, 3) * .03, { blur: lerp(24, 3, u) * k, alpha: .25 + .75 * u });
    [[-330, 1560, 0, .9], [330, 1580, 1, .95], [0, 1600, 2, .8]].forEach(([dx, y, h, sc]) => { putP(MP.huts[h], C, X.shadow + dx, y, sc); diya(C, X.shadow + dx - 50, y - 6, .3, t, 1 - .6 * u, Math.sin(t * 6) * .2 * u); });
    put(tr, C, mul(Tr(X.shadow, 1640), Sc(1.2, 1)), PR.ground);
  }
};
SC.theatre = {
  cam(t, s) { const v = eio(seg(t, s.t0, s.t0 + 2.8)); return [CC[0], lerp(1200, 1250, v), lerp(1.3, .7, v)]; },
  lamps(t, s, cam) { const I = k => (k < 6 ? 1 : flare(t, s.t0 + .5 + k * .3, .4)) * (t > DUR - .8 ? Math.max(0, 1 - (t - DUR + .8) / .8) : 1); return rel(cam, t, 7, I); },
  draw(t, C, k, s) { putP(P3.mandala, C, CC[0], 1220, .7, -t * .05, { alpha: .8 }); drawMeldi(t, C, k, CC[0], 1480, .95, { weapons: [0, 0, 0, 0] }); put(tr, C, Tr(CC[0], 1760), PR.ground); }
};
// ================= Scenes for Parts 2–8 =================
const X2 = { tapas: 200000, heaven: 220000, pray: 240000, battle: 260000, carcass: 280000, birth: 300000, slay: 320000, flowers: 340000, items: 360000, crown: 380000, sorcery: 400000, diyas: 420000, garba: 440000, map: 460000, temple: 480000, pilgrims: 500000, seva: 520000, aarti: 540000 };
const camPush = (x, y, z0, z1) => (t, s) => [x, y, lerp(z0, z1, eio(seg(t, s.t0, s.t1)))];
const b0 = (s, i = 0) => beatsOf(s)[i] ?? 1e9;
const lineT = s => s.lines[0].t;
const girl = (t, C, k, x, y, sc = .78, o = {}) => { const m = trem(t, .5, 21), r = drawFigure(tr, C, fig('girl'), { x: x + m.dx, y: y + m.dy, scale: sc, head: o.head ?? -.05, rot: o.rot || 0, handB: o.handB || [30, 110], handF: o.handF || [70, -20], bendB: -1, bendF: -1, flip: o.flip || 1 }, { alpha: o.alpha, blur: o.blur }); if (!o.blur) putM(r.Mhead, MP.odhni, { alpha: o.alpha }); if (o.rods !== false && !o.blur) rodsFor(r, k * .8, .4); return r; };
const durgaRow = (t, C, k, x0, y, n, sc, o = {}) => { for (let i = 0; i < n; i++) { const lunge = o.lunge ? Math.max(0, Math.sin(t * 3 + i * 1.3)) * 30 : 0; drawMeldi(t, C, k, x0 + i * (o.gap || 150) + lunge, y - (o.back ? i % 2 * 40 : 0), sc, { goat: false, fig: i % 2 ? 'durga' : 'amba', weapons: [0, 0, 0, 0], rods: i === 0, handF: o.handF }); } };
SC.tapas = {
  cam: camPush(X2.tapas, 1200, 1.0, 1.07),
  lamps(t, s, cam) { const f = s.p.v === 'boon' ? flare(t, b0(s), .5) : s.p.v === 'name' ? 1 : 0; return [[X2.tapas + 170, 1250, (1.0 + 1.2 * f) * flick(t, 1), 1.6 + f * .6], ...rel(cam, t, 2, () => .5)]; },
  draw(t, C, k, s) {
    const v = s.p.v, f = v === 'boon' ? E(t, b0(s), b0(s) + 1) : v === 'name' ? 1 : 0;
    if (f > 0) putP(P3.halo, C, X2.tapas + 170, 1330, .45, t * .1, { alpha: f });
    putP(M2.linga, C, X2.tapas + 170, 1600, 1.1);
    if (v !== 'name') { if (v === 'boon') putP(MP.demon, C, X2.tapas - 190, 1600, .55, 0, { alpha: .22 * f, blur: 6 * k });
      const m = trem(t, .4, 3), r = drawFigure(tr, C, fig('ascetic'), { x: X2.tapas - 190 + m.dx, y: 1500 + m.dy, scale: 1.1, seated: true, head: .1, rot: .05, handB: [70, -16], handF: [66, -12], bendB: -1, bendF: -1 }); rodsFor(r, k, .5); }
    put(tr, C, Tr(X2.tapas, 1650), PR.ground);
  }
};
SC.heaven = {
  cam: camPush(X2.heaven, 1150, .86, .92),
  lamps(t, s, cam) { const u = E(t, b0(s), b0(s) + 1.2); return [[X2.heaven, 800, (1.4 - .9 * u) * flick(t, 1), 2], [X2.heaven, 1450, .6, 1.2]]; },
  draw(t, C, k, s) {
    const u = E(t, b0(s) - .4, b0(s) + 1.0);
    putP(MP.demon, C, X2.heaven + 80, lerp(1900, 1200, u), 1.0, 0, { alpha: .2 + .8 * u, blur: lerp(20, 3, u) * k });
    putP(M2.palace, C, X2.heaven, 1250, 1.0);
    [['deva', -260, 1], ['deva2', 260, -1]].forEach(([n, dx, fl], i) => { const m = trem(t, 1 + u, i * 5); const r = drawFigure(tr, C, fig(n), { x: X2.heaven + dx - fl * u * 90 + m.dx, y: 1450 + m.dy, flip: fl, scale: 1.0, rot: -fl * .12 * u, head: -.2 * u, handB: [60, 40], handF: lerpA([80, -60], [-20, -110], u), bendB: -1, bendF: -1 }); rodsFor(r, k, .4); });
  }
};
const lerpA = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
SC.pray = {
  cam: camPush(X2.pray, 1180, .92, .98),
  lamps(t, s, cam) { return [[X2.pray, 1000, 1.6 * flick(t, 1), 2.2], ...rel(cam, t, 3, () => .6)]; },
  draw(t, C, k, s) {
    putP(P3.mandala, C, X2.pray, 1000, .8, t * .06);
    drawMeldi(t, C, k, X2.pray, 1290, 1.25, { goat: false, fig: 'amba', weapons: [0, 0, 0, 0], handF: [80, -60] });
    [['deva', -330, 1], ['deva2', 330, -1]].forEach(([n, dx, fl], i) => { const m = trem(t, .5, i * 7); const r = drawFigure(tr, C, fig(n), { x: X2.pray + dx + m.dx, y: 1600 + m.dy, flip: fl, scale: .8, seated: true, rot: .2, head: .3, handB: [70, -16], handF: [66, -12], bendB: -1, bendF: -1 }); rodsFor(r, k * .8, .3); });
    put(tr, C, Tr(X2.pray, 1700), PR.ground);
  }
};
SC.battle = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X2.battle + (s.p.v === 'flee' ? lerp(0, 160, u) : 0), 1150, .82 + nz(t, 2, 4) * .008]; },
  lamps(t, s, cam) { if (s.p.v === 'flee') return [[X2.battle - 200, 1000, 1.2, 1.8], [X2.battle + 400, 1100, .5, 1.4]]; const d = .5 + .5 * Math.sin((t - s.t0) * 1.6); return [[X2.battle - 200, 900, (.5 + 1.0 * d) * flick(t, 1), 1.8], [X2.battle + 300, 1000, (.3 + .5 * (1 - d)), 1.6], ...rel(cam, t, 2, () => .4)]; },
  draw(t, C, k, s) {
    const flee = s.p.v === 'flee', u = flee ? eio(seg(t, s.t0 + .5, s.t1 - .5)) : 0;
    putP(MP.demon, C, X2.battle + 330 + u * 500 + (flee ? 0 : Math.sin(t * 3) * 30), 1620, .72 - u * .3, nz(t, 1, 2) * .05, { alpha: 1 - .8 * u, blur: (2 + u * 20) * k });
    if (flee) putP(M2.mist, C, X2.battle + 520, 1350 - 40 * u, 1.0, 0, { alpha: u });
    durgaRow(t, C, k, X2.battle - 520, 1240, 3, .62, { gap: 150, back: true, lunge: !flee });
    durgaRow(t, C, k, X2.battle - 450, 1400, 2, .78, { gap: 230, lunge: !flee });
    put(tr, C, mul(Tr(X2.battle, 1720), Sc(1.3, 1)), PR.ground);
  }
};
SC.carcass = {
  cam: camPush(X2.carcass, 1330, 1.1, 1.18),
  lamps(t, s, cam) { return [[X2.carcass - 250, 1000, 1.0 * flick(t, 1), 1.8], [X2.carcass + 200, 1400, .35, 1.2]]; },
  draw(t, C, k, s) {
    putP(M2.carcass, C, X2.carcass + 40, 1580, 1.4);
    if (s.p.v !== 'halt') { const u = eio(seg(t, s.t0, s.t1 - .6)); putP(MP.demon, C, lerp(X2.carcass - 260, X2.carcass + 40, u), 1560, lerp(.4, .08, u), 0, { alpha: 1 - u * .9, blur: u * 10 * k }); }
    else { durgaRow(t, C, k, X2.carcass - 380, 1250, 2, .6, { gap: 170 }); putP(M2.sorc, C, X2.carcass + 60, 1500, .35, 0, { alpha: .35 + .15 * Math.sin(t * 4), blur: 4 * k }); }
    put(tr, C, mul(Tr(X2.carcass, 1600), Sc(1.2, 1)), PR.ground);
  }
};
SC.birth = {
  cam(t, s) { const v = s.p.v; if (v === 'together') return [X2.birth, 1120, lerp(.9, .95, eio(seg(t, s.t0, s.t1)))]; return [X2.birth, 1150, lerp(.95, 1.02, eio(seg(t, s.t0, s.t1)))]; },
  lamps(t, s, cam) { const tin = s.p.v === 'form' ? b0(s) : s.t0; return [[X2.birth + (s.p.v === 'form' ? 160 : 0), 1150, (1.0 + .8 * flare(t, tin, .6)) * flick(t, 1), 2.0], ...rel(cam, t, 2, () => .5)]; },
  draw(t, C, k, s) {
    const v = s.p.v;
    if (v === 'girl') { putP(P3.halo, C, X2.birth, 1150, .45, t * .1, { alpha: .9 }); girl(t, C, k, X2.birth, 1300, .95, { handF: [70, -40] }); put(tr, C, Tr(X2.birth, 1560), PR.ground); return; }
    if (v === 'form') {
      const r = drawMeldi(t, C, k, X2.birth - 230, 1270, 1.05, { goat: false, fig: 'amba', weapons: [0, 0, 0, 0], arms: false, handF: [110, 0] });
      const tin = s.lines[0].beats ? b0(s) : s.t0 - 2, u = seg(t, tin - 1.6, tin + .4);
      const h = ap(r.MhF, 1.5, 13);
      for (let i = 0; i < 18; i++) { const ph = ((t * .9 + i / 18) % 1); if (u <= 0 || u >= 1 && ph > .99) continue; const tx = C[0] * (X2.birth + 200) + C[4], ty = C[3] * 1100 + C[5]; const x = lerp(h[0], tx, ph) + Math.sin(ph * 7 + i) * 30 * k, y = lerp(h[1], ty, ph) - Math.sin(ph * Math.PI) * 120 * k; tr.save(); tr.globalCompositeOperation = 'multiply'; tr.globalAlpha = (1 - ph) * Math.min(1, u * 3) * (t < tin + 2.5 ? 1 : 0.2); tr.setTransform(k, 0, 0, k, x, y); drawPiece(tr, M2.petal); tr.restore(); }
      if (t > tin - .3) { const p = press(t, tin - .3, null, k); putP(P3.halo, C, X2.birth + 200, 1150, .38 * p.s, t * .1, { alpha: p.a * .8 }); girl(t, C, k, X2.birth + 200, 1330, .75 * p.s, { alpha: p.a, blur: p.blur > .5 ? p.blur : 0, flip: -1, handF: [60, -30] }); }
      put(tr, C, Tr(X2.birth, 1600), PR.ground);
      return;
    }
    if (v === 'goat') { girl(t, C, k, X2.birth - 200, 1330, .8, { handF: [90, 0] }); const tin = b0(s); if (t > tin - .3) { const p = press(t, tin - .3, null, k); putP(MP.goat, C, X2.birth + 200, 1330, .8 * p.s, 0, { alpha: p.a, blur: p.blur }); } put(tr, C, Tr(X2.birth, 1600), PR.ground); return; }
    if (v === 'together') { putP(P3.mandala, C, X2.birth + 120, 1050, .7, -t * .05); const r = drawMeldi(t, C, k, X2.birth + 150, 1300, .9, { weapons: [0, 0, 0, 0] }); putM(mul(r.Mhead, mul(Tr(6, -120), Sc(.36))), M2.crown); girl(t, C, k, X2.birth - 320, 1350, .7, { handF: [70, -30] }); put(tr, C, Tr(X2.birth, 1580), PR.ground); }
  }
};
SC.slay = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return s.p.v === 'strike' ? [X2.slay, 1330, 1.0 + nz(t, 3, 2) * .01 * E(t, b0(s), b0(s) + .4)] : [X2.slay + lerp(-160, 0, u), 1330, 1.08]; },
  lamps(t, s, cam) { const f = s.p.v === 'strike' ? flare(t, b0(s), .3) * Math.max(0, 1 - (t - b0(s)) / 2.5) : 0; return [[X2.slay + 60, 1300, .5 + 3 * f, 1.4 + f], [X2.slay - 300, 1000, .9 * flick(t, 1), 1.8]]; },
  draw(t, C, k, s) {
    const strike = s.p.v === 'strike', b = b0(s);
    putP(M2.carcass, C, X2.slay + 100, 1580, 1.4, 0, { alpha: strike ? 1 - .7 * E(t, b + .3, b + 2) : 1 });
    if (strike && t > b) { const u = seg(t, b, b + 2); putP(MP.demon, C, X2.slay + 100, 1560 - u * 200, .45, 0, { alpha: (1 - u) * .9, blur: (4 + u * 40) * k }); }
    const x = strike ? lerp(X2.slay - 120, X2.slay + 10, E(t, s.t0, b)) : lerp(X2.slay - 460, X2.slay - 160, seg(t, s.t0, s.t1));
    const step = Math.abs(Math.sin(t * 5)) * 5;
    girl(t, C, k, x, 1330 - step, .9, { handF: strike ? [100, -20] : [60, 40], rot: strike ? .1 : .03 });
    put(tr, C, mul(Tr(X2.slay, 1600), Sc(1.2, 1)), PR.ground);
  }
};
SC.flowers = {
  cam: camPush(X2.flowers, 1150, .92, 1.0),
  lamps(t, s, cam) { return [[X2.flowers, 1100, 1.6 * flick(t, 1), 2.2], ...rel(cam, t, 3, () => .6)]; },
  draw(t, C, k, s) {
    putP(P3.halo, C, X2.flowers, 1120, .5 + .05 * Math.sin(t), t * .1);
    girl(t, C, k, X2.flowers, 1320, .85, { handF: [70, -40] });
    [['deva', -330, 1], ['deva2', 330, -1]].forEach(([n, dx, fl], i) => { const m = trem(t, .5, i * 3); const r = drawFigure(tr, C, fig(n), { x: X2.flowers + dx + m.dx, y: 1380 + m.dy, flip: fl, scale: .85, head: -.1, handB: [60, 60], handF: [50 + 10 * Math.sin(t * 2 + i), -130], bendB: -1, bendF: -1 }); rodsFor(r, k * .8, .3); });
    for (let i = 0; i < 40; i++) { const ph = ((t - s.t0) * .18 + i * .137) % 1, x = X2.flowers + ((i * 211) % 900) - 450 + Math.sin(t * 1.5 + i) * 30, y = 300 + ph * 1300; putP(M2.petal, C, x, y, 1.6, t * 2 + i); }
    put(tr, C, Tr(X2.flowers, 1620), PR.ground);
  }
};
const ITEM = { trishul: [() => MP.trishul, 2.0, 120], sword: [() => MP.sword, 2.2, 80], chakra: [() => MP.chakra, 2.6, 150], gada: [() => MP.gada, 2.2, 100], crown: [() => M2.crown, 1.6, -60], book: [() => M2.book, .9, 0], heart: [() => M2.heart, .95, 0] };
SC.items = {
  cam: camPush(X2.items, 1060, 1.0, 1.04),
  lamps(t, s, cam) { const dim = s.p.v === 'dim'; return [[X2.items, 1000, (dim ? .7 : 1.4) * flick(t, 1), 2.0], ...rel(cam, t, 2, () => dim ? .2 : .5)]; },
  draw(t, C, k, s) {
    s.lines.forEach((l, li) => { const its = l.items || [], nx = s.lines[li + 1], tout = nx ? nx.t - .45 : null;
      its.forEach((name, i) => { const [pc, sc, dy] = ITEM[name], tin = (l.beats ? l.t + l.beats[i] * l.d : l.t) - .3; if (t < tin || (tout && t > tout + .9)) return; const p = press(t, tin, tout, k), x = X2.items + (its.length > 1 ? (i - (its.length - 1) / 2) * 400 : 0);
        putP(pc(), C, x, 1060 + dy, sc * p.s, Math.sin(t * .8 + i) * .03, { alpha: p.a, blur: p.blur }); }); });
  }
};
SC.crown = {
  cam: camPush(X2.crown, 1150, .88, .94),
  lamps(t, s, cam) { const f = s.p.v === 'give' ? flare(t, b0(s) + 1.2, .5) : 0; return [[X2.crown + 250, 900, 1.3 * flick(t, 1), 2.0], [X2.crown - 220, 1150, .8 + 1.0 * f, 1.6]]; },
  draw(t, C, k, s) {
    putP(P3.mandala, C, X2.crown + 250, 940, .6, t * .05);
    const rc = drawMeldi(t, C, k, X2.crown + 260, 1230, 1.15, { goat: false, fig: 'chamunda', flip: -1, weapons: [0, 0, 0, 0], handF: [110, -60] });
    const rm = drawMeldi(t, C, k, X2.crown - 230, 1400, .78, { weapons: [0, 0, 0, 0] });
    put(tr, C, mul(Tr(X2.crown, 1660), Sc(1.2, 1)), PR.ground);
    if (s.p.v === 'give') { const b = b0(s), u = eio(seg(t, b, b + 1.4)), A = ap(rc.MhF, 1.5, 13), B = ap(rm.Mhead, 6, -120), x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) - Math.sin(u * Math.PI) * 140 * k, sc = lerp(.6, .36 * .78, u) * k;
      tr.save(); tr.globalCompositeOperation = 'multiply'; tr.setTransform(sc, 0, 0, sc, x, y); drawPiece(tr, M2.crown); tr.restore(); }
  }
};
SC.sorcery = {
  cam: camPush(X2.sorcery, 1150, .9, .96),
  lamps(t, s, cam) { const f = flare(t, b0(s), .4); return [[X2.sorcery, 1000, (.5 + 1.4 * f) * flick(t, 1), 1.6 + f], [X2.sorcery, 1450, .3, 1]]; },
  draw(t, C, k, s) {
    const b = b0(s), u = E(t, b - .1, b + 1.2);
    putP(P3.halo, C, X2.sorcery, 1000, .7, t * .1, { alpha: .3 + .7 * u });
    drawMeldi(t, C, k, X2.sorcery, 1300, .9, { weapons: [0, 0, 0, 0] });
    [[-430, 1500], [-330, 1200], [380, 1500], [430, 1220]].forEach(([dx, y], i) => { const dir = Math.sign(dx), creep = (1 - u) * Math.sin(t * 1.5 + i) * 15; putP(M2.sorc, C, X2.sorcery + dx + dir * u * 450 + creep, y, .9, dir * u * .4, { alpha: 1 - u, blur: (2 + u * 30) * k, flip: dir }); });
    put(tr, C, mul(Tr(X2.sorcery, 1660), Sc(1.2, 1)), PR.ground);
  }
};
SC.diyas = {
  cam: camPush(X2.diyas, 1080, .95, 1.0),
  lamps(t, s, cam) { const out = []; for (let i = 0; i < 9; i++) { const on = flare(t, s.t0 + .4 + i * .45, .3); out.push([X2.diyas - 360 + (i % 3) * 360, 900 + Math.floor(i / 3) * 280, .6 * on * flick(t, i), 1.1]); } return out; },
  draw(t, C, k, s) { putP(MP.shrine, C, X2.diyas, 760, .7); putP(MP.murti, C, X2.diyas, 704, .7);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c, x = X2.diyas - 440 + c * 220, y = 1000 + r * 200; diya(C, x, y, .42, t, t > s.t0 + .3 + i * .3 ? 1 : 0); } }
};
SC.garba = {
  cam: camPush(X2.garba, 1250, .9, .96),
  lamps(t, s, cam) { return [[X2.garba, 1250, 1.5 * flick(t, 1), 2.0], ...rel(cam, t, 3, () => .5)]; },
  draw(t, C, k, s) {
    const dhol = s.p.v === 'dhol';
    if (dhol) { putP(M2.temple, C, X2.garba, 1420, .55); }
    else { put(tr, C, Tr(X2.garba, 1440), P2.stand); diya(C, X2.garba, 1420, .9, t); }
    const names = ['pil2', 'farmer', 'dadi', 'pil1', 'kid2', 'girl'], cy = dhol ? 1470 : 1480;
    const ds = names.map((n, i) => { const a = t * .6 + i / names.length * 6.283; return { n, a, d: Math.sin(a) }; }).sort((p, q) => p.d - q.d);
    for (const { n, a, d } of ds) { const sc = (.7 + .12 * d) * (dhol ? .8 : 1), x = X2.garba + Math.cos(a) * 380, y = cy + d * 60, clap = Math.sin(t * 7 + a) > 0;
      const r = drawFigure(tr, C, fig(n), { x, y: y - 236 * sc + 236 * .7, scale: sc, flip: Math.sin(a) > 0 ? -1 : 1, head: -.05, rot: .05 * Math.sin(t * 3 + a), handB: clap ? [40, -60] : [-40, -90], handF: clap ? [44, -60] : [80, -90], bendB: -1, bendF: -1 }); if (n === 'pil2' || n === 'dadi' || n === 'girl') putM(r.Mhead, MP.odhni); }
    if (dhol) { const m = trem(t, .6, 2), hit = Math.abs(Math.sin(t * 6)); const r = drawFigure(tr, C, fig('farmer'), { x: X2.garba - 40 + m.dx, y: 1330 + m.dy, scale: .9, head: .05, handB: [90, 40 - hit * 40], handF: [110, 20 - (1 - hit) * 40], bendB: -1, bendF: -1, fGrip: true }); putP(M2.dhol, C, X2.garba + 70, 1370, .7); putM(mul(r.MhF, mul(Tr(1.5, 13), Ro(2.6))), M2.stick); rodsFor(r, k, .4); }
    put(tr, C, mul(Tr(X2.garba, 1680), Sc(1.2, 1)), PR.ground);
  }
};
const VILL = [[-300, -200], [-200, -250], [-100, -220], [-330, 60], [-250, 150], [-150, 180], [-60, 100], [-220, 0], [100, -250], [200, -300], [250, -150], [200, 100], [250, 250], [170, 350], [300, -50], [80, 0]];
const KH = [150, -20];
let PLK = null;
SC.map = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return s.p.v === 'khadol' ? [X2.map + lerp(0, KH[0], u), lerp(1000, 1000 + KH[1], u), lerp(.95, 1.5, u)] : [X2.map, 1000, lerp(.95, 1.0, u)]; },
  lamps(t, s, cam) { if (s.p.v === 'khadol') return [[X2.map + KH[0], 1000 + KH[1], 1.2 * flick(t, 1), 1.2], [X2.map, 700, .5, 2]]; return [[X2.map, 1000, .9, 2.2], ...VILL.slice(0, 8).map(([x, y], i) => [X2.map + x, 1000 + y, .4 * flare(t, s.t0 + .3 + i * .35, .3), .8])]; },
  draw(t, C, k, s) {
    putP(M2.map, C, X2.map, 1000, 1.0);
    if (s.p.v === 'khadol') { if (!PLK) PLK = plaque(400, 120, [{ text: 'મોટી ખડોલ', font: '400 64px "Kumar One"', y: 4 }], 7); diya(C, X2.map + KH[0], 1000 + KH[1] + 14, .3, t); drawPlaque(PLK, C, t, s.t0 + 1.0, null, X2.map + KH[0] - 60, 1000 + KH[1] - 110, k, .5); return; }
    VILL.forEach(([x, y], i) => { if (t > s.t0 + .2 + i * .3) diya(C, X2.map + x, 1000 + y + 14, .22, t); });
  }
};
SC.temple = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X2.temple, lerp(1150, 1120, u), lerp(.82, .88, u)]; },
  lamps(t, s, cam) { return [[X2.temple, 1380, 1.4 * flick(t, 1), 1.8], [X2.temple, 700, .5, 2], ...rel(cam, t, 2, () => .4)]; },
  draw(t, C, k, s) {
    putP(M2.temple, C, X2.temple, 1640, 1.0); putP(MP.murti, C, X2.temple, 1560, 1.6); diya(C, X2.temple, 1600, .5, t);
    if (s.p.v === 'open') ['pil1', 'pil2', 'farmer', 'dadi', 'kid1'].forEach((n, i) => { const x = X2.temple - 520 + i * 120 - (i > 2 ? -560 : 0), fl = x < X2.temple ? 1 : -1, m = trem(t, .5, i * 4); const r = drawFigure(tr, C, fig(n), { x: x + m.dx, y: 1500 + m.dy + (n === 'kid1' ? 60 : 0), flip: fl, scale: n === 'kid1' ? .6 : .8, head: .1, handB: [70, -16], handF: [66, -12], bendB: -1, bendF: -1 }); if (n === 'pil2' || n === 'dadi') putM(r.Mhead, MP.odhni); });
    put(tr, C, mul(Tr(X2.temple, 1720), Sc(1.3, 1)), PR.ground);
  }
};
SC.pilgrims = {
  cam(t, s) { const u = eio(seg(t, s.t0, s.t1)); return [X2.pilgrims + lerp(-100, 100, u), 1200, .9]; },
  lamps(t, s, cam) { return [[X2.pilgrims + 380, 1150, 1.2 * flick(t, 1), 1.8], ...rel(cam, t, 2, () => .5)]; },
  draw(t, C, k, s) {
    putP(M2.temple, C, X2.pilgrims + 430, 1500, .45);
    ['pil1', 'pil2', 'farmer', 'dadi', 'kid2'].forEach((n, i) => { const x = X2.pilgrims - 600 + ((t * 45 + i * 210) % 900), ph = t * 6 + i, sc = n === 'kid2' ? .6 : .8; const r = drawFigure(tr, C, fig(n), { x, y: 1440 - Math.abs(Math.sin(ph)) * 4 + (n === 'kid2' ? 50 : 0), scale: sc, rot: .04, head: .02, handB: [60, 60 + 20 * Math.sin(ph)], handF: [70, 50 - 20 * Math.sin(ph)], bendB: -1, bendF: -1 }); if (n === 'pil2' || n === 'dadi') putM(r.Mhead, MP.odhni); });
    put(tr, C, mul(Tr(X2.pilgrims, 1650), Sc(1.4, 1)), PR.ground);
  }
};
SC.seva = {
  cam: camPush(X2.seva, 1250, 1.0, 1.05),
  lamps(t, s, cam) { return [[X2.seva, 1100, 1.3 * flick(t, 1), 2.0], ...rel(cam, t, 2, () => .5)]; },
  draw(t, C, k, s) {
    if (s.p.v === 'cow') { putP(M2.cow, C, X2.seva + 150, 1330, .9); const m = trem(t, .5, 2), r = drawFigure(tr, C, fig('farmer'), { x: X2.seva - 330 + m.dx, y: 1440 + m.dy, scale: 1.05, head: .1, rot: .05, handB: [40, 100], handF: [120, 10 + 10 * Math.sin(t * 2)], bendB: -1, bendF: -1 }); putM(mul(r.MhF, mul(Tr(1.5, 20), Sc(.4))), P3.leaf); rodsFor(r, k, .5); put(tr, C, Tr(X2.seva, 1650), PR.ground); return; }
    ['farmer', 'pil2', 'kid1', 'dadi'].forEach((n, i) => { const x = X2.seva - 420 + i * 230, m = trem(t, .5, i * 3); const r = drawFigure(tr, C, fig(n), { x: x + m.dx, y: 1500 + m.dy, scale: n === 'kid1' ? .65 : .85, seated: true, head: .15, handB: [60, 60], handF: [70, 50 + 10 * Math.sin(t * 2 + i)], bendB: -1, bendF: -1 }); if (n === 'pil2' || n === 'dadi') putM(r.Mhead, MP.odhni); putP(M2.thali, C, x + 100, 1610, .7); });
    put(tr, C, mul(Tr(X2.seva, 1660), Sc(1.2, 1)), PR.ground);
  }
};
SC.aarti = {
  cam: camPush(X2.aarti, 1260, 1.15, 1.22),
  lamps(t, s, cam) { const a = t * 2.2; return [[X2.aarti + Math.cos(a) * 170, 1412 + Math.sin(a) * 170, 1.4 * flick(t, 1), 1.4], [X2.aarti, 900, .4, 2]]; },
  draw(t, C, k, s) {
    putP(M2.temple, C, X2.aarti, 1700, 1.2); putP(MP.murti, C, X2.aarti, 1604, 2.0);
    const a = t * 2.2, x = X2.aarti + Math.cos(a) * 170, y = 1412 + Math.sin(a) * 170; putP(M2.aarti, C, x, y, .9); diya(C, x, y - 10, .3, t);
    for (const sd of [-1, 1]) putP(MP.bell, C, X2.aarti + sd * 330, 1180, 1.6, Math.sin(t * 5 + sd) * .3);
  }
};
// ================= Subtitles =================
const SUBS = D.subs;
function drawSubs(t) { if (qs.get('nosub') === '1') return; for (const s of SUBS) if (t >= s.t0 && t < s.t1) { const a = Math.min(E(t, s.t0, s.t0 + .2), 1 - E(t, s.t1 - .2, s.t1)); drawPlacard(fr, s.text, a, 1 - eo(seg(t, s.t0, s.t0 + .22))); } }
// ================= Generic scenes for any Gujarati series =================
// End card without a deity (works for history and folk series too): lamps, a stand, the plaque.
SC.theatre = {
  cam(t, s) { const v = eio(seg(t, s.t0, s.t0 + 2.8)); return [CC[0], lerp(1200, 1250, v), lerp(1.3, .7, v)]; },
  lamps(t, s, cam) { const I = k => (k < 6 ? 1 : flare(t, s.t0 + .5 + k * .3, .4)) * (t > DUR - .8 ? Math.max(0, 1 - (t - DUR + .8) / .8) : 1); return rel(cam, t, 7, I); },
  draw(t, C, k, s) { putP(P3.mandala, C, CC[0], 1220, .7, -t * .05, { alpha: .8 }); put(tr, C, Tr(CC[0], 1600), P2.stand); diya(C, CC[0], 1580, 1.6, t); put(tr, C, Tr(CC[0], 1760), PR.ground); }
};
const X3 = { deity: 600000, king: 620000 };
// A goddess in glory (no vahan); variant "goat" puts her on the goat, "many" shows a row of devis.
SC.deity = {
  cam: camPush(X3.deity, 1100, .95, 1.03),
  lamps(t, s, cam) { return [[X3.deity, 980, 1.5 * flick(t, 1), 2.0], [X3.deity, 1450, .5, 1.4], ...rel(cam, t, 3, () => .5)]; },
  draw(t, C, k, s) {
    putP(P3.halo, C, X3.deity, 1000, .8, t * .1); putP(P3.mandala, C, X3.deity, 1000, .86, -t * .07);
    if (s.p.v === 'many') { durgaRow(t, C, k, X3.deity - 330, 1350, 3, .7, { gap: 330 }); put(tr, C, Tr(X3.deity, 1650), PR.ground); return; }
    drawMeldi(t, C, k, X3.deity, 1300, 1.0, { goat: s.p.v === 'goat', fig: s.p.v === 'goat' ? 'meldi' : 'amba', weapons: [0, 0, 0, 0] });
    put(tr, C, Tr(X3.deity, 1650), PR.ground);
  }
};
// A king on his throne before the palace, a subject bowing; on a beat the king raises his hand.
SC.king = {
  cam: camPush(X3.king, 1160, .9, .97),
  lamps(t, s, cam) { return [[X3.king + 150, 950, 1.3 * flick(t, 1), 2.0], [X3.king - 250, 1250, .7, 1.5]]; },
  draw(t, C, k, s) {
    putP(M2.palace, C, X3.king, 1250, 1.0);
    const up = E(t, b0(s), b0(s) + .6), m = trem(t, .4, 7);
    const rk = drawFigure(tr, C, fig('king2'), { x: X3.king + 170 + m.dx, y: 1430 + m.dy, flip: -1, scale: 1.1, seated: true, head: .05, handB: [60, 60], handF: lerpA([80, 20], [60, -150], up), bendB: -1, bendF: -1 });
    rodsFor(rk, k, .5);
    const g = trem(t, .5, 9), rs = drawFigure(tr, C, fig('farmer'), { x: X3.king - 230 + g.dx, y: 1470 + g.dy, scale: 1.0, head: .25, rot: .18, handB: [70, -16], handF: [66, -12], bendB: -1, bendF: -1 });
    rodsFor(rs, k, .5);
    put(tr, C, Tr(X3.king, 1650), PR.ground);
  }
};
fig('king2');
// The shared vocabulary, mapped onto the shadow-play scenes
Object.assign(SC, { village: SC.shrine, people: SC.grandma, journey: SC.pilgrims, festival: SC.garba, night: SC.diyas, sage: SC.tapas });
// all scenes are registered now: pick each shot's scene again (loadEpisode ran before SC was filled)
D.repick(have); SH.forEach((s, i) => { s.s = D.SH[i].scene; });
// Verse plaque, drawn the same way in every scene (screen position fixed, whatever the camera does)
function verseOverlay(t, s, cam) {
  if (!s.verse || s.s === 'title' || s.s === 'theatre') return;
  const k = cam[2]; drawPlaque(PL.verse, camM(cam), t, verseIn(s), null, cam[0], cam[1] + (VY - H / 2) / k, k, .95 / k);
}

// ================= Frame =================
function render(t) {
  fr.setTransform(1, 0, 0, 1, 0, 0); fr.clearRect(0, 0, W, H); fr.globalAlpha = 1; fr.filter = 'none';
  tr.setTransform(1, 0, 0, 1, 0, 0); tr.globalAlpha = 1; tr.filter = 'none'; tr.fillStyle = '#fff'; tr.fillRect(0, 0, W, H);
  const s = shotAt(t), sc = SC[s.s] || SC.title, cam = sc.cam(t, s), C = camM(cam), k = cam[2];
  sc.draw(t, C, k, s); verseOverlay(t, s, cam);
  const LM = sc.lamps(t, s, cam), nEff = LM.reduce((a, l) => a + l[2], 0);
  let rect = [-1e7, -1e7, 1e7, 1e7], fade = 0, fadeCol = [1, .84, .58];
  if (s.s === 'theatre') {
    rect = R_END; const v = E(t, s.t0 + .4, s.t0 + 2.6);
    drawStage(fr, C, R_END, clamp(nEff, 0, 3) / 1.5 * v, t, seg(t, s.t0 + .6, s.t0 + 2.4));
    drawAudience(fr, v * .92, t);
    drawPlaque(PL.end, C, t, s.t0 + 1.4, null, CC[0], 690, k, 1.15);
    if (t > DUR - .8) { fade = E(t, DUR - .8, DUR); fadeCol = [0, 0, 0]; }
  }
  for (const sh of SH.slice(1)) if (sh.s !== 'theatre' && Math.abs(t - sh.t0) < .3) fade = Math.max(fade, (1 - Math.abs(t - sh.t0) / .3) * .85);
  if (t < .3) fade = Math.max(fade, 1 - t / .3);
  drawSubs(t);
  const expo = 1.2 / Math.sqrt(Math.max(.6, nEff));
  GL.render(trc, frc, { cam, rect, lamps: LM.slice(0, 10), sigB: 600, sigC: 110, amb: .2, time: t, expo, vign: .55, sat: 1.15, contrast: .22, bloom: .28 + .2 * clamp((nEff - 1) / 7, 0, 1), fade, fadeCol });
}

window.DUR = DUR; window.render = render;
render(parseFloat(qs.get('t') ?? '5'));
window.READY = true;
