// Indian leather shadow puppets (jointed, translucent dyed hide). One rig, many characters.
// Side view facing right. Units = cloth px at camera 1×. Origin = waist centre. Rotations in radians, + = clockwise.
import { piece, drawPiece, fill, cut, cutLine, ink, within, smooth, poly, scalesOpen, lattice, coin, cloud, beads, beadLine, plum, meander, rivet, DYE } from './carve.js';

export const COL = {
  ...DYE,
  indigo: '#2d4f9a', blueSkin: '#5f86c9', peacock: '#1f7a72', saffron: '#e08a1e', cream: '#f2e2b8',
  dark: '#6e3b1e', beard: '#f1e8d2', grey: '#b9ab94', maroon: '#7a1c18'
};
const HK = 1.22;                                  // head enlarged (Indian puppets: big head + tall crown)
export const J = { neck: [6, -154], shB: [-16, -134], shF: [18, -130], rod: [4, -146], elbow: [0, 76], wrist: [0, 68] };
const UA = 76, FA = 68, HANDR = 16;

// ———————————————— Head ————————————————
// Face profile facing right, neck pivot at (0,0)
const FACE = [[12, 2], [16, -10], [22, -15], [25, -21], [23, -24], [27, -27], [26, -31], [30, -34], [38, -40], [33, -44], [27, -49], [25, -58], [23, -67], [16, -80]];
const SKULL = [[16, -80], [2, -86], [-12, -80], [-20, -64], [-22, -44], [-16, -22], [-6, -6], [0, 2]];
function head(spec, seed) {
  const K = HK;
  return piece([-90 * K, -370 * K, 70 * K, 60 * K], g => {
    g.scale(K, K);
    // Long hair falling behind (ink, carved strands)
    if (spec.hair !== 'none') {
      const hair = q => smooth(q, [[-6, -84], [-24, -72], [-34, -40], [-40, -2], [-46, 26], [-36, 34], [-24, 20], [-18, -10], [-10, -30], [-4, -56]]);
      fill(g, spec.hairCol || DYE.ink, hair);
      within(g, hair, () => { for (let k = 0; k < 6; k++) cutLine(g, .9, q => { q.moveTo(-10 - k * 4, -70); q.quadraticCurveTo(-30 - k * 2, -30, -34 - k, 22); }); });
    }
    // Beard (Bhishma white, Drona grey): one carved piece under the jaw
    if (spec.beard) {
      const bd = q => smooth(q, [[24, -22], [26, -12], [20, 12], [10, 40], [-2, 52], [-8, 30], [-10, 6], [-8, -16], [4, -30], [16, -30]]);
      fill(g, spec.beard, bd);
      within(g, bd, () => { for (let k = 0; k < 7; k++) cutLine(g, 1, q => { q.moveTo(18 - k * 4, -22 + k); q.quadraticCurveTo(12 - k * 3, 10, 2 - k * 2, 44 - k * 2); }); });
      ink(g, 1.4, bd);
    }
    // Face: open-cut (sympathetic) = outline + features as strips; solid = dyed
    const face = q => poly(q, FACE.concat(SKULL));
    if (spec.face === 'solid') { fill(g, spec.skin, face); }
    else if (spec.tint) { g.save(); g.globalAlpha = .38; fill(g, spec.tint, face); g.restore(); }
    ink(g, 2.4, q => poly(q, FACE, false));
    ink(g, 2.2, q => poly(q, SKULL, false));
    // Eye: long almond (blind king: a closed line)
    if (spec.blind) ink(g, 1.8, q => { q.moveTo(6, -51); q.quadraticCurveTo(14, -47, 22, -51); });
    else {
      const eye = q => { q.moveTo(4, -51); q.quadraticCurveTo(13, -58, 23, -51); q.quadraticCurveTo(13, -46, 4, -51); };
      ink(g, 1.6, eye); g.beginPath(); g.arc(15, -51.5, 2.4, 0, 7); g.fillStyle = DYE.ink; g.fill();
      ink(g, 1.2, q => { q.moveTo(23, -51); q.lineTo(28, -53); });
    }
    ink(g, 1.5, q => { q.moveTo(2, -60); q.quadraticCurveTo(14, -66, 25, -60); });                 // brow
    ink(g, 1.3, q => { q.moveTo(26, -31); q.quadraticCurveTo(22, -28, 18, -29); });                // mouth line
    if (spec.tilak) { fill(g, spec.tilak, q => { q.moveTo(20, -64); q.lineTo(23, -76); q.lineTo(25, -76); q.lineTo(22, -64); q.closePath(); }); }
    // Earring (kundal)
    fill(g, COL.yellow, q => { q.arc(-2, -30, 6.5, 0, 7); }); cut(g, q => q.arc(-2, -30, 3, 0, 7)); ink(g, 1.2, q => q.arc(-2, -30, 6.5, 0, 7));
    crown(g, spec);
  }, { seed });
}
function crown(g, spec) {
  const C = spec.crown;
  if (C === 'mukut' || C === 'kirit' || C === 'king') {
    const tall = C === 'mukut' ? 135 : C === 'kirit' ? 108 : 70, lean = C === 'mukut' ? -12 : C === 'kirit' ? -6 : 0;
    const c1 = spec.crownCol || COL.yellow, c2 = spec.crownCol2 || COL.red;
    // ear fan (karna-phool) behind the ear
    const fan = q => { q.moveTo(-8, -70); for (let k = 0; k <= 8; k++) { const a = Math.PI * (.55 + k * .11); q.lineTo(-8 + Math.cos(a) * 32, -70 - Math.sin(a) * 28); } q.closePath(); };
    fill(g, c2, fan); within(g, fan, () => { for (let k = 0; k < 8; k++) { const a = Math.PI * (.6 + k * .11); cutLine(g, 1.6, q => { q.moveTo(-8 + Math.cos(a) * 10, -70 - Math.sin(a) * 9); q.lineTo(-8 + Math.cos(a) * 26, -70 - Math.sin(a) * 23); }); } }); ink(g, 1.4, fan);
    const base = q => poly(q, [[26, -72], [28, -92], [-24, -94], [-26, -74]]);
    fill(g, c1, base); within(g, base, () => { for (let x = -20; x < 24; x += 9) coin(g, x, -83, 3.4); }); ink(g, 1.6, base);
    const y0 = -94, top = y0 - tall;
    let body;
    if (C === 'king') body = q => poly(q, [[28, y0], [30, top + 10], [18, top + 26], [8, top - 6], [-4, top + 24], [-16, top - 8], [-26, top + 22], [-30, y0]]);
    else body = q => smooth(q, [[27, y0], [24, y0 - tall * .3], [16, y0 - tall * .62], [6 + lean * .6, y0 - tall * .86], [lean, top], [lean - 8, y0 - tall * .86], [-14 + lean * .3, y0 - tall * .62], [-22, y0 - tall * .3], [-26, y0]]);
    fill(g, c1, body);
    within(g, body, () => {
      const nb = C === 'king' ? 2 : 4;
      for (let i = 1; i <= nb; i++) { const y = y0 - tall * i / (nb + .6); g.fillStyle = c2; g.fillRect(-40, y - 5, 80, 10); beadLine(g, -36, y, 36, y, 1.6, 5.5); }
      lattice(g, -34, top, 34, y0, 9, 1.7);
    });
    ink(g, 1.8, body);
    // finial: lotus bud + jewel
    const fy = top, fx = lean;
    const bud = q => smooth(q, [[fx, fy - 26], [fx + 8, fy - 10], [fx + 6, fy + 2], [fx - 6, fy + 2], [fx - 8, fy - 10]]);
    if (C !== 'king') { fill(g, c2, bud); cutLine(g, 1, q => { q.moveTo(fx, fy - 20); q.lineTo(fx, fy - 2); }); ink(g, 1.3, bud); }
    fill(g, c2, q => q.arc(8, -84 + 0, 0.01, 0, 7));
    fill(g, COL.red, q => q.ellipse(4, y0 - 14, 6, 8, 0, 0, 7)); cut(g, q => q.ellipse(4, y0 - 14, 2.4, 3.4, 0, 0, 7)); ink(g, 1.2, q => q.ellipse(4, y0 - 14, 6, 8, 0, 0, 7));
    if (C === 'mukut') {                       // peacock feather tucked at the back of the crown
      const sx = -18, sy = y0 - tall * .55;
      ink(g, 2.4, q => { q.moveTo(sx, sy); q.quadraticCurveTo(sx - 14, sy - 24, sx - 22, sy - 44); }, DYE.brown);
      const ex = sx - 26, ey = sy - 62;
      const fe = q => q.ellipse(ex, ey, 14, 26, -.45, 0, 7);
      fill(g, COL.peacock, fe);
      within(g, fe, () => { for (let k = 0; k < 11; k++) cutLine(g, .9, q => { const a = -2.6 + k * .48; q.moveTo(ex + Math.cos(a) * 8, ey + Math.sin(a) * 14); q.lineTo(ex + Math.cos(a) * 16, ey + Math.sin(a) * 30); }); });
      fill(g, COL.indigo, q => q.ellipse(ex - 1, ey - 6, 8, 12, -.25, 0, 7));
      fill(g, COL.yellow, q => q.ellipse(ex - 1.5, ey - 7, 4, 6, -.25, 0, 7));
      cut(g, q => q.ellipse(ex - 2, ey - 7.5, 1.8, 2.8, -.25, 0, 7));
      ink(g, 1.3, fe);
    }
  } else if (C === 'turban') {
    const tb = q => smooth(q, [[24, -70], [28, -88], [16, -108], [-6, -114], [-26, -100], [-28, -80], [-18, -70]]);
    fill(g, spec.crownCol || COL.green, tb);
    within(g, tb, () => { for (let k = 0; k < 6; k++) cutLine(g, 2, q => { q.moveTo(-30, -76 - k * 7); q.quadraticCurveTo(0, -84 - k * 7, 30, -96 - k * 3); }); });
    ink(g, 1.6, tb);
    fill(g, COL.yellow, q => q.arc(18, -92, 7, 0, 7)); cut(g, q => q.arc(18, -92, 3, 0, 7)); ink(g, 1.2, q => q.arc(18, -92, 7, 0, 7));
    ink(g, 2, q => { q.moveTo(16, -98); q.quadraticCurveTo(10, -120, -4, -132); }, COL.red);
  } else if (C === 'diadem') {                 // Bhishma: white hair + simple diadem
    const hr = q => smooth(q, [[16, -80], [0, -96], [-18, -88], [-26, -66], [-12, -74]]);
    fill(g, COL.beard, hr); ink(g, 1.3, hr);
    const band = q => poly(q, [[22, -74], [24, -86], [-22, -88], [-24, -76]]);
    fill(g, COL.yellow, band); within(g, band, () => { for (let x = -18; x < 22; x += 8) coin(g, x, -81, 3); }); ink(g, 1.4, band);
    fill(g, COL.red, q => { q.moveTo(-4, -86); q.lineTo(2, -112); q.lineTo(8, -86); q.closePath(); }); ink(g, 1.2, q => { q.moveTo(-4, -86); q.lineTo(2, -112); q.lineTo(8, -86); });
  } else if (C === 'jata') {                   // Drona: topknot
    const bun = q => smooth(q, [[10, -80], [8, -104], [-4, -118], [-18, -108], [-20, -86], [-8, -80]]);
    fill(g, spec.hairCol || COL.grey, bun); within(g, bun, () => { for (let k = 0; k < 4; k++) cutLine(g, 1.2, q => { q.moveTo(-16, -90 - k * 6); q.quadraticCurveTo(-4, -96 - k * 6, 6, -88 - k * 6); }); }); ink(g, 1.4, bun);
    fill(g, COL.saffron, q => poly(q, [[16, -78], [18, -86], [-20, -86], [-20, -78]])); ink(g, 1.2, q => poly(q, [[16, -78], [18, -86], [-20, -86], [-20, -78]]));
  } else if (C === 'helmet') {                 // soldiers
    const hm = q => smooth(q, [[24, -64], [20, -92], [0, -104], [-20, -94], [-24, -66]]);
    fill(g, spec.crownCol || COL.red, hm); within(g, hm, () => scalesOpen(g, -26, -100, 26, -66, 5)); ink(g, 1.4, hm);
    ink(g, 2, q => { q.moveTo(0, -104); q.lineTo(-4, -124); }, DYE.ink);
  }
}
// ———————————————— Body pieces ————————————————
function torso(spec, seed) {
  const body = q => smooth(q, [[-30, 4], [-36, -50], [-40, -100], [-34, -134], [-14, -152], [12, -156], [32, -144], [44, -118], [48, -88], [40, -50], [34, -18], [32, 4]]);
  return piece([-54, -172, 62, 14], g => {
    if (spec.armour) {
      fill(g, spec.armour, body);
      within(g, body, () => { scalesOpen(g, -34, -120, 42, -20, 6.5); });
      ink(g, 2.4, q => { q.moveTo(-30, -64); q.quadraticCurveTo(4, -56, 40, -66); });
    } else {
      fill(g, spec.skin, body);
      within(g, body, () => { cutLine(g, 1.1, q => { q.moveTo(28, -112); q.quadraticCurveTo(14, -100, 2, -104); }); cutLine(g, 1, q => { q.moveTo(30, -60); q.quadraticCurveTo(20, -52, 8, -58); }); });
    }
    // Sacred thread / sash across the chest
    const sash = q => poly(q, [[-24, -138], [-14, -142], [34, -18], [24, -14]]);
    fill(g, spec.sash || COL.yellow, sash); within(g, sash, () => beadLine(g, -18, -136, 28, -18, 1.4, 6)); ink(g, 1.3, sash);
    // Necklace (mala): rows of beads, garland for Krishna
    const mala = q => { q.moveTo(-14, -146); q.quadraticCurveTo(10, -96, 36, -126); q.lineTo(32, -132); q.quadraticCurveTo(10, -108, -10, -150); q.closePath(); };
    fill(g, spec.mala || COL.yellow, mala); within(g, mala, () => { for (let k = 0; k < 9; k++) { const u = k / 8, x = (1 - u) * (1 - u) * -12 + 2 * (1 - u) * u * 10 + u * u * 34, y = (1 - u) * (1 - u) * -148 + 2 * (1 - u) * u * -102 + u * u * -129; plum(g, x, y, 2.4); } }); ink(g, 1.2, mala);
    if (spec.garland) {
      const gl = q => { q.moveTo(-20, -140); q.quadraticCurveTo(6, -10, 38, -110); q.lineTo(33, -116); q.quadraticCurveTo(6, -30, -14, -144); q.closePath(); };
      fill(g, spec.garland, gl); within(g, gl, () => { for (let k = 0; k < 14; k++) { const u = k / 13; const x = (1 - u) * (1 - u) * -17 + 2 * (1 - u) * u * 6 + u * u * 35, y = (1 - u) * (1 - u) * -142 + 2 * (1 - u) * u * -20 + u * u * -113; plum(g, x, y, 2.6); } }); ink(g, 1.2, gl);
    }
    // Waist band (kamarbandh) with coin holes
    const belt = q => poly(q, [[-28, -14], [31, -16], [29, 5], [-26, 5]]);
    fill(g, spec.belt || COL.yellow, belt); within(g, belt, () => { for (let x = -22; x < 26; x += 9) coin(g, x, -5, 3.4); }); ink(g, 1.5, belt);
    ink(g, 2.3, body);
  }, { seed });
}
function dhoti(spec, seed) {
  return piece([-60, -8, 70, 250], g => {
    const L = spec.short ? 92 : spec.long ? 236 : 200;
    const d = q => smooth(q, [[-30, -4], [30, -4], [42, 60], [50, L - 30], [46, L], [-40, L], [-46, L - 40], [-40, 60]]);
    fill(g, spec.dhoti || COL.yellow, d);
    within(g, d, () => {
      for (let k = 0; k < 7; k++) cutLine(g, 2.2, q => { const x = -30 + k * 11; q.moveTo(x, 16); q.quadraticCurveTo(x + 4, L * .55, x + 2 + k, L - 10); });
      g.fillStyle = spec.border || COL.red; g.fillRect(-60, L - 22, 130, 24);
      meander(g, -46, L - 6, 50, 5, 1.6);
    });
    ink(g, 1.8, d);
    // Front fold (pleated pallu)
    const fold = q => smooth(q, [[4, -2], [18, -2], [24, 80], [14, 150], [2, 120], [-2, 60]]);
    fill(g, spec.border || COL.red, fold); within(g, fold, () => { for (let y = 12; y < 140; y += 12) coin(g, 12, y, 3.2); }); ink(g, 1.5, fold);
    // Feet with anklets
    const ft = q => smooth(q, [[-14, L - 2], [10, L - 2], [14, L + 6], [40, L + 10], [42, L + 16], [-16, L + 16]]);
    fill(g, spec.skin, ft); ink(g, 1.4, ft);
    beadLine(g, -12, L + 2, 10, L + 2, 1.5, 4.5);
  }, { seed });
}
function upperArm(spec, seed) {
  return piece([-22, -18, 22, 90], g => {
    const a = q => smooth(q, [[-15, -8], [15, -8], [12, 70], [-11, 70]]);
    fill(g, spec.armSkin || spec.skin, a);
    fill(g, spec.armSkin || spec.skin, q => q.arc(0, 76, 11, 0, 7));
    const band = q => poly(q, [[-13, 18], [13, 16], [12, 28], [-12, 30]]);
    fill(g, COL.yellow, band); within(g, band, () => beadLine(g, -10, 23, 10, 22, 1.5, 4)); ink(g, 1.3, band);
    fill(g, COL.red, q => { q.moveTo(0, 16); q.lineTo(5, 8); q.lineTo(-5, 8); q.closePath(); });
    ink(g, 1.6, a);
  }, { seed });
}
function foreArm(spec, seed) {
  return piece([-16, -14, 16, 74], g => {
    fill(g, spec.armSkin || spec.skin, q => q.arc(0, 0, 11, 0, 7));
    const f = q => smooth(q, [[-12, -2], [12, -2], [9, 66], [-8, 66]]);
    fill(g, spec.armSkin || spec.skin, f);
    for (const y of [52, 58, 64]) { const b = q => poly(q, [[-9, y - 2.5], [9, y - 2.5], [9, y + 2.5], [-9, y + 2.5]]); fill(g, COL.yellow, b); ink(g, .9, b); }
    ink(g, 1.5, f);
  }, { seed });
}
function hand(spec, kind, seed) {
  return piece([-16, -6, 20, 30], g => {
    const f = kind === 'grip'
      ? q => smooth(q, [[-8, -1], [8, -1], [12, 8], [12, 19], [5, 24], [-6, 23], [-10, 12]])
      : q => smooth(q, [[-8, -1], [8, -1], [14, 6], [18, 14], [12, 16], [10, 24], [0, 25], [-8, 16]]);
    fill(g, spec.armSkin || spec.skin, f);
    if (kind === 'grip') { cut(g, q => q.ellipse(1.5, 13, 3, 4, 0, 0, 7)); for (const y of [9, 14, 19]) cutLine(g, .8, q => { q.moveTo(6, y); q.lineTo(11, y + .5); }); }
    else { cutLine(g, .8, q => { q.moveTo(4, 8); q.quadraticCurveTo(10, 12, 10, 18); }); }
    ink(g, 1.5, f);
  }, { seed });
}
const CACHE = new Map();
export function makeFigure(name, spec) {
  if (CACHE.has(name)) return CACHE.get(name);
  const s = name.length * 7;
  const F = { spec, head: head(spec, s + 1), torso: torso(spec, s + 2), dhoti: dhoti(spec, s + 3), dhotiS: dhoti({ ...spec, short: true }, s + 9), ua: upperArm(spec, s + 4), fa: foreArm(spec, s + 5), grip: hand(spec, 'grip', s + 6), open: hand(spec, 'open', s + 7) };
  if (spec.headB) F.headB = head({ ...spec, ...spec.headB }, s + 8);
  CACHE.set(name, F); return F;
}

