// Cast + props for Season 2 (Parts 9-20): the king's horse, elephants, bullock cart with carved stones, a curtain,
// a lapsi tavo, the broom hook, the dakla drum, and round icon badges (512 x 512) for the story beats.
import { Pen, INK, P2, blobPts, thickAngle, rad, curve } from "./toon";
import { FolkGeo, goddess, Goddess } from "./chars";

const LIGHT = rad(-120);
const T = thickAngle(LIGHT);
const GOLD = "#e8b532", GOLD_D = "#b07d1c";

// ---------------- folk add-ons ----------------
/** the king's pagdi plume, pearl strings and a gold sarpech */
export const rajaOver = (p: Pen, g: FolkGeo) => {
  const x = 300, y = g.crown + 10 * g.u;
  p.poly([[x + 14 * g.u, y + 6 * g.u], [x + 34 * g.u, y - 70 * g.u], [x + 50 * g.u, y - 76 * g.u], [x + 32 * g.u, y + 8 * g.u]], "#f4f1ea", 5);
  p.ell(x + 8 * g.u, y + 22 * g.u, 16 * g.u, 20 * g.u, GOLD, 5);
  p.dot(x + 8 * g.u, y + 22 * g.u, 7 * g.u, "#c0202a");
  for (let i = 0; i < 9; i++) p.dot(x - 60 * g.u + i * 15 * g.u, g.chin + 34 * g.u + Math.sin((i / 8) * Math.PI) * 26 * g.u, 6 * g.u, "#fffbe8");
};
/** a broom in the front hand, bristles on the ground */
export const broomOver = (k = 0) => (p: Pen, g: FolkGeo) => {
  const [hx, hy] = g.hands[1], sw = 40 * Math.sin(k * Math.PI * 2);
  const bx = hx + 70 + sw, by = 960;
  p.band([[hx, hy - 20], [bx, by - 110]], "#b8864a", 14, 4, "round");
  p.poly([[bx - 18, by - 120], [bx + 18, by - 120], [bx + 60, by], [bx - 60, by]], "#d9b45a", 6);
  for (let i = -3; i <= 3; i++) p.stroke([[bx + i * 4, by - 110], [bx + i * 16, by - 4]], 3, "#a8843a");
  p.band([[bx - 22, by - 96], [bx + 22, by - 96]], "#c0283a", 8, 3);
  p.dot(hx, hy, 6 * g.u, INK); p.dot(hx, hy, 4.2 * g.u, "#cf9566");
};
/** a dakla (hourglass drum) held at the chest, struck by the other hand */
export const daklaOver = (hit = 0) => (p: Pen, g: FolkGeo) => {
  const [hx, hy] = g.hands[1];
  const cx = hx - 50, cy = hy - 10;
  dakla(p, cx, cy, 0.55, hit);
};
export const dakla = (p: Pen, cx: number, cy: number, s: number, hit = 0) => {
  const w = 120 * s, h = 70 * s;
  p.poly([[cx - w, cy - h], [cx - 14 * s, cy - 18 * s], [cx - 14 * s, cy + 18 * s], [cx - w, cy + h]], "#a8442e", 6);
  p.poly([[cx + w, cy - h], [cx + 14 * s, cy - 18 * s], [cx + 14 * s, cy + 18 * s], [cx + w, cy + h]], "#a8442e", 6);
  for (const sg of [-1, 1]) { p.ell(cx + sg * w, cy, 16 * s, h, "#f4e6c4", 6); for (let i = -2; i <= 2; i++) p.stroke([[cx + sg * w, cy + i * h * 0.4], [cx + sg * 16 * s, cy + i * 8 * s]], 3, "#f4f1ea"); }
  p.band([[cx - 18 * s, cy], [cx + 18 * s, cy]], "#c0283a", 18 * s, 3);
  if (hit > 0.01) for (let i = 0; i < 3; i++) { const a = rad(-60 + i * 40); p.stroke([[cx + w + 30 * s * Math.cos(a), cy + 30 * s * Math.sin(a)], [cx + w + (60 + 40 * hit) * s * Math.cos(a), cy + (60 + 40 * hit) * s * Math.sin(a)]], 6, "#ffe08a"); }
};

