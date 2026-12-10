// Subjects for the engraved plates, one per scene, drawn from simple geometry in a 1000 x 1000 box (ground near y = 880).
// Each part: { polys, lines?, wash?: colour, tone?: 'light' | 'mid' | 'dark', style?: 'hatch' | 'contour', angle? }.
import * as B from './engine/burin.js';

const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const circ = (cx, cy, r, n = 48) => B.ellipsePts(cx, cy, r, r, 0, n);
const ell = (cx, cy, rx, ry, n = 48) => B.ellipsePts(cx, cy, rx, ry, 0, n);
const arc = (cx, cy, rx, ry, a0, a1, n = 24) => B.ellipsePts(cx, cy, rx, ry, 0, n, a0, a1);
// a rectangle with a round arch on top
const arch = (x, y, w, h) => [...arc(x + w / 2, y + w / 2, w / 2, w / 2, Math.PI, Math.PI * 2, 20), [x + w, y + h], [x, y + h]];
const dome = (cx, by, r, h = r) => [...arc(cx, by, r, h, Math.PI, Math.PI * 2, 28)];
const blob = (cx, cy, r, seed = 1, k = .14) => Array.from({ length: 60 }, (_, i) => { const a = i / 60 * Math.PI * 2, rr = r * (1 + k * Math.sin(a * 5 + seed) + k * .6 * Math.sin(a * 9 + seed * 2)); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .82]; });
const shikhara = (cx, by, w, h) => { const L = [], R = []; for (let i = 0; i <= 16; i++) { const u = i / 16, x = w / 2 * (1 - u) ** .7 * (1 - .08 * Math.sin(u * Math.PI)); L.push([cx - x, by - u * h]); R.push([cx + x, by - u * h]); } return [...L, ...R.reverse()]; };
const P = (polys, o = {}) => ({ polys: Array.isArray(polys[0][0]) ? polys : [polys], ...o });

const C = { ochre: '#c99a4a', sepia: '#8a6a48', red: '#b4503a', saffron: '#d98a3a', indigo: '#4a5a86', green: '#7f9a5a', sky: '#9ab4c4', rose: '#c98a8a', gold: '#d6ad52', stone: '#b8a88c' };

// a person: head, body (robe), optional turban / crown / beard; seated folds the robe
function person(cx, by, s = 1, o = {}) {
  const h = (o.seated ? 150 : 250) * s, parts = [];
  const body = o.seated ? [[cx - 70 * s, by], [cx - 40 * s, by - h], [cx + 40 * s, by - h], [cx + 70 * s, by]] : [[cx - 48 * s, by], [cx - 30 * s, by - h], [cx + 30 * s, by - h], [cx + 48 * s, by]];
  parts.push(P(body, { wash: o.col || C.red, angle: -.9 }));
  const hy = by - h - 30 * s; parts.push(P(circ(cx, hy, 30 * s, 32), { wash: '#d8a878', tone: 'light' }));
  if (o.hat === 'turban') parts.push(P(ell(cx, hy - 22 * s, 36 * s, 18 * s, 28), { wash: o.hatCol || C.saffron }));
  if (o.hat === 'crown') parts.push(P([[cx - 26 * s, hy - 20 * s], [cx - 30 * s, hy - 62 * s], [cx - 12 * s, hy - 44 * s], [cx, hy - 72 * s], [cx + 12 * s, hy - 44 * s], [cx + 30 * s, hy - 62 * s], [cx + 26 * s, hy - 20 * s]], { wash: C.gold }));
  if (o.hat === 'beard') parts.push(P(ell(cx, hy + 26 * s, 22 * s, 28 * s, 24), { tone: 'light' }));
  if (o.arms) for (const k of [-1, 1]) parts.push(P(rect(cx + k * (o.seated ? 60 : 40) * s - 9 * s, by - h + 20 * s, 18 * s, 110 * s), { wash: o.col || C.red }));
  return parts;
}
function tree(cx, by, s = 1, seed = 1) {
  return [P(rect(cx - 18 * s, by - 260 * s, 36 * s, 260 * s), { wash: C.sepia, angle: 1.4 }), P(blob(cx, by - 330 * s, 150 * s, seed), { wash: C.green, style: 'contour' })];
}
function house(x, by, w = 170, h = 120, col = C.ochre) {
  return [P(rect(x, by - h, w, h), { wash: col, tone: 'light' }), P([[x - 18, by - h], [x + w / 2, by - h - 85], [x + w + 18, by - h]], { wash: C.red, angle: .5 }), P(rect(x + w * .38, by - 70, w * .24, 70), { tone: 'dark' })];
}
const ground = (y = 880) => ({ polys: [], lines: [[[30, y], [970, y]], [[60, y + 22], [940, y + 22]]] });
const hills = (y = 700) => P([[0, 880], [0, y + 40], [160, y - 30], [330, y + 30], [520, y - 50], [720, y + 20], [880, y - 20], [1000, y + 30], [1000, 880]], { wash: C.green, tone: 'light', angle: .15 });
const rays = (cx, cy, r0, r1, n = 16) => ({ polys: [], lines: Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [[cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1]]; }) });
const flag = (x, y, h = 120, col = C.saffron) => [{ polys: [], lines: [[[x, y], [x, y - h]]] }, P([[x, y - h], [x + 70, y - h + 22], [x, y - h + 44]], { wash: col })];
const diya = (cx, by, s = 1) => [P(arc(cx, by - 14 * s, 40 * s, 22 * s, 0, Math.PI, 16), { wash: C.ochre }), P([[cx, by - 70 * s], [cx + 12 * s, by - 40 * s], [cx, by - 30 * s], [cx - 12 * s, by - 40 * s]], { wash: C.saffron, tone: 'light' })];
const star = (cx, cy, r) => P([[cx, cy - r], [cx + r * .25, cy - r * .25], [cx + r, cy], [cx + r * .25, cy + r * .25], [cx, cy + r], [cx - r * .25, cy + r * .25], [cx - r, cy], [cx - r * .25, cy - r * .25]], { tone: 'light' });