// ———————————————— Matrices ————————————————
export const mul = (A, B) => [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
export const Tr = (x, y) => [1, 0, 0, 1, x, y];
export const Ro = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, -s, c, 0, 0]; };
export const Sc = (kx, ky = kx) => [kx, 0, 0, ky, 0, 0];
export const ap = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
const set = (g, M) => g.setTransform(M[0], M[1], M[2], M[3], M[4], M[5]);

function ik(s, p, bend) {
  const L1 = UA, L2 = FA + HANDR; let dx = p[0] - s[0], dy = p[1] - s[1], d = Math.hypot(dx, dy);
  d = Math.max(Math.abs(L1 - L2) + 1, Math.min(L1 + L2 - .3, d));
  const phi = Math.atan2(dy, dx), al = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
  const a1 = phi + bend * al, e = [s[0] + Math.cos(a1) * L1, s[1] + Math.sin(a1) * L1];
  const a2 = Math.atan2(p[1] - e[1], p[0] - e[0]);
  return [a1 - Math.PI / 2, a2 - Math.PI / 2];
}

// Gandiva bow in world coords: grip G, forward f, up u
export function drawBow(g, K, G, f, u, draw = 0, alpha = 1) {
  set(g, [1, 0, 0, 1, 0, 0]); g.save(); g.globalAlpha = alpha;
  const Lh = 150 * K, pt = s => { const bend = -(0.22 + .2 * draw) * Lh * s * s, rec = .5 * Lh * Math.max(0, Math.abs(s) - .82) ** 2 * 6; return [G[0] + u[0] * s * Lh + f[0] * (bend + rec), G[1] + u[1] * s * Lh + f[1] * (bend + rec)]; };
  const top = pt(-1), bot = pt(1);
  g.beginPath(); g.moveTo(...top); g.lineTo(...bot); g.strokeStyle = '#3b2616'; g.lineWidth = 1.4 * K; g.stroke();
  const N = 36, Lp = [], Rp = [];
  for (let i = 0; i <= N; i++) { const s = -1 + 2 * i / N, p = pt(s), q = pt(Math.min(1, s + .02)), o = pt(Math.max(-1, s - .02)); const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1, w = (5 - 2.6 * Math.abs(s)) * K; Lp.push([p[0] - dy / l * w, p[1] + dx / l * w]); Rp.push([p[0] + dy / l * w, p[1] - dx / l * w]); }
  g.beginPath(); g.moveTo(...Lp[0]); for (const p of Lp) g.lineTo(...p); for (let i = N; i >= 0; i--) g.lineTo(...Rp[i]); g.closePath();
  g.fillStyle = DYE.brown; g.fill(); g.strokeStyle = DYE.ink; g.lineWidth = 1.2 * K; g.stroke();
  for (const s of [-.7, -.45, -.12, .12, .45, .7]) { const i = Math.round((s + 1) / 2 * N); g.beginPath(); g.moveTo(...Lp[i]); g.lineTo(...Rp[i]); g.strokeStyle = s * s < .05 ? COL.red : COL.yellow; g.lineWidth = 3 * K; g.stroke(); }
  // carved tips
  for (const p of [top, bot]) { g.beginPath(); g.arc(p[0], p[1], 5 * K, 0, 7); g.fillStyle = COL.yellow; g.fill(); g.strokeStyle = DYE.ink; g.lineWidth = K; g.stroke(); }
  g.restore();
}

