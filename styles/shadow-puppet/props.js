// Carved hide set pieces: chariot, horses, Hanuman flag, armies, ground, palace, throne, lamp stand, conch, plaques; plus the placard and stage frame (front layer)
import { piece, drawPiece, fill, cut, cutLine, ink, within, smooth, poly, scalesOpen, lattice, coin, cloud, beads, beadLine, plum, meander, strata, flameTongue, rivet, DYE, canvas } from './carve.js';
import { COL, mul, Tr, Ro, Sc, ap } from './puppets.js';
import { mulberry, vnoise } from '../lib.js';

const set = (g, M) => g.setTransform(M[0], M[1], M[2], M[3], M[4], M[5]);
// Draw a piece on the transmission canvas with multiply, optional blur / alpha
export function put(g, Cam, M, pc, o = {}) {
  g.save(); g.globalCompositeOperation = 'multiply'; if (o.alpha != null) g.globalAlpha = o.alpha; if (o.blur) g.filter = `blur(${o.blur}px)`;
  set(g, mul(Cam, M)); drawPiece(g, pc); g.restore();
}

// ———————— Chariot (facing right; origin = axle centre) ————————
const WR = 96;
function chariotBody() {
  return piece([-190, -200, 230, 40], g => {
    // platform + carved side panel
    const side = q => smooth(q, [[-170, -36], [-160, -150], [-130, -160], [120, -150], [160, -120], [200, -150], [214, -126], [176, -70], [150, -36]]);
    fill(g, DYE.brown, side);
    within(g, side, () => {
      lattice(g, -150, -140, 120, -70, 16, 3.2);
      for (let x = -140; x < 140; x += 36) coin(g, x, -54, 7);
      meander(g, -150, -132, 120, 6, 2);
    });
    ink(g, 2.6, side);
    // top rail
    const rail = q => poly(q, [[-172, -150], [124, -146], [122, -136], [-170, -140]]);
    fill(g, COL.yellow, rail); within(g, rail, () => beadLine(g, -164, -143, 118, -141, 1.6, 7)); ink(g, 1.6, rail);
    // prow: curled carved head
    const prow = q => smooth(q, [[150, -110], [196, -150], [226, -186], [214, -196], [196, -176], [180, -150], [150, -132]]);
    fill(g, COL.red, prow); cloud(g, 212, -182, 9, 0, 1.6, 1); ink(g, 1.8, prow);
    // floor + axle bed
    const floor = q => poly(q, [[-176, -40], [160, -40], [150, -22], [-170, -22]]);
    fill(g, DYE.ink, floor); within(g, floor, () => { for (let x = -160; x < 150; x += 20) cut(g, q => q.rect(x, -36, 8, 10)); });
    // pole to the horses
    const pole = q => poly(q, [[150, -30], [230, -60], [232, -52], [152, -20]]);
    fill(g, DYE.brown, pole); ink(g, 1.4, pole);
  }, { ss: 2.2, seed: 31 });
}
function wheel() {
  return piece([-WR - 6, -WR - 6, WR + 6, WR + 6], g => {
    const rim = q => { q.arc(0, 0, WR, 0, 7); q.moveTo(WR - 14, 0); q.arc(0, 0, WR - 14, 0, 7, true); };
    fill(g, DYE.brown, rim);
    within(g, rim, () => { const p = []; for (let k = 0; k < 32; k++) { const a = k / 32 * 6.283; p.push([Math.cos(a) * (WR - 7), Math.sin(a) * (WR - 7)]); } beads(g, p, 2.2); });
    ink(g, 2.2, q => q.arc(0, 0, WR, 0, 7)); ink(g, 1.6, q => q.arc(0, 0, WR - 14, 0, 7));
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; const sp = q => { const c = Math.cos(a), s = Math.sin(a), n = [-s, c]; q.moveTo(c * 18 + n[0] * 4, s * 18 + n[1] * 4); q.lineTo(c * (WR - 12) + n[0] * 5, s * (WR - 12) + n[1] * 5); q.lineTo(c * (WR - 12) - n[0] * 5, s * (WR - 12) - n[1] * 5); q.lineTo(c * 18 - n[0] * 4, s * 18 - n[1] * 4); q.closePath(); }; fill(g, DYE.brown, sp); ink(g, 1.1, sp); }
    fill(g, COL.yellow, q => q.arc(0, 0, 22, 0, 7)); cloud(g, 0, 0, 12, 0, 1.6); ink(g, 1.6, q => q.arc(0, 0, 22, 0, 7));
  }, { ss: 2.2, seed: 32 });
}
// Hanuman flag: a banner whose shape waves (cached per quantised phase)
const FLAG = new Map();
function flag(ph) {
  const k = Math.round(((ph % 6.283) + 6.283) % 6.283 / 6.283 * 16) % 16;
  if (FLAG.has(k)) return FLAG.get(k);
  const a = k / 16 * 6.283;
  const p = piece([-6, -10, 190, 130], g => {
    const wv = (x) => Math.sin(a + x / 40) * 7 * (x / 180);
    const b = q => { const pts = []; for (let x = 0; x <= 180; x += 15) pts.push([x, 4 + wv(x) + x * .12]); for (let x = 180; x >= 0; x -= 15) pts.push([x, 116 + wv(x) - x * .12 - (x > 150 ? 0 : 0)]); poly(q, pts); };
    fill(g, COL.saffron, b);
    within(g, b, () => { for (let x = 10; x < 180; x += 22) coin(g, x, 12 + wv(x) + x * .12, 4); });
    // Hanuman: crouching monkey figure carved in dark hide, tail curling over
    const cx = 80, cy = 64 + wv(80);
    fill(g, COL.dark, q => { q.ellipse(cx, cy + 6, 20, 24, .2, 0, 7); });
    fill(g, COL.dark, q => { q.arc(cx + 16, cy - 24, 13, 0, 7); });
    fill(g, COL.dark, q => { q.ellipse(cx + 28, cy - 20, 7, 5, .3, 0, 7); });
    ink(g, 5, q => { q.moveTo(cx - 16, cy + 18); q.bezierCurveTo(cx - 50, cy + 10, cx - 48, cy - 44, cx - 18, cy - 46); q.quadraticCurveTo(cx - 4, cy - 46, cx - 8, cy - 34); }, COL.dark);
    ink(g, 4, q => { q.moveTo(cx + 12, cy + 2); q.lineTo(cx + 34, cy - 4); }, COL.dark);
    ink(g, 4, q => { q.moveTo(cx - 4, cy + 26); q.lineTo(cx + 14, cy + 34); }, COL.dark);
    cut(g, q => q.arc(cx + 21, cy - 27, 2.4, 0, 7));
    fill(g, COL.yellow, q => { q.arc(cx + 14, cy - 38, 5, 0, 7); });
    ink(g, 1.8, b);
  }, { ss: 2, seed: 33 });
  FLAG.set(k, p); return p;
}
// ———————— Horse (facing right; origin = belly centre) ————————
const HB = [[-150, -40], [-118, -72], [-40, -80], [56, -76], [104, -92], [132, -138], [150, -182], [176, -206], [202, -204], [226, -182], [240, -160], [234, -150], [214, -150], [196, -152], [180, -122], [160, -72], [142, -24], [108, 18], [-100, 22], [-140, 8], [-158, -14]];
function horseBody(seed) {
  return piece([-220, -240, 260, 50], g => {
    const b = q => smooth(q, HB);
    fill(g, DYE.hide, b);
    within(g, b, () => {
      for (let k = 0; k < 9; k++) cutLine(g, 2, q => { const t = k / 8; q.moveTo(104 + t * 70, -98 - t * 100); q.lineTo(86 + t * 70, -86 - t * 96); });  // mane cuts
      cloud(g, -60, -30, 12, .4, 1.8); cloud(g, 40, -32, 10, 2, 1.6, -1);
    });
    fill(g, COL.dark, q => smooth(q, [[100, -96], [128, -146], [150, -196], [166, -204], [150, -150], [128, -100]]));
    ink(g, 3, b);
    // saddle cloth
    const sc = q => smooth(q, [[-70, -78], [40, -78], [46, -20], [-4, 4], [-74, -14]]);
    fill(g, COL.red, sc); within(g, sc, () => { for (let x = -60; x < 40; x += 16) coin(g, x, -58, 5); beadLine(g, -66, -18, 40, -22, 1.8, 7); }); ink(g, 1.8, sc);
    // bridle, plume, eye
    ink(g, 2.4, q => { q.moveTo(236, -156); q.lineTo(196, -168); q.lineTo(170, -194); }, DYE.ink);
    ink(g, 2, q => { q.moveTo(196, -168); q.lineTo(150, -120); }, COL.red);
    fill(g, COL.red, q => { q.moveTo(178, -206); q.quadraticCurveTo(168, -240, 186, -246); q.quadraticCurveTo(190, -226, 186, -206); q.closePath(); });
    g.beginPath(); g.arc(204, -186, 3.4, 0, 7); g.fillStyle = DYE.ink; g.fill();
    // tail
    fill(g, COL.dark, q => smooth(q, [[-150, -38], [-188, -20], [-210, 30], [-196, 40], [-176, 0], [-152, -20]]));
  }, { ss: 1.8, seed });
}
function horseLeg(seed) {
  return piece([-18, -10, 22, 150], g => {
    const l = q => smooth(q, [[-16, -4], [16, -4], [10, 60], [8, 110], [12, 132], [-6, 134], [-8, 110], [-10, 60]]);
    fill(g, DYE.hide, l); ink(g, 2.4, l);
    fill(g, DYE.ink, q => poly(q, [[-8, 124], [12, 122], [16, 140], [-10, 140]]));
    beadLine(g, -6, 100, 8, 100, 1.4, 4);
  }, { ss: 1.8, seed });
}
let P = null;
export function buildProps() {
  if (P) return P;
  P = { body: chariotBody(), wheel: wheel(), horse: horseBody(41), horse2: horseBody(42), leg: horseLeg(43),
        armyP: army(true), armyK: army(false), ground: ground(), arch: arch(), throne: throne(), stand: stand(), conch: conch() };
  return P;
}
// Draw the whole chariot group. o: {x, y (axle), roll (wheel distance), gallop (0..1 running), t, flagA}
export function drawChariot(g, Cam, o) {
  const P = buildProps(), t = o.t || 0;
  const M0 = mul(Tr(o.x, o.y), Sc(o.s || 1));
  // horses (two visible, offset in depth)
  for (const [dx, dy, hp, ph] of [[330, -26, P.horse2, 1.3], [250, 6, P.horse, 0]]) {
    const run = o.gallop || 0, cyc = t * 9 + ph;
    const bob = Math.abs(Math.sin(cyc)) * 8 * run;
    const Mh = mul(M0, Tr(dx + 160, dy - 70 - bob));
    const swing = (k) => Math.sin(cyc + k) * .55 * run + (1 - run) * (k ? .04 : -.04);
    for (const [lx, k] of [[-110, 0], [-96, Math.PI], [112, Math.PI * .5], [126, Math.PI * 1.5]]) put(g, Cam, mul(Mh, mul(Tr(lx, 14), Ro(swing(k)))), P.leg);
    put(g, Cam, mul(Mh, Ro(Math.sin(cyc * 2) * .02 * run)), hp);
  }
  // flag pole + flag
  const pole = ap(mul(Cam, M0), -150, -40), top = ap(mul(Cam, M0), -150, -560), k = Math.hypot(Cam[0], Cam[1]) * (o.s || 1);
  g.save(); g.globalCompositeOperation = 'multiply'; g.setTransform(1, 0, 0, 1, 0, 0); g.strokeStyle = DYE.brown; g.lineWidth = 7 * k; g.beginPath(); g.moveTo(...pole); g.lineTo(...top); g.stroke(); g.restore();
  put(g, Cam, mul(M0, Tr(-150, -560)), flag(o.flagA ?? t * 4));
  put(g, Cam, M0, P.body);
  put(g, Cam, mul(M0, Ro((o.roll || 0) / WR)), P.wheel);
  // axle rivet
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const a = ap(mul(Cam, M0), 0, 0); rivet(g, a[0], a[1], 6 * k); g.restore();
}