export const SUBJECTS = {
  title: () => [P(circ(500, 520, 250, 72), { style: 'contour', wash: C.gold, tone: 'light' }), rays(500, 520, 270, 360, 24), P(circ(500, 520, 150, 60), { wash: C.saffron, style: 'contour' })],
  theatre: () => SUBJECTS.title(),
  village: () => [hills(640), ...house(110, 880, 200, 140), ...house(400, 860, 170, 120, C.stone), ...house(640, 880, 210, 150), ...tree(870, 880, .8, 2), P(rect(330, 800, 70, 80), { wash: C.stone }), P(ell(365, 800, 35, 12, 24), { tone: 'dark' }), ground()],
  field: () => [P(circ(760, 260, 80), { wash: C.gold, tone: 'light' }), rays(760, 260, 100, 150, 14), hills(560), { polys: [], lines: Array.from({ length: 9 }, (_, i) => [[500, 600], [i * 125 - 0, 900]]) },
    ...Array.from({ length: 10 }, (_, i) => P([[120 + i * 80, 880], [140 + i * 80, 800 - (i % 3) * 14], [160 + i * 80, 880]], { wash: C.green })), ...person(300, 860, .9, { hat: 'turban', col: C.stone, arms: true }), ground()],
  temple: () => [P(rect(220, 800, 560, 80), { wash: C.stone, tone: 'light' }), P(rect(330, 560, 340, 240), { wash: C.ochre, tone: 'light' }), P(shikhara(500, 560, 340, 360), { wash: C.saffron }), P(ell(500, 200, 60, 22), { wash: C.gold }), P(circ(500, 160, 22), { wash: C.gold }),
    ...flag(500, 140, 110), P(arch(450, 650, 100, 150), { tone: 'dark' }), ...diya(360, 800, .8), ...diya(640, 800, .8), ground()],
  deity: () => [P(circ(500, 430, 230, 64), { style: 'contour', wash: C.gold, tone: 'light' }), rays(500, 430, 245, 320, 20), ...person(500, 760, 1.25, { seated: true, hat: 'crown', col: C.red, arms: true }),
    ...Array.from({ length: 7 }, (_, i) => P(ell(260 + i * 80, 790, 52, 30, 24), { wash: C.rose })), ground(830)],
  people: () => [...tree(700, 880, 1.2, 3), ...person(450, 880, 1.1, { seated: true, hat: 'beard', col: C.stone, arms: true }), ...person(250, 880, .7, { col: C.indigo }), ...person(620, 880, .62, { col: C.saffron }), ground()],
  king: () => [P(rect(120, 560, 760, 320), { wash: C.ochre, tone: 'light' }), P(dome(300, 560, 90), { wash: C.stone }), P(dome(500, 560, 130), { wash: C.stone }), P(dome(700, 560, 90), { wash: C.stone }),
    ...flag(500, 430, 100, C.red), ...[180, 300, 420, 540, 660, 780].map(x => P(arch(x, 660, 60, 140), { tone: 'dark' })), P(rect(400, 800, 200, 80), { wash: C.gold }), ...person(500, 800, .8, { seated: true, hat: 'crown', col: C.indigo }), ground()],
  journey: () => [hills(560), P([[440, 600], [560, 600], [900, 900], [100, 900]], { wash: C.ochre, tone: 'light', angle: .05 }), ...person(420, 840, .6, { hat: 'turban' }), ...person(520, 800, .5, { col: C.indigo }), ...person(590, 760, .42, { hat: 'turban', col: C.green }), ...tree(150, 820, .7, 4), ground(900)],
  festival: () => [{ polys: [], lines: [[[60, 260], [500, 330], [940, 260]]] }, ...Array.from({ length: 9 }, (_, i) => { const x = 100 + i * 100, y = 260 + 70 * Math.sin(Math.PI * (x - 60) / 880); return P([[x - 24, y], [x + 24, y], [x, y + 50]], { wash: i % 2 ? C.red : C.saffron }); }),
    P(circ(500, 560, 150, 60), { wash: C.ochre }), ...Array.from({ length: 9 }, (_, i) => P(circ(500 + Math.cos(i / 9 * 6.283) * 90, 560 + Math.sin(i / 9 * 6.283) * 60, 14, 16), { tone: 'dark' })), ...diya(500, 410, 1.2),
    ...person(220, 880, .8, { col: C.red, arms: true }), ...person(780, 880, .8, { col: C.indigo, arms: true, hat: 'turban' }), ground()],
  night: () => [P([...arc(700, 260, 110, 110, -Math.PI * .6, Math.PI * .6, 30), ...arc(660, 260, 95, 105, Math.PI * .55, -Math.PI * .55, 30)], { wash: C.gold, tone: 'light' }),
    ...[[200, 200, 20], [330, 330, 14], [140, 420, 12], [480, 180, 16], [880, 420, 14], [560, 360, 10]].map(([x, y, r]) => star(x, y, r)), ...house(330, 880, 260, 180, C.indigo), ...Array.from({ length: 7 }, (_, i) => diya(130 + i * 125, 880, .8)).flat(), ground()],
  battle: () => [P([[300, 820], [690, 230], [715, 248], [325, 838]], { wash: C.stone, tone: 'light' }), P([[700, 820], [310, 230], [285, 248], [675, 838]], { wash: C.stone, tone: 'light' }),
    P(rect(250, 790, 120, 22), { wash: C.gold }), P(rect(630, 790, 120, 22), { wash: C.gold }), P(circ(500, 560, 170, 56), { wash: C.red, style: 'contour' }), P(circ(500, 560, 40, 24), { wash: C.gold }), ground()],
  sage: () => [P([[0, 880], [120, 760], [500, 700], [880, 760], [1000, 880]], { wash: C.green, tone: 'light' }), ...tree(720, 760, 1.4, 5), P(circ(420, 520, 95, 40), { wash: C.gold, tone: 'light', style: 'contour' }), ...person(420, 730, 1, { seated: true, hat: 'beard', col: C.saffron }), ground()],
  // extra subjects for history
  fort: () => [hills(700), P([[80, 880], [80, 540], ...Array.from({ length: 15 }, (_, i) => [[110 + i * 54, 540], [110 + i * 54, 510], [137 + i * 54, 510], [137 + i * 54, 540]]).flat(), [920, 540], [920, 880]], { wash: C.stone, angle: .2 }),
    P(rect(60, 440, 120, 440), { wash: C.ochre }), P(rect(820, 440, 120, 440), { wash: C.ochre }), P(dome(120, 440, 60, 50), { wash: C.stone }), P(dome(880, 440, 60, 50), { wash: C.stone }), P(arch(440, 660, 120, 220), { tone: 'dark' }), ...flag(500, 510, 100), ground()],
  stepwell: () => [P([[60, 300], [940, 300], [940, 340], [60, 340]], { wash: C.stone, tone: 'light' }), ...[0, 1, 2, 3, 4].map(i => P([[100 + i * 70, 340 + i * 100], [900 - i * 70, 340 + i * 100], [900 - i * 70, 380 + i * 100], [100 + i * 70, 380 + i * 100]], { wash: i % 2 ? C.ochre : C.stone, tone: 'light' })),
    ...[0, 1, 2, 3].map(i => P(arch(200 + i * 170, 400, 90, 160), { tone: 'dark' })), P(rect(400, 840, 200, 40), { wash: C.sky })],
  ship: () => [P([[180, 700], [820, 700], [740, 800], [260, 800]], { wash: C.sepia, angle: .1 }), { polys: [], lines: [[[500, 700], [500, 260]], ...[0, 1, 2].map(i => Array.from({ length: 30 }, (_, k) => [k * 35, 840 + i * 26 + 10 * Math.sin(k * .9 + i)]))] },
    P([[510, 280], [780, 640], [510, 640]], { wash: C.stone, tone: 'light' }), P([[490, 300], [300, 620], [490, 620]], { wash: C.ochre, tone: 'light' }), ...flag(500, 270, 60, C.red)],
  scroll: () => [P(rect(220, 300, 560, 480), { wash: C.ochre, tone: 'light' }), P(ell(220, 540, 40, 250), { wash: C.sepia }), P(ell(780, 540, 40, 250), { wash: C.sepia }), { polys: [], lines: Array.from({ length: 8 }, (_, i) => [[300, 380 + i * 52], [700 - (i % 3) * 60, 380 + i * 52]]) }],
};
export const NAMES = Object.keys(SUBJECTS);