// pose: {x, y, rot, head, flip (1 right / -1 left), handB:[dx,dy] target rel. shoulder (bow/back hand), handF, bendB, bendF, hB, hF,
//        bow: {on, slip (0..1), alpha}, headAlt (use the alternate head piece), noLegs (hide dhoti)}
export const REST = { x: 0, y: 0, rot: 0, head: 0, flip: 1, handB: [30, 120], handF: [-10, 128], bendB: 1, bendF: 1, hB: 0, hF: 0 };
export function drawFigure(g, Cam, F, pose, opt = {}) {
  const p = { ...REST, ...pose }, sc = p.scale || 1;
  const MW = mul(Tr(p.x, p.y), mul(Sc(p.flip * sc, sc), Ro(p.rot)));
  const W = mul(Cam, MW);
  const sB = ap(MW, ...J.shB), sF = ap(MW, ...J.shF);
  const toW = (s, d) => ap(MW, J[s][0] + d[0], J[s][1] + d[1]);
  const pB = toW('shB', p.handB), pF = toW('shF', p.handF);
  // IK in figure-local space (handles flip by solving before the flip matrix)
  const L = (s, d) => [J[s][0] + d[0], J[s][1] + d[1]];
  const [aB1, aB2] = ik(J.shB, L('shB', p.handB), p.bendB);
  const [aF1, aF2] = ik(J.shF, L('shF', p.handF), p.bendF);
  const armM = (sh, a1, a2, hA) => {
    const Mu = mul(W, mul(Tr(...J[sh]), Ro(a1)));
    const Mf = mul(Mu, mul(Tr(...J.elbow), Ro(a2 - a1)));
    const Mh = mul(Mf, mul(Tr(...J.wrist), Ro(hA || 0)));
    return [Mu, Mf, Mh];
  };
  const [MuB, MfB, MhB] = armM('shB', aB1, aB2, p.hB);
  const [MuF, MfF, MhF] = armM('shF', aF1, aF2, p.hF);
  const Mhead = mul(W, mul(Tr(...J.neck), mul(Ro(p.head), Sc(p.headFlip ? -1 : 1, 1))));
  const dp = (M, pc) => { set(g, M); drawPiece(g, pc); };
  g.save(); g.globalCompositeOperation = 'multiply'; if (opt.alpha != null) g.globalAlpha = opt.alpha;
  if (opt.blur) g.filter = `blur(${opt.blur}px)`;
  const camK = Math.hypot(Cam[0], Cam[1]) * sc;
  // back arm → bow → dhoti → torso → head → front arm
  dp(MuB, F.ua); dp(MfB, F.fa);
  let bowInfo = null;
  if (opt.armsOnly) { dp(MhB, F.grip); dp(MuF, F.ua); dp(MfF, F.fa); dp(MhF, p.fGrip ? F.grip : F.open); g.restore(); return { rods: [], Mhead, MhB, MhF, W }; }
  if (p.bow && p.bow.on) {
    const G0 = ap(MhB, 1.5, 13), f0 = ap(MhB, 1.5, 14); let f = [f0[0] - G0[0], f0[1] - G0[1]]; const fl = Math.hypot(...f); f = [f[0] / fl, f[1] / fl];
    let u = [f[1], -f[0]];
    // slipping: the bow slides down through the hand and tilts
    const sl = p.bow.slip || 0, ang = sl * .9 * p.flip;
    const c = Math.cos(ang), s = Math.sin(ang); u = [u[0] * c - u[1] * s, u[0] * s + u[1] * c]; f = [f[0] * c - f[1] * s, f[0] * s + f[1] * c];
    const G = p.bow.at || [G0[0] - u[0] * sl * 110 * camK, G0[1] - u[1] * sl * 110 * camK];
    if (p.bow.at) { u = p.bow.u || [0, -1]; f = [-u[1] * p.flip, u[0] * p.flip]; }
    drawBow(g, camK, G, f, u, 0, p.bow.alpha ?? 1); bowInfo = { G, u };
    g.globalCompositeOperation = 'multiply';
  }
  dp(MhB, F.grip);
  if (!p.noLegs) dp(W, p.seated ? F.dhotiS : F.dhoti);
  dp(W, F.torso);
  dp(Mhead, p.headAlt && F.headB ? F.headB : F.head);
  dp(MuF, F.ua); dp(MfF, F.fa); dp(MhF, p.fGrip ? F.grip : F.open);
  g.restore();
  if (opt.rivets !== false && !opt.blur) {
    set(g, [1, 0, 0, 1, 0, 0]);
    for (const q of [ap(W, ...J.neck), ap(W, ...J.shB), ap(W, ...J.shF), ap(MuB, ...J.elbow), ap(MuF, ...J.elbow), ap(MfB, ...J.wrist), ap(MfF, ...J.wrist)]) rivet(g, q[0], q[1], 3.6 * camK);
  }
  const rods = [ap(W, ...J.rod), ap(MhB, 0, 10), ap(MhF, 0, 10)];
  return { rods, Mhead, MhB, MhF, W, bow: bowInfo };
}
export function drawRods(g, pts, ends, blur = 2.5, alpha = .6) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.filter = `blur(${blur}px)`; g.globalAlpha = alpha;
  pts.forEach((p, i) => { const e = ends[i]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(e[0], e[1]); g.strokeStyle = '#2a1a10'; g.lineWidth = i === 0 ? 4.4 : 3; g.stroke(); g.beginPath(); g.arc(p[0], p[1], i === 0 ? 4 : 3, 0, 7); g.fillStyle = '#2a1a10'; g.fill(); });
  g.restore();
}