// ———————— Armies: a wide carved band of banners, spears, elephants, helmeted heads ————————
function army(pandava) {
  const r = mulberry(pandava ? 3 : 9), cols = pandava ? [COL.yellow, COL.indigo, COL.green, COL.saffron] : [COL.red, COL.maroon, DYE.ink, COL.saffron];
  return piece([-900, -560, 900, 40], g => {
    // ground line
    const gb = q => poly(q, [[-900, -20], [900, -20], [900, 30], [-900, 30]]);
    fill(g, DYE.brown, gb); within(g, gb, () => { meander(g, -890, 16, 890, 6, 1.8); });
    // banners on poles (back row)
    for (let i = 0; i < 22; i++) {
      const x = -860 + i * 82 + r() * 30, h = 360 + r() * 180, c = cols[i % cols.length];
      ink(g, 4, q => { q.moveTo(x, -10); q.lineTo(x, -h); }, DYE.ink);
      const fl = q => { q.moveTo(x, -h); q.lineTo(x + 70, -h + 18); q.lineTo(x + 50, -h + 36); q.lineTo(x + 72, -h + 56); q.lineTo(x, -h + 64); q.closePath(); };
      fill(g, c, fl); within(g, fl, () => { coin(g, x + 22, -h + 32, 7); }); ink(g, 1.6, fl);
      fill(g, COL.yellow, q => q.arc(x, -h - 6, 6, 0, 7));
    }
    // elephants
    for (const ex of [-560, 40, 560]) {
      const e = q => smooth(q, [[ex - 120, -20], [ex - 130, -120], [ex - 90, -200], [ex + 20, -214], [ex + 100, -196], [ex + 140, -150], [ex + 168, -110], [ex + 176, -40], [ex + 160, -30], [ex + 150, -90], [ex + 130, -80], [ex + 120, -20]]);
      fill(g, '#4a3a30', e);
      within(g, e, () => { const cl = q => poly(q, [[ex - 90, -196], [ex + 70, -196], [ex + 60, -90], [ex - 80, -90]]); fill(g, pandava ? COL.indigo : COL.red, cl); lattice(g, ex - 80, -190, ex + 60, -100, 14, 2.6); });
      ink(g, 2, e);
      fill(g, COL.cream, q => { q.moveTo(ex + 150, -60); q.quadraticCurveTo(ex + 196, -60, ex + 200, -90); q.lineTo(ex + 192, -88); q.quadraticCurveTo(ex + 186, -70, ex + 150, -70); q.closePath(); });
      const how = q => poly(q, [[ex - 70, -214], [ex + 50, -214], [ex + 44, -270], [ex - 64, -270]]);
      fill(g, COL.yellow, how); within(g, how, () => lattice(g, ex - 64, -268, ex + 44, -216, 12, 2.4)); ink(g, 1.6, how);
      fill(g, COL.red, q => { q.moveTo(ex - 76, -270); q.quadraticCurveTo(ex - 10, -330, ex + 56, -270); q.closePath(); });
    }
    // front row: helmeted heads + shields + spears
    for (let i = 0; i < 30; i++) {
      const x = -880 + i * 60 + r() * 14, y = -20;
      ink(g, 3, q => { q.moveTo(x + 10, y); q.lineTo(x + 26, y - 230 - r() * 40); }, DYE.ink);
      fill(g, DYE.ink, q => { q.moveTo(x + 26, y - 260); q.lineTo(x + 34, y - 236); q.lineTo(x + 20, y - 234); q.closePath(); });
      const hd = q => { q.arc(x, y - 70, 22, 0, 7); };
      fill(g, cols[(i + 1) % cols.length], q => smooth(q, [[x - 22, y - 70], [x - 18, y - 104], [x, y - 116], [x + 18, y - 104], [x + 22, y - 70]]));
      fill(g, DYE.skin, hd); ink(g, 1.6, hd);
      const sh = q => q.arc(x + 4, y - 26, 26, 0, 7);
      fill(g, cols[i % cols.length], sh); cloud(g, x + 4, y - 26, 14, i, 2, i % 2 ? 1 : -1); ink(g, 1.8, sh);
    }
  }, { ss: 1.1, seed: pandava ? 51 : 52 });
}
function ground() {
  return piece([-900, -12, 900, 80], g => {
    const gp = q => { const pts = []; for (let x = -900; x <= 900; x += 30) pts.push([x, 4 * Math.sin(x / 90)]); pts.push([900, 80], [-900, 80]); poly(q, pts); };
    fill(g, '#8a5e30', gp);
    within(g, gp, () => { g.fillStyle = DYE.brown; g.fillRect(-900, 40, 1800, 40); meander(g, -890, 64, 890, 6, 1.8); for (let x = -880; x < 900; x += 40) coin(g, x, 24, 6); });
    ink(g, 2.2, q => { for (let x = -900; x <= 900; x += 30) (x === -900 ? q.moveTo(x, 4 * Math.sin(x / 90)) : q.lineTo(x, 4 * Math.sin(x / 90))); });
  }, { ss: 1.4, seed: 53 });
}
// ———————— Palace ————————
function arch() {
  return piece([-560, -980, 560, 60], g => {
    // multifoil arch with pillars; the opening is cut out
    const outer = q => poly(q, [[-540, 40], [-540, -960], [540, -960], [540, 40], [440, 40], [440, -560], [-440, -560], [-440, 40]]);
    const frame = q => { q.rect(-540, -960, 1080, 1000); q.moveTo(-430, 40); q.lineTo(-430, -560);
      for (let k = 0; k <= 8; k++) { const a = Math.PI + k * Math.PI / 8, cx = Math.cos(a) * 380, cy = -560 + Math.sin(a) * 300; const bulge = 40; q.lineTo(cx + Math.cos(a) * bulge * (k % 2), cy + Math.sin(a) * bulge * (k % 2)); }
      q.lineTo(430, -560); q.lineTo(430, 40); q.closePath(); };
    fill(g, COL.maroon, frame, 'evenodd');
    within(g, frame, () => {
      for (let y = -920; y < -600; y += 60) for (let x = -500; x < 520; x += 70) cloud(g, x, y, 14, x * y, 2.4, (x / 70) % 2 ? 1 : -1);
      for (const px of [-485, 485]) { lattice(g, px - 40, -540, px + 40, 0, 16, 3); }
      meander(g, -530, -940, 530, 8, 2.4);
    });
    ink(g, 3, frame);
    // hanging bells along the arch
    for (let k = 1; k < 8; k++) { const a = Math.PI + k * Math.PI / 8, x = Math.cos(a) * 380, y = -560 + Math.sin(a) * 300; ink(g, 2, q => { q.moveTo(x, y); q.lineTo(x, y + 40); }); fill(g, COL.yellow, q => q.arc(x, y + 48, 9, 0, 7)); ink(g, 1.2, q => q.arc(x, y + 48, 9, 0, 7)); }
  }, { ss: 1.1, seed: 61 });
}
function throne() {
  return piece([-150, -360, 150, 30], g => {
    const back = q => smooth(q, [[-120, 0], [-130, -200], [-100, -330], [-40, -350], [20, -320], [10, -200], [40, -140], [130, -140], [130, 0]]);
    fill(g, COL.yellow, back);
    within(g, back, () => { lattice(g, -120, -330, 20, -160, 14, 2.6); for (let x = -100; x < 120; x += 30) coin(g, x, -40, 8); });
    ink(g, 2.4, back);
    const seat = q => poly(q, [[-130, -150], [140, -150], [140, -110], [-130, -110]]);
    fill(g, COL.red, seat); within(g, seat, () => meander(g, -124, -120, 134, 5, 1.8)); ink(g, 1.8, seat);
    for (const lx of [-110, 110]) { const l = q => smooth(q, [[lx - 16, -110], [lx + 16, -110], [lx + 12, -30], [lx + 24, 0], [lx - 24, 0], [lx - 12, -30]]); fill(g, COL.yellow, l); cloud(g, lx, -60, 10, 0, 1.6); ink(g, 1.6, l); }
  }, { ss: 1.6, seed: 62 });
}
function stand() {           // tall lamp stand (deepstambh); flame position at (0,-470)
  return piece([-80, -500, 80, 20], g => {
    const s = q => smooth(q, [[-60, 0], [-40, -30], [-14, -60], [-10, -420], [-48, -440], [-56, -462], [56, -462], [48, -440], [10, -420], [14, -60], [40, -30], [60, 0]]);
    fill(g, COL.yellow, s); within(g, s, () => { for (let y = -400; y < -80; y += 40) coin(g, 0, y, 6); }); ink(g, 2, s);
    for (const y of [-160, -280]) { fill(g, COL.yellow, q => q.ellipse(0, y, 36, 9, 0, 0, 7)); ink(g, 1.4, q => q.ellipse(0, y, 36, 9, 0, 0, 7)); }
    const wick = q => { q.moveTo(-6, -462); q.quadraticCurveTo(0, -500, 6, -462); q.closePath(); };
    fill(g, '#f7c46a', wick);
  }, { ss: 2, seed: 63 });
}
function conch() {            // shankh held vertical: pointed spire on top, stepped whorls, flared lip at the bottom-right, carved bands
  return piece([-170, -330, 190, 300], g => {
    const c = q => smooth(q, [[0, -320], [22, -250], [52, -230], [60, -180], [92, -160], [104, -100], [140, -60], [150, 20], [130, 110], [160, 190], [150, 250], [90, 280], [20, 270], [-50, 220], [-100, 130], [-120, 30], [-104, -70], [-70, -150], [-46, -210], [-24, -250]]);
    fill(g, '#ecd6a8', c);
    within(g, c, () => {
      for (const [y, w] of [[-250, 40], [-185, 66], [-110, 96]]) cutLine(g, 3.4, q => { q.moveTo(-w * .8, y + 14); q.quadraticCurveTo(0, y - 8, w, y + 4); });
      for (let k = 0; k < 4; k++) cutLine(g, 3, q => { q.moveTo(-90 + k * 50, -40 + Math.abs(k - 1.5) * 10); q.quadraticCurveTo(-70 + k * 50, 100, -40 + k * 40, 240); });
      const lip = q => smooth(q, [[150, 20], [130, 110], [160, 190], [150, 250], [100, 262], [80, 160], [96, 60]]);
      fill(g, COL.saffron, lip); beadLine(g, 120, 40, 140, 240, 2.6, 13);
      cut(g, q => q.ellipse(126, 160, 12, 46, .1, 0, 7));
      g.fillStyle = COL.red; g.fillRect(-140, -40, 300, 22); beadLine(g, -130, -29, 150, -29, 2.4, 10);
    });
    ink(g, 4, c);
    fill(g, COL.yellow, q => q.arc(0, -324, 10, 0, 7)); ink(g, 1.6, q => q.arc(0, -324, 10, 0, 7));
    const cloth = q => poly(q, [[-60, 250], [10, 268], [0, 300], [-50, 290]]);
    fill(g, COL.red, cloth); ink(g, 1.6, cloth);
  }, { ss: 1.6, seed: 64 });
}