// ---------------- animals + vehicles (cards, W = 1000, ground at 975) ----------------
/** horse, side view facing right; ph = walk phase; with a red saddle cloth */
export const horse = (p: Pen, o: { ph?: number } = {}) => {
  const c = "#8a5a3a", cD = "#5e3a24", ph = o.ph ?? 0;
  for (const [x, k] of [[310, 0], [380, 0.5], [620, 0.25], [690, 0.75]] as const) {
    const sw = 22 * Math.sin((ph + k) * Math.PI * 2);
    p.band([[x, 640], [x + sw, 820], [x + sw * 0.6, 955]], c, 30, 5, "round");
    p.ell(x + sw * 0.6, 960, 22, 12, INK, 0);
  }
  p.band([[250, 560], [180, 640], [170, 760]], "#2a1a14", 26, 5, "round"); // tail
  const body = blobPts(500, 600, { a: 270, b: 105, nTop: 2.4, nBot: 2.2, egg: 0, asym: 0, rot: 0, noise: 0.008, seed: 7 });
  p.gradFill(body, c, cD, LIGHT, 0.3); p.inkRing(body, 12, T);
  p.poly([[690, 560], [760, 400], [820, 380], [800, 520], [740, 640]], c, 10); // neck
  const head = blobPts(830, 400, { a: 50, b: 92, nTop: 2.2, nBot: 2, egg: 0.2, asym: 0, rot: rad(-55), noise: 0.01, seed: 3 });
  p.gradFill(head, c, cD, LIGHT, 0.3); p.inkRing(head, 10, T);
  p.poly([[800, 330], [790, 280], [820, 320]], c, 6);
  p.poly([[700, 410], [760, 330], [800, 340], [740, 470], [700, 560]], "#2a1a14", 6); // mane
  p.ell(850, 380, 9, 10, "#fffbe8", 3); p.dot(852, 382, 5, INK);
  p.dot(890, 450, 5, INK);
  p.poly([[400, 500], [600, 500], [630, 660], [370, 660]], "#c0283a", 8); // saddle cloth
  p.band([[370, 650], [630, 650]], GOLD, 14, 3);
  for (let i = 0; i < 6; i++) p.dot(400 + i * 42, 672, 9, GOLD);
};
/** elephant, side view facing right; ph = walk phase; sink 0..1 lowers it into the ground (clipped at the ground line) */
export const elephant = (p: Pen, o: { ph?: number; sink?: number; trumpet?: number } = {}) => {
  const c = "#9a92a0", cD = "#6e667a", ph = o.ph ?? 0, s = (o.sink ?? 0) * 520, tr = o.trumpet ?? 0;
  p.clip([[0, 0], [1000, 0], [1000, 978], [0, 978]], () => {
    p.g.save(); p.g.translate(0, s);
    for (const [x, k] of [[300, 0], [380, 0.5], [600, 0.25], [680, 0.75]] as const) {
      const sw = 12 * Math.sin((ph + k) * Math.PI * 2);
      p.band([[x, 700], [x + sw, 950]], c, 74, 6, "butt");
      p.ell(x + sw, 952, 40, 12, "#d8d0dc", 4);
    }
    p.band([[220, 560], [200, 700]], c, 10, 3, "round");
    const body = blobPts(480, 600, { a: 280, b: 200, nTop: 2.2, nBot: 2.6, egg: -0.1, asym: 0, rot: 0, noise: 0.008, seed: 11 });
    p.gradFill(body, c, cD, LIGHT, 0.3); p.inkRing(body, 12, T);
    const head = blobPts(760, 470, { a: 130, b: 150, nTop: 2.2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 5 });
    p.gradFill(head, c, cD, LIGHT, 0.3); p.inkRing(head, 12, T);
    const ty = tr > 0 ? -260 * tr : 0;
    p.line(curve([840, 520], [930, 700 + ty * 0.5], [880 + 60 * tr, 860 + ty * 1.6], 12), c, 54);
    p.poly([[800, 560], [880, 600], [860, 620]], "#fffbe8", 5); // tusk
    p.ell(700, 480, 86, 120, "#b0a6b4", 10); // ear
    p.dot(790, 430, 10, INK); p.dot(793, 426, 3, "#fff");
    // caparison: red cloth with gold border + a forehead plate
    p.poly([[340, 420], [620, 420], [640, 700], [320, 700]], "#c0283a", 8);
    p.band([[320, 690], [640, 690]], GOLD, 18, 3); for (let i = 0; i < 7; i++) p.dot(340 + i * 48, 712, 11, GOLD);
    p.poly([[760, 340], [820, 360], [810, 450], [770, 450]], GOLD, 6);
    p.g.restore();
  });
};
/** bullock cart (facing right): two white oxen, wooden cart loaded with carved stones; strain 0..1 = straining pose */
export const bullockCart = (p: Pen, o: { strain?: number; ph?: number } = {}) => {
  const st = o.strain ?? 0, ph = o.ph ?? 0;
  // cart: wheels, bed, stones
  for (const x of [260]) {
    p.ell(x, 840, 120, 120, "#8a5a34", 12); p.ell(x, 840, 92, 92, null, 6);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + ph; p.stroke([[x, 840], [x + 92 * Math.cos(a), 840 + 92 * Math.sin(a)]], 10, "#5a3a20"); }
    p.dot(x, 840, 20, INK);
  }
  p.poly([[100, 700], [440, 700], [440, 760], [100, 760]], "#a8743e", 10);
  p.band([[440, 730], [700, 760]], "#8a5a34", 20, 5);
  for (const [x, y, w, h, c] of [[120, 560, 140, 140, "#cbb89a"], [270, 590, 150, 110, "#b8a688"], [180, 470, 160, 100, "#d4c4a6"]] as const) {
    p.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, 8);
    p.ell(x + w / 2, y + h / 2, w * 0.28, h * 0.3, null, 5); p.ell(x + w / 2, y + h / 2, w * 0.12, h * 0.13, null, 4);
  }
  // two oxen (the far one darker, offset)
  for (const [ox, k, col] of [[700, 0.2, "#d8d2c6"], [660, 0, "#f4efe6"]] as const) {
    const lean = st * 30;
    for (const [x, q] of [[ox - 60, 0], [ox - 20, 0.5], [ox + 120, 0.25], [ox + 160, 0.75]] as const) {
      const sw = (st > 0 ? -20 * st : 10 * Math.sin((ph + q + k) * Math.PI * 2));
      p.band([[x, 790], [x + sw, 900], [x + sw - lean * 0.6, 958]], col, 24, 5, "round");
    }
    const body = blobPts(ox + 50 + lean * 0.3, 760, { a: 140, b: 70, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: rad(-st * 6), noise: 0.008, seed: 17 });
    p.gradFill(body, col, "#c9bfae", LIGHT, 0.3); p.inkRing(body, 10, T);
    p.ell(ox + 130, 690, 34, 26, col, 8); // hump
    p.poly([[ox + 170, 720], [ox + 230, 700 + st * 20], [ox + 250, 770 + st * 20], [ox + 190, 800]], col, 8);
    p.ell(ox + 250, 740 + st * 20, 34, 44, col, 8);
    for (const s2 of [-1, 1]) p.poly([[ox + 240 + s2 * 10, 700 + st * 20], [ox + 250 + s2 * 40, 650 + st * 20], [ox + 256 + s2 * 30, 700 + st * 20]], "#d9c7a4", 5);
    p.dot(ox + 262, 734 + st * 20, 5, INK);
    p.band([[ox + 150, 700], [ox + 150, 770]], "#c0283a", 10, 3); // yoke cloth
  }
  p.band([[600, 700], [900, 690]], "#6a4a2a", 16, 5); // yoke
};
/** a carved stone slab with a lotus and border (cut-out card, W = 1000) */
export const carvedStone = (p: Pen, seed = 0) => {
  const c = ["#cbb89a", "#d4c4a6", "#bfae90"][seed % 3];
  p.poly([[150, 400], [850, 400], [850, 975], [150, 975]], c, 12);
  p.poly([[190, 440], [810, 440], [810, 935], [190, 935]], null, 6);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.ell(500 + 120 * Math.cos(a), 690 + 120 * Math.sin(a), 70, 34, "#c4b090", 6, 0, 360, (a * 180) / Math.PI); }
  p.ell(500, 690, 60, 60, "#d9c7a4", 8);
  for (let i = 0; i < 12; i++) p.dot(220 + i * 51, 470, 10, "#a8967a");
};
/** red temple curtain (W = 1000): open 0..1 slides the two halves apart; drawn as full card */
export const curtain = (p: Pen, open = 0) => {
  const half = 500 * (1 - open * 0.92);
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? 0 : 1000 - half, x1 = s < 0 ? half : 1000;
    if (x1 - x0 < 4) continue;
    p.poly([[x0, 60], [x1, 60], [x1, 975], [x0, 975]], "#b81c2a", 8);
    const n = Math.max(2, Math.round((x1 - x0) / 60));
    for (let i = 1; i < n; i++) p.stroke([[x0 + (i * (x1 - x0)) / n, 70], [x0 + (i * (x1 - x0)) / n + 8 * Math.sin(i), 965]], 8, "#8a1020");
    p.band([[x0, 930], [x1, 930]], GOLD, 26, 4);
  }
  p.band([[0, 70], [1000, 70]], GOLD_D, 40, 6);
  for (let i = 0; i < 20; i++) p.dot(25 + i * 50, 110, 12, GOLD);
};
/** big iron tavo on a clay chulha with golden lapsi; steam puffs */
export const tavo = (p: Pen, stir = 0) => {
  p.poly([[260, 975], [740, 975], [720, 820], [280, 820]], "#b8682a", 10);
  for (const x of [380, 500, 620]) p.poly([[x - 40, 975], [x + 40, 975], [x + 30, 900], [x - 30, 900]], "#3a2a2a", 0);
  p.ell(500, 900, 70, 26, "#ff9a2a", 0); p.ell(500, 905, 40, 14, "#ffe08a", 0);
  p.ell(500, 800, 300, 70, "#3a3a44", 12);
  p.ell(500, 792, 260, 52, "#d9a04a", 0);
  for (let i = 0; i < 26; i++) p.dot(300 + ((i * 97) % 400), 770 + ((i * 53) % 40), 7, "#b8782a");
  for (const x of [380, 620]) p.dot(x, 780, 8, "#7a4a2a");
  const a = rad(-60 + 30 * Math.sin(stir * Math.PI * 2));
  p.band([[500 + 60 * Math.cos(a), 790], [500 + 260 * Math.cos(a), 790 - 260 * Math.abs(Math.sin(a))]], "#8a5a34", 18, 5, "round");
};