// ———————————————— Cast ————————————————
export const CAST = {
  krishna: { skin: COL.blueSkin, armSkin: COL.blueSkin, tint: '#6d93d6', face: 'open', crown: 'mukut', crownCol: COL.yellow, crownCol2: COL.red, dhoti: COL.yellow, border: COL.red, sash: COL.red, mala: COL.yellow, garland: COL.green, belt: COL.gold, tilak: COL.red,
             headB: {} },
  arjuna: { skin: DYE.skin, face: 'open', crown: 'kirit', crownCol: COL.yellow, crownCol2: COL.red, armour: COL.red, dhoti: COL.cream, border: COL.green, sash: COL.green, mala: COL.yellow, belt: COL.yellow, tilak: COL.red },
  dhrit: { skin: '#b67a45', face: 'solid', blind: true, crown: 'king', crownCol: COL.yellow, crownCol2: COL.maroon, dhoti: COL.maroon, border: COL.yellow, sash: COL.yellow, mala: COL.yellow, belt: COL.gold, long: true, armour: COL.maroon },
  sanjaya: { skin: DYE.skin, face: 'open', crown: 'turban', crownCol: COL.green, dhoti: COL.cream, border: COL.green, sash: COL.yellow, mala: COL.yellow, belt: COL.green, long: true, tilak: COL.red },
  bhishma: { skin: DYE.skin, face: 'open', crown: 'diadem', beard: COL.beard, hairCol: COL.beard, armour: COL.gold, dhoti: COL.saffron, border: COL.maroon, sash: COL.yellow, mala: COL.yellow, belt: COL.yellow },
  drona: { skin: DYE.skin, face: 'open', crown: 'jata', beard: COL.grey, hairCol: COL.grey, armour: COL.green, dhoti: COL.saffron, border: COL.red, sash: COL.cream, mala: COL.yellow, belt: COL.red, tilak: COL.cream }
};
CAST.prince = { ...CAST.arjuna, armour: COL.indigo, crownCol2: COL.green, tilak: COL.red };
CAST.king2 = { ...CAST.dhrit, face: 'open', blind: false, skin: DYE.skin, armour: COL.red, dhoti: COL.red };
CAST.soldier = { skin: DYE.skin, face: 'open', crown: 'helmet', crownCol: COL.maroon, armour: COL.maroon, dhoti: COL.cream, border: COL.red, sash: COL.yellow, mala: COL.yellow, belt: COL.red };
CAST.friend = { ...CAST.sanjaya, crownCol: COL.saffron, armour: COL.green };
export const fig = name => makeFigure(name, CAST[name]);