// ———————— Plaques with cut-out Devanagari ————————
export function plaque(w, h, lines, seed = 0) {
  return piece([-w / 2 - 30, -h / 2 - 30, w / 2 + 30, h / 2 + 30], g => {
    const outer = q => { const r = 26; q.moveTo(-w / 2 + r, -h / 2); q.lineTo(w / 2 - r, -h / 2); q.quadraticCurveTo(w / 2 + 14, -h / 2 - 14, w / 2, -h / 2 + r); q.lineTo(w / 2, h / 2 - r); q.quadraticCurveTo(w / 2 + 14, h / 2 + 14, w / 2 - r, h / 2); q.lineTo(-w / 2 + r, h / 2); q.quadraticCurveTo(-w / 2 - 14, h / 2 + 14, -w / 2, h / 2 - r); q.lineTo(-w / 2, -h / 2 + r); q.quadraticCurveTo(-w / 2 - 14, -h / 2 - 14, -w / 2 + r, -h / 2); q.closePath(); };
    fill(g, '#3a1a10', outer);
    const band = q => { outer(q); q.rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52); };
    fill(g, COL.red, band);
    within(g, band, () => { meander(g, -w / 2 + 30, -h / 2 + 20, w / 2 - 30, 5, 1.6); meander(g, -w / 2 + 30, h / 2 - 7, w / 2 - 30, 5, 1.6); for (let y = -h / 2 + 40; y < h / 2 - 30; y += 22) { coin(g, -w / 2 + 13, y, 6); coin(g, w / 2 - 13, y, 6); } });
    for (const [x, y] of [[-w / 2 + 13, -h / 2 + 13], [w / 2 - 13, -h / 2 + 13], [-w / 2 + 13, h / 2 - 13], [w / 2 - 13, h / 2 - 13]]) { fill(g, COL.green, q => q.arc(x, y, 20, 0, 7)); cloud(g, x, y, 12, 0, 2, 1); ink(g, 2, q => q.arc(x, y, 20, 0, 7)); }
    ink(g, 2.5, outer); ink(g, 1.8, q => q.rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52));
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const L of lines) { g.font = L.font; g.fillText(L.text, L.x || 0, L.y); }
    g.restore();
    // lotus seal
    if (seed) { const sx = -w / 2 + 50, sy = -h / 2 + 46; fill(g, '#b3261b', q => q.arc(sx + 26, sy + 26, 28, 0, 7)); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; cut(g, q => q.ellipse(sx + 26 + Math.cos(a) * 13, sy + 26 + Math.sin(a) * 13, 8, 3.6, a, 0, 7)); } cut(g, q => q.arc(sx + 26, sy + 26, 5, 0, 7)); }
  }, { ss: 2, seed: 70 + seed });
}