// ---------------- icon badges (512 x 512) ----------------
const badge = (p: Pen, bg = "#fff1c4") => { p.ell(256, 256, 220, 220, bg, 0); p.ell(256, 256, 220, 220, null, 10); };
export const iconKumpi = (p: Pen, glow = 0) => {
  badge(p, glow > 0.5 ? "#3a2a4a" : "#fff1c4");
  p.poly([[226, 150], [286, 150], [286, 200], [340, 260], [340, 400], [172, 400], [172, 260], [226, 200]], "#2f6a5a", 10);
  p.poly([[218, 120], [294, 120], [294, 156], [218, 156]], "#8a5a34", 8);
  p.ell(256, 330, 56, 44, glow > 0.01 ? "#7a3aa8" : "#4a8a7a", 0);
  p.ell(222, 250, 12, 40, "#bfe6da", 0, 0, 360, 10);
};
export const iconStone = (p: Pen) => { badge(p); p.g.save(); p.g.translate(56, 60); p.g.scale(0.4, 0.4); carvedStone(p); p.g.restore(); };
export const iconRings = (p: Pen) => { badge(p); p.ell(210, 280, 80, 80, null, 26); p.ell(210, 280, 80, 80, null, 14); p.arc(210, 280, 80, 80, 0, 360, 14, GOLD); p.arc(310, 260, 80, 80, 0, 360, 26, INK); p.arc(310, 260, 80, 80, 0, 360, 14, GOLD); p.poly([[290, 170], [330, 170], [345, 190], [310, 215], [275, 190]], "#bfe6ff", 6); };
export const iconCradle = (p: Pen) => {
  badge(p);
  p.stroke([[120, 130], [256, 100], [392, 130]], 12, "#8a5a34");
  for (const x of [150, 362]) p.stroke([[x, 128], [x + (x < 256 ? 40 : -40), 250]], 8, "#c0283a");
  p.poly([[150, 250], [362, 250], [330, 360], [182, 360]], "#e8a02a", 10);
  p.ell(256, 252, 70, 26, "#f4d0b0", 6); p.ell(290, 236, 30, 26, "#f4d0b0", 6); p.stroke([[280, 236], [292, 236]], 4); p.stroke([[300, 236], [306, 236]], 4);
};
export const iconPlane = (p: Pen) => {
  badge(p, "#cfe8ff");
  p.poly([[120, 290], [360, 230], [420, 220], [430, 245], [380, 270], [150, 315]], "#f4f1ea", 8);
  p.poly([[250, 255], [210, 150], [250, 150], [320, 240]], "#d9283a", 7);
  p.poly([[240, 295], [200, 380], [240, 380], [300, 280]], "#d9283a", 7);
  p.poly([[140, 285], [110, 220], [140, 220], [170, 280]], "#2f6fb0", 6);
};
export const iconBell = (p: Pen) => {
  badge(p);
  p.poly([[256, 110], [270, 120], [270, 140], [242, 140], [242, 120]], GOLD_D, 6);
  p.poly([[256, 140], [330, 180], [350, 340], [380, 360], [132, 360], [162, 340], [182, 180]], GOLD, 10);
  p.ell(256, 380, 26, 22, GOLD_D, 6);
  for (let i = 0; i < 3; i++) p.arc(256, 260, 170 + i * 26, 150 + i * 26, -40, 40, 6, "#e8a02a");
};
export const iconGrain = (p: Pen) => { badge(p); p.poly([[150, 400], [362, 400], [392, 270], [120, 270]], "#b8864a", 10); p.ell(256, 270, 136, 40, "#e9cf7a", 8); for (let i = 0; i < 30; i++) p.dot(150 + ((i * 47) % 212), 250 + ((i * 31) % 36), 7, "#c9a24a"); };
export const iconMilk = (p: Pen) => { badge(p); p.poly([[180, 400], [332, 400], [350, 220], [316, 170], [196, 170], [162, 220]], "#c9a85a", 10); p.ell(256, 172, 62, 18, "#fffbe8", 6); p.band([[166, 280], [346, 280]], "#8a5a34", 14, 4); };
export const iconFruit = (p: Pen) => { badge(p); p.ell(200, 300, 74, 70, "#e2384a", 10); p.ell(310, 300, 70, 70, "#f29a1e", 10); p.poly([[180, 200], [250, 150], [330, 180], [300, 230], [220, 240]], "#f6d84a", 8); p.stroke([[200, 230], [210, 205]], 8, "#5a3a20"); };
export const iconSweet = (p: Pen) => { badge(p); for (const [x, y] of [[190, 320], [322, 320], [256, 230]] as const) { p.ell(x, y, 66, 62, "#f2a83a", 10); for (let i = 0; i < 8; i++) p.dot(x + 40 * Math.cos(i), y + 36 * Math.sin(i * 1.3), 6, "#c97a1a"); } };
/** brass thaal with katoris, a diya and a laddoo pyramid */
export const iconThaal = (p: Pen) => {
  badge(p);
  p.ell(256, 300, 200, 80, GOLD, 10); p.ell(256, 290, 170, 62, "#f2d27a", 6);
  for (const [x, c] of [[160, "#f4f1ea"], [256, "#e9cf7a"], [352, "#e2384a"]] as const) { p.ell(x, 262, 42, 18, GOLD_D, 6); p.ell(x, 258, 34, 12, c, 0); }
  for (const [x, y] of [[210, 310], [250, 310], [290, 310], [230, 285], [270, 285], [250, 262]] as const) p.ell(x, y, 22, 20, "#f2a83a", 5);
  p.ell(340, 316, 30, 12, "#b8682a", 5); p.poly([[340, 280], [350, 300], [340, 312], [330, 300]], "#ffd04a", 0);
};
export const iconPill = (p: Pen) => { badge(p, "#e6f2ff"); p.poly(rotRect(256, 256, 220, 90, -35), "#f4f1ea", 10); p.clip(rotRect(256, 256, 220, 90, -35), () => p.poly(rotRect(256 + 55 * Math.cos(rad(-35)), 256 + 55 * Math.sin(rad(-35)), 110, 90, -35), "#e2384a", 0)); p.poly(rotRect(256, 256, 220, 90, -35), null, 10); };
const rotRect = (cx: number, cy: number, w: number, h: number, deg: number): P2[] => {
  const a = rad(deg), c = Math.cos(a), s = Math.sin(a);
  return ([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]] as P2[]).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
};
export const iconHouseStorm = (p: Pen) => {
  badge(p, "#dde2ee");
  p.poly([[160, 400], [352, 400], [352, 290], [160, 290]], "#f1ead8", 10); p.poly([[140, 300], [256, 210], [372, 300]], "#c9775a", 10);
  p.poly([[230, 400], [282, 400], [282, 330], [230, 330]], "#7a4a2a", 6);
  p.ell(200, 150, 80, 44, "#8a8aa0", 8); p.ell(300, 140, 90, 50, "#8a8aa0", 8);
  p.poly([[270, 170], [240, 230], [266, 230], [244, 280], [300, 215], [272, 215], [292, 170]], "#ffe04a", 6);
};
export const iconCoins = (p: Pen) => { badge(p); for (let i = 0; i < 5; i++) p.ell(256 + (i % 2) * 8, 380 - i * 34, 100, 30, GOLD, 8); p.ell(256, 230, 100, 30, "#f2d27a", 8); p.poly([[330, 160], [380, 110], [380, 150], [420, 150]], "#c0283a", 6); p.stroke([[300, 200], [370, 130]], 10, "#c0283a"); };
export const iconScales = (p: Pen) => {
  badge(p);
  p.stroke([[256, 120], [256, 390]], 14, GOLD_D); p.poly([[190, 400], [322, 400], [300, 370], [212, 370]], GOLD, 8);
  p.stroke([[130, 160], [382, 160]], 12, GOLD_D); p.dot(256, 150, 18, GOLD);
  for (const x of [150, 362]) { p.stroke([[x - 20, 164], [x - 50, 280]], 4); p.stroke([[x + 20, 164], [x + 50, 280]], 4); p.ell(x, 285, 64, 20, GOLD, 8, 0, 180); p.stroke([[x - 64, 285], [x + 64, 285]], 8, GOLD_D); }
};
export const iconSpeech = (p: Pen, txt = "ૐ") => {
  p.poly([[80, 100], [432, 100], [432, 340], [230, 340], [150, 430], [170, 340], [80, 340]], "#fff8e6", 12);
  const g = p.g; g.fillStyle = "#c0283a"; g.font = '700 170px "Noto Serif Gujarati", "Kumar One"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 256, 222);
};
export const iconText = (p: Pen, txt: string, bg = "#fff1c4", col = "#c0283a", size = 170) => {
  badge(p, bg);
  const g = p.g; g.fillStyle = col; g.font = `700 ${size}px "Noto Serif Gujarati", "Kumar One"`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 256, 262);
};
export const iconCalendar = (p: Pen, day: string) => {
  p.poly([[110, 110], [402, 110], [402, 420], [110, 420]], "#fffbe8", 12);
  p.poly([[110, 110], [402, 110], [402, 190], [110, 190]], "#c0283a", 12);
  for (const x of [170, 342]) p.band([[x, 80], [x, 140]], "#6a6a7a", 16, 4, "round");
  const g = p.g; g.fillStyle = "#241726"; g.font = '700 160px "Noto Serif Gujarati", "Kumar One"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(day, 256, 312);
};
export const iconHourglass = (p: Pen) => {
  badge(p);
  p.poly([[170, 110], [342, 110], [342, 140], [270, 256], [342, 372], [342, 402], [170, 402], [170, 372], [242, 256], [170, 140]], "#e9f4ff", 10);
  p.poly([[200, 150], [312, 150], [256, 236]], "#f2c24a", 0); p.poly([[200, 372], [312, 372], [256, 300]], "#f2c24a", 0);
  for (const y of [110, 402]) p.band([[150, y], [362, y]], "#8a5a34", 26, 5);
};
export const iconDiya = (p: Pen) => {
  badge(p, "#2a1a30");
  p.ell(256, 340, 120, 40, "#b8682a", 10, 0, 180); p.stroke([[136, 340], [376, 340]], 10);
  p.poly([[256, 180], [292, 270], [256, 320], [220, 270]], "#ffb43a", 0); p.poly([[256, 230], [274, 280], [256, 310], [238, 280]], "#fff2b0", 0);
};
export const iconSeva = (p: Pen) => { badge(p); p.ell(256, 330, 150, 50, "#c9a85a", 10); p.ell(256, 320, 120, 30, "#f2d27a", 0); for (const s of [-1, 1]) p.poly([[256 + s * 40, 330], [256 + s * 170, 250], [256 + s * 190, 290], [256 + s * 80, 370]], "#dca577", 8); p.ell(256, 200, 50, 46, "#e2384a", 8); };
export const iconLeaf = (p: Pen) => { badge(p); p.ell(256, 300, 170, 60, "#4f8f3a", 10); for (const [x, c] of [[190, "#f2a83a"], [260, "#f4f1ea"], [330, "#e9cf7a"]] as const) p.ell(x, 290, 36, 24, c, 6); };
/** dream bubble: a cloud with the goddess inside (512 x 512) */
export const dreamBubble = (p: Pen, g: Goddess) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 72; i++) { const a = (i / 72) * Math.PI * 2; const r = 200 + 18 * Math.sin(a * 9); pts.push([256 + r * Math.cos(a), 230 + r * 0.82 * Math.sin(a)]); }
  p.poly(pts, "#fff8ea", 10);
  p.ell(170, 450, 30, 22, "#fff8ea", 8); p.ell(120, 495, 16, 12, "#fff8ea", 6);
  p.g.save(); p.g.translate(106, 60); p.g.scale(0.3, 0.3); goddess(p, g); p.g.restore();
};
/** a hill shrine of Rajasthan stone, drawn as a backdrop icon: idol under a small chhatri */
export const iconMurti = (p: Pen, g: Goddess) => {
  p.poly([[96, 470], [416, 470], [416, 430], [96, 430]], "#d9b27c", 10);
  for (const x of [120, 392]) p.poly([[x - 14, 430], [x + 14, 430], [x + 14, 170], [x - 14, 170]], "#e6c08e", 8);
  p.poly([[80, 180], [432, 180], [256, 60]], "#d98a4a", 10); p.dot(256, 56, 14, GOLD);
  p.g.save(); p.g.translate(136, 160); p.g.scale(0.25, 0.27); goddess(p, g); p.g.restore();
};
/** wooden signboard with Gujarati text (W = 1000 card, post to the ground) */
export const signBoard = (p: Pen, txt: string) => {
  p.band([[500, 975], [500, 560]], "#8a5a34", 30, 6);
  p.poly([[160, 360], [840, 360], [840, 580], [160, 580]], "#f2c24a", 12);
  p.poly([[180, 380], [820, 380], [820, 560], [180, 560]], null, 5);
  const g = p.g; g.fillStyle = "#241726"; g.font = '700 110px "Noto Serif Gujarati", "Kumar One"'; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 500, 474);
};
export { INK };