// ———————— Front layer: storyteller's placard (subtitles) ————————
export function drawPlacard(g, text, a = 1, slide = 0, W = 1080, H = 1920) {
  if (!text || a <= 0) return null;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a;
  const FS = 54, font = `600 ${FS}px "Noto Serif Gujarati"`; g.font = font;
  // wrap to ≤ 860 px, balanced lines
  const words = text.split(' '), maxW = 860; let lines = [text];
  if (g.measureText(text).width > maxW) {
    const n = Math.ceil(g.measureText(text).width / maxW);
    if (n <= 2) {
      let best = null;
      for (let i = 1; i < words.length; i++) { const a1 = words.slice(0, i).join(' '), b1 = words.slice(i).join(' '); const w = Math.max(g.measureText(a1).width, g.measureText(b1).width); if (!best || w < best[0]) best = [w, [a1, b1]]; }
      lines = best[1];
    }
    if (n > 2 || Math.max(...lines.map(l => g.measureText(l).width)) > maxW) {   // balanced greedy into 3 lines
      const target = g.measureText(text).width / 3; lines = []; let cur = '';
      for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (cur && g.measureText(nx).width > Math.min(maxW, target * 1.12) && lines.length < 2) { lines.push(cur); cur = w; } else cur = nx; }
      lines.push(cur);
    }
  }
  const tw = Math.max(...lines.map(l => g.measureText(l).width)), lh = FS * 1.42;
  const seal = 50, padL = 24, padR = 40, gap = 22, w = padL + seal + gap + tw + padR, h = lines.length * lh + 34;
  const x = W / 2 - w / 2, y = H - 300 - h + slide * 18;
  g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.shadowOffsetY = 4;
  const gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, 'rgba(46,22,14,.93)'); gr.addColorStop(.5, 'rgba(30,14,9,.93)'); gr.addColorStop(1, 'rgba(22,10,7,.93)');
  g.fillStyle = gr; rr(g, x, y, w, h, 8); g.fill(); g.shadowColor = 'transparent';
  g.strokeStyle = 'rgba(168,129,63,.8)'; g.lineWidth = 1.6; rr(g, x + 7, y + 7, w - 14, h - 14, 4); g.stroke();
  const sx = x + padL, sy = y + (h - seal) / 2;
  g.fillStyle = '#b3261b'; rr(g, sx, sy, seal, seal, 5); g.fill();
  g.strokeStyle = 'rgba(255,220,190,.55)'; g.lineWidth = 1.2; rr(g, sx + 4, sy + 4, seal - 8, seal - 8, 2); g.stroke();
  g.font = '400 30px "Kumar One"'; g.fillStyle = '#f6dcc0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('કથા', sx + seal / 2, sy + seal / 2 + 2);
  g.font = font; g.fillStyle = '#f3e2bf'; g.textAlign = 'left'; g.textBaseline = 'middle';
  lines.forEach((l, i) => g.fillText(l, sx + seal + gap, y + 17 + lh * (i + .5) + 2));
  g.restore();
  return [x, y, x + w, y + h];
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

// ———————— Front layer: stage frame around cloth rect R=[x0,y0,x1,y1] (world) + brass diyas + audience ————————
export function drawStage(g, Cam, R, spill = 1, t = 0, diyas = 0) {
  const [x0, y0, x1, y1] = R, Wd = x1 - x0;
  g.save(); g.setTransform(Cam[0], Cam[1], Cam[2], Cam[3], Cam[4], Cam[5]);
  const lac = '#2a0d08', lac2 = '#46140c', gold = '#8a6430';
  g.fillStyle = lac; g.beginPath(); g.rect(x0 - 2000, y0 - 2000, Wd + 4000, (y1 - y0) + 4000); g.rect(x0, y0, Wd, y1 - y0); g.fill('evenodd');
  // torana lintel: scalloped band
  g.fillStyle = lac2; g.fillRect(x0 - 60, y0 - 240, Wd + 120, 200);
  g.strokeStyle = gold; g.lineWidth = 4;
  g.beginPath(); for (let k = 0; k <= 12; k++) { const x = x0 + k * Wd / 12; g.moveTo(x - Wd / 24, y0 - 40); g.quadraticCurveTo(x, y0 - 110, x + Wd / 24, y0 - 40); } g.stroke();
  for (let x = x0; x < x1; x += 90) { g.beginPath(); g.arc(x + 45, y0 - 170, 26, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(x0 - 60, y0 - 240); g.lineTo(x1 + 60, y0 - 240); g.moveTo(x0 - 60, y0 - 40); g.lineTo(x1 + 60, y0 - 40); g.stroke();
  for (const px of [x0 - 160, x1]) { const gr = g.createLinearGradient(px, 0, px + 160, 0); gr.addColorStop(0, '#1a0806'); gr.addColorStop(.5, '#3e110a'); gr.addColorStop(1, '#1a0806'); g.fillStyle = gr; g.fillRect(px, y0 - 240, 160, (y1 - y0) + 600); g.strokeStyle = gold; g.lineWidth = 3; g.strokeRect(px + 22, y0 + 60, 116, (y1 - y0) - 120); }
  g.fillStyle = '#5a170d'; g.fillRect(x0 - 160, y1, Wd + 320, 60); g.strokeStyle = gold; g.beginPath(); g.moveTo(x0 - 160, y1 + 60); g.lineTo(x1 + 160, y1 + 60); g.stroke();
  g.globalCompositeOperation = 'lighter';
  const sp = (a, b, c, d, gx0, gy0, gx1, gy1) => { const gr = g.createLinearGradient(gx0, gy0, gx1, gy1); gr.addColorStop(0, `rgba(255,170,90,${.32 * spill})`); gr.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = gr; g.fillRect(a, b, c - a, d - b); };
  sp(x0, y0 - 90, x1, y0, 0, y0, 0, y0 - 90); sp(x0, y1, x1, y1 + 90, 0, y1, 0, y1 + 90); sp(x0 - 120, y0, x0, y1, x0, 0, x0 - 120, 0); sp(x1, y0, x1 + 120, y1, x1, 0, x1 + 120, 0);
  g.restore();
  // brass diyas on the stage lip (flames additive)
  if (diyas > 0) {
    const n = 7;
    for (let i = 0; i < n; i++) {
      const wx = x0 + (i + .5) * Wd / n, wy = y1 + 30, p = ap(Cam, wx, wy), k = Math.hypot(Cam[0], Cam[1]);
      const lit = Math.max(0, Math.min(1, diyas * n - i));
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = '#6a4a1c'; g.beginPath(); g.ellipse(p[0], p[1], 30 * k, 12 * k, 0, 0, Math.PI); g.fill();
      if (lit > 0) {
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = lit;
        const f = 1 + .1 * Math.sin(t * 29 + i * 3) + .06 * vnoise(t * 8 + i);
        let gr = g.createRadialGradient(p[0], p[1] - 22 * k, 0, p[0], p[1] - 22 * k, 160 * k); gr.addColorStop(0, 'rgba(255,190,110,.5)'); gr.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = gr; g.fillRect(p[0] - 160 * k, p[1] - 180 * k, 320 * k, 320 * k);
        g.beginPath(); g.moveTo(p[0] - 7 * k, p[1] - 4 * k); g.quadraticCurveTo(p[0] - 9 * k, p[1] - 22 * k * f, p[0], p[1] - 44 * k * f); g.quadraticCurveTo(p[0] + 9 * k, p[1] - 22 * k * f, p[0] + 7 * k, p[1] - 4 * k); g.closePath();
        gr = g.createLinearGradient(0, p[1], 0, p[1] - 44 * k); gr.addColorStop(0, 'rgba(120,150,255,.8)'); gr.addColorStop(.2, 'rgba(255,240,200,1)'); gr.addColorStop(.7, 'rgba(255,190,90,.95)'); gr.addColorStop(1, 'rgba(255,120,40,.2)'); g.fillStyle = gr; g.fill();
      }
      g.restore();
    }
  }
}
export function drawAudience(g, a, t, W = 1080, H = 1920) {
  if (a <= 0) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = '#080404'; g.filter = 'blur(4px)';
  const heads = [[120, 1830, 100, 1], [400, 1860, 115, 0], [700, 1840, 100, 1], [980, 1870, 110, 0]];
  heads.forEach(([x, y, r, bun], i) => { const bob = Math.sin(t * 1.3 + i * 2) * 3; g.beginPath(); g.ellipse(x, y + bob, r * .78, r, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x, y + r * 1.25 + bob, r * 1.8, r * .9, 0, 0, 7); g.fill(); if (bun) { g.beginPath(); g.arc(x + r * .1, y - r * .95 + bob, r * .32, 0, 7); g.fill(); } });
  g.restore();
}
