// Cast + props for Parts 2-8: the asura Amaruva in colour, Shiva / deva / sadhu / girl-Meldi add-ons for folk()
// (under/over hooks), the cow and the cow skeleton, and icon cards (crown, book, heart, weapons).
import { Pen, INK, P2, blobPts, thickAngle, mul, mix, rad, curve } from "./toon";
import { FolkGeo, weapon, Weapon } from "./chars";

const LIGHT = rad(-120);
const GOLD = "#e8b532", GOLD_D = "#b07d1c";
const T = thickAngle(LIGHT);

// ---------------- folk add-ons ----------------
/** Shiva: piled jata with a crescent and Ganga's little spray, blue throat, snake, rudraksha */
export const shivaOver = (p: Pen, g: FolkGeo) => {
  const { hc, crown, W, HH, u } = g;
  const bun = blobPts(300, crown - 0.12 * HH, { a: 0.3 * W, b: 0.26 * HH, nTop: 2.0, nBot: 2.4, egg: 0.2, asym: 0, rot: 0, noise: 0.03, seed: 31 });
  p.gradFill(bun, "#5a3a2a", "#3a2418", LIGHT); p.inkRing(bun, 4.5 * u, T);
  for (let i = -2; i <= 2; i++) p.arc(300, crown - 0.12 * HH + i * 0.07 * HH, 0.26 * W, 0.04 * HH, 200, 340, 1.4 * u, "#2a1810");
  // crescent
  p.ell(300 + 0.2 * W, crown - 0.22 * HH, 0.1 * W, 0.1 * W, "#f6f2e0", 2.4 * u);
  p.ell(300 + 0.24 * W, crown - 0.25 * HH, 0.08 * W, 0.08 * W, "#5a3a2a", 0);
  // third eye mark (three ash lines + red dot)
  for (let i = 0; i < 3; i++) p.stroke([[300 - 0.22 * W, hc - 0.32 * HH + i * 0.045 * HH], [300 + 0.22 * W, hc - 0.32 * HH + i * 0.045 * HH]], 1.8 * u, "#f4f1ea");
  p.dot(300, hc - 0.28 * HH, 3 * u, "#c0202a");
  // snake around the neck + rudraksha
  const ny = g.chin + 0.1 * HH;
  p.arc(300, ny, 0.34 * W, 0.12 * HH, 10, 170, 4 * u, "#2f7a5a");
  p.ell(300 + 0.36 * W, ny - 0.04 * HH, 7 * u, 5 * u, "#2f7a5a", 2 * u);
  for (let i = 0; i < 9; i++) { const a = rad(20 + i * 17.5); p.dot(300 + 0.3 * W * Math.cos(a), ny + 0.08 * HH + 0.22 * HH * Math.sin(a), 3.2 * u, "#6a2a1a"); }
};
/** trishul with a damru held in the lower (left) hand: drawn behind the body */
export const trishulUnder = (scale = 1) => (p: Pen, g: FolkGeo) => {
  const [hx, hy] = g.hands[0];
  weapon(p, "trishul", hx, hy - 40 * g.u * scale, 0, 1.1 * g.u * scale * 1.2);
  const dy = hy - 160 * g.u * scale;
  p.poly([[hx - 12 * g.u, dy - 14 * g.u], [hx + 12 * g.u, dy - 14 * g.u], [hx - 12 * g.u, dy + 14 * g.u], [hx + 12 * g.u, dy + 14 * g.u]], "#c98a4a", 2 * g.u);
};
/** golden crown (devas, girl Meldi when crowned) */
export const crownOver = (col = GOLD, tall = 1) => (p: Pen, g: FolkGeo) => {
  const { crown, W, HH } = g, y = crown + 0.16 * HH;
  const mk: P2[] = [[300 - 0.42 * W, y], [300 - 0.4 * W, y - 0.22 * HH * tall], [300 - 0.2 * W, y - 0.14 * HH * tall], [300, y - 0.4 * HH * tall], [300 + 0.2 * W, y - 0.14 * HH * tall],
    [300 + 0.4 * W, y - 0.22 * HH * tall], [300 + 0.42 * W, y]];
  p.gradFill(mk, col, mul(col, [0.75, 0.68, 0.6]), LIGHT); p.poly(mk, null, 4 * g.u);
  p.dot(300, y - 0.12 * HH * tall, 5 * g.u, "#c0202a");
  for (const s of [-1, 1]) p.dot(300 + s * 0.24 * W, y - 0.05 * HH, 3.4 * g.u, "#2f8a5a");
};
/** soft gold halo ring behind the head */
export const haloUnder = (r = 1) => (p: Pen, g: FolkGeo) => {
  const R = 0.95 * g.W * r;
  p.ell(300, g.hc - 0.08 * g.HH, R, R, "#ffd25e", 0);
  p.ell(300, g.hc - 0.08 * g.HH, R, R, null, 4 * g.u);
  for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; p.stroke([[300 + R * 1.06 * Math.cos(a), g.hc - 0.08 * g.HH + R * 1.06 * Math.sin(a)], [300 + R * 1.22 * Math.cos(a), g.hc - 0.08 * g.HH + R * 1.22 * Math.sin(a)]], 3.6 * g.u, "#f0b830"); }
  p.ell(300, g.hc - 0.08 * g.HH, R * 0.78, R * 0.78, "#ffe9a0", 0);
};
/** small weapon in the raised (right) hand */
export const holdOver = (w: Weapon, k = 0.7) => (p: Pen, g: FolkGeo) => { const [hx, hy] = g.hands[1]; weapon(p, w, hx, hy, rad(8), k * g.u * 1.2); p.dot(hx, hy, 6 * g.u, INK); p.dot(hx, hy, 4.2 * g.u, "#cf9566"); };
export const both = (...fs: ((p: Pen, g: FolkGeo) => void)[]) => (p: Pen, g: FolkGeo) => fs.forEach((fn) => fn(p, g));
/** ash smear + rudraksha for a sadhu (Amaruva in human form) */
export const sadhuOver = (p: Pen, g: FolkGeo) => {
  const { hc, W, HH, u } = g;
  for (let i = 0; i < 3; i++) p.stroke([[300 - 0.24 * W, hc - 0.32 * HH + i * 0.05 * HH], [300 + 0.24 * W, hc - 0.32 * HH + i * 0.05 * HH]], 2 * u, "#f4f1ea");
  const bun = blobPts(300, g.crown - 0.08 * HH, { a: 0.24 * W, b: 0.18 * HH, nTop: 2.0, nBot: 2.4, egg: 0.2, asym: 0, rot: 0, noise: 0.03, seed: 41 });
  p.gradFill(bun, "#3a2a22", "#241810", LIGHT); p.inkRing(bun, 4 * u, T);
  for (let i = 0; i < 11; i++) { const a = rad(15 + i * 15); p.dot(300 + 0.3 * W * Math.cos(a), g.chin + 0.14 * HH + 0.3 * HH * Math.sin(a), 3.2 * u, "#6a2a1a"); }
};

// ---------------- asura Amaruva (W = 1000, soles at 975) ----------------
export type Asura = { mood?: "roar" | "grin" | "scared" | "sly"; arm?: number; blink?: number; club?: boolean; glow?: number };
export const asura = (p: Pen, o: Asura = {}) => {
  const skin = "#6a4a8a", skinD = "#3e2a5a", cx = 500, mood = o.mood ?? "roar", arm = o.arm ?? 0;
  // legs
  for (const s of [-1, 1]) {
    p.band([[cx + s * 70, 700], [cx + s * 95, 850], [cx + s * 90, 950]], skin, 46, 8, "round");
    p.ell(cx + s * 100, 958, 48, 20, skinD, 8);
  }
  // loincloth (tiger-ish orange with black stripes)
  const lc: P2[] = [[cx - 150, 640], [cx + 150, 640], [cx + 130, 790], [cx, 760], [cx - 130, 790]];
  p.gradFill(lc, "#d8742a", "#9a4a1a", LIGHT); p.clip(lc, () => { for (let i = -4; i <= 4; i++) p.stroke([[cx + i * 34, 650], [cx + i * 34 + 14, 780]], 8, "#2a1a1a"); }); p.poly(lc, null, 9);
  // arms behind: left down with club, right raised (arm = 0 down .. 1 up)
  const shL: P2 = [cx - 200, 380], shR: P2 = [cx + 200, 380];
  const hR: P2 = [cx + 330, 520 - 330 * arm], eR: P2 = [cx + 320, 430 - 120 * arm];
  const hL: P2 = [cx - 300, 600];
  for (const [sh, e, h] of [[shL, [cx - 300, 480] as P2, hL], [shR, eR, hR]] as const) { p.stroke(curve(sh, e, h), 62, INK); p.stroke(curve(sh, e, h), 48, skin); }
  if (o.club !== false) { // spiked club in the left hand
    p.band([[hL[0], hL[1] + 40], [hL[0] - 30, hL[1] - 260]], "#7a4a2a", 22, 6, "round");
    const head = blobPts(hL[0] - 34, hL[1] - 300, { a: 52, b: 80, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(-6), noise: 0.01, seed: 3 });
    p.gradFill(head, "#8a5a3a", "#5a3a22", LIGHT); p.inkRing(head, 8, T);
    for (let i = 0; i < 6; i++) { const a = rad(-80 + i * 35); p.poly([[hL[0] - 34 + 48 * Math.cos(a), hL[1] - 300 + 70 * Math.sin(a)], [hL[0] - 34 + 78 * Math.cos(a), hL[1] - 300 + 100 * Math.sin(a)], [hL[0] - 34 + 52 * Math.cos(a + 0.3), hL[1] - 300 + 74 * Math.sin(a + 0.3)]], "#e6e0d0", 4); }
  }
  for (const h of [hL, hR]) { p.dot(h[0], h[1], 38, INK); p.dot(h[0], h[1], 30, skin); }
  // torso
  const tor = blobPts(cx, 520, { a: 220, b: 190, nTop: 2.4, nBot: 2.2, egg: -0.12, asym: 0, rot: 0, noise: 0.008, seed: 21 });
  p.gradFill(tor, skin, skinD, LIGHT, 0.25); p.inkRing(tor, 12, T);
  p.arc(cx - 70, 470, 70, 40, 20, 160, 5, skinD); p.arc(cx + 70, 470, 70, 40, 20, 160, 5, skinD); // pecs
  // skull necklace
  for (let i = 0; i < 7; i++) { const a = rad(25 + i * 21.7), x = cx + 170 * Math.cos(a), y = 380 + 110 * Math.sin(a); p.ell(x, y, 17, 19, "#eee6d4", 4); p.dot(x - 6, y - 2, 4, INK); p.dot(x + 6, y - 2, 4, INK); }
  // head
  const hy = 250;
  for (const s of [-1, 1]) { // horns
    p.poly([[cx + s * 70, hy - 70], [cx + s * 150, hy - 170], [cx + s * 130, hy - 250], [cx + s * 175, hy - 160], [cx + s * 110, hy - 50]], "#e8dcc0", 8);
  }
  const hd = blobPts(cx, hy, { a: 130, b: 124, nTop: 2.3, nBot: 2.1, egg: -0.08, asym: 0, rot: 0, noise: 0.01, seed: 22 });
  p.gradFill(hd, skin, skinD, LIGHT, 0.25); p.inkRing(hd, 11, T);
  // wild hair
  p.clip(hd, () => { for (let i = 0; i < 9; i++) p.poly([[cx - 140 + i * 35, hy - 140], [cx - 124 + i * 35, hy - 80], [cx - 106 + i * 35, hy - 140]], "#1a1222", 0); });
  p.poly([[cx - 120, hy - 100], [cx - 60, hy - 150], [cx, hy - 128], [cx + 60, hy - 150], [cx + 120, hy - 100], [cx + 90, hy - 80], [cx - 90, hy - 80]], "#1a1222", 6);
  // brows + eyes
  const ey = hy - 10, eye = mix("#ffe060", "#ff4a2a", o.glow ?? 0.4);
  for (const s of [-1, 1]) {
    const bAng = mood === "scared" ? -1 : 1;
    p.band([[cx + s * 20, ey - 28 - 14 * bAng], [cx + s * 90, ey - 46 + 14 * bAng]], "#1a1222", 14, 3, "round");
    if ((o.blink ?? 0) > 0.6) p.stroke([[cx + s * 30, ey], [cx + s * 80, ey]], 6);
    else { p.ell(cx + s * 55, ey, mood === "scared" ? 30 : 26, mood === "scared" ? 30 : 18, eye, 5); p.dot(cx + s * 55 + (mood === "sly" ? s * 6 : 0), ey + 2, mood === "scared" ? 8 : 9, INK); }
  }
  p.ell(cx, hy + 28, 24, 18, skinD, 5); // nose
  // mouth
  const my = hy + 72;
  if (mood === "roar") {
    p.ell(cx, my, 72, 40, "#5a1a1a", 7);
    for (const s of [-1, 1]) { p.poly([[cx + s * 50, my - 36], [cx + s * 38, my + 4], [cx + s * 26, my - 34]], "#fffbe8", 4); p.poly([[cx + s * 40, my + 38], [cx + s * 30, my + 6], [cx + s * 20, my + 38]], "#fffbe8", 4); }
  } else if (mood === "scared") {
    p.ell(cx, my, 30, 26, "#5a1a1a", 6);
  } else {
    p.arc(cx, my - 18, 70, 36, 20, 160, 8);
    for (const s of [-1, 1]) p.poly([[cx + s * 52, my + 2], [cx + s * 44, my + 30], [cx + s * 36, my + 6]], "#fffbe8", 4);
  }
  for (const s of [-1, 1]) p.dot(cx + s * 132, hy + 30, 14, GOLD); // earrings
};

// ---------------- animals ----------------
/** cow (W = 1000): white, hump, curved horns, tilak, marigold garland */
export const cow = (p: Pen, o: { ph?: number; blink?: number; eat?: number } = {}) => {
  const c = "#f4efe6", cD = "#cfc6b8", ph = o.ph ?? 0;
  for (const [x, k] of [[290, 0], [370, 0.5], [610, 0.25], [690, 0.75]] as const) {
    const sw = 5 * Math.sin((ph + k) * Math.PI * 2);
    p.band([[x, 740], [x + sw, 900], [x + sw * 0.5, 958]], c, 30, 5, "round");
    p.ell(x + sw * 0.5, 962, 20, 12, "#3a2a2a", 4);
  }
  p.band([[220, 640], [190, 760], [196, 860]], c, 12, 4, "round"); p.ell(196, 872, 12, 22, "#3a2a2a", 3);
  const body = blobPts(490, 680, { a: 280, b: 120, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.008, seed: 17 });
  p.gradFill(body, c, cD, LIGHT, 0.3); p.inkRing(body, 12, T);
  p.ell(400, 660, 60, 40, "#b89a7a", 0); p.ell(560, 700, 46, 32, "#b89a7a", 0); // patches
  const hump = blobPts(700, 580, { a: 70, b: 50, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 2 });
  p.gradFill(hump, c, cD, LIGHT, 0.3); p.inkRing(hump, 9, T);
  const ey = o.eat ? 120 * o.eat : 0;
  p.poly([[700, 640], [780, 600 + ey], [840, 640 + ey], [770, 760]], c, 10);
  const head = blobPts(830, 640 + ey, { a: 64, b: 86, nTop: 2.2, nBot: 2.0, egg: -0.2, asym: 0, rot: rad(-14), noise: 0.01, seed: 19 });
  p.gradFill(head, c, cD, LIGHT, 0.3); p.inkRing(head, 10, T);
  for (const s of [-1, 1]) p.poly([[830 + s * 40, 568 + ey], [830 + s * 86, 520 + ey], [830 + s * 96, 470 + ey], [830 + s * 70, 518 + ey], [830 + s * 30, 560 + ey]], "#d9c7a4", 6);
  for (const s of [-1, 1]) p.ell(830 + s * 78, 600 + ey, 30, 14, c, 6, 0, 360, s * 20);
  p.ell(830, 714 + ey, 40, 26, "#e8b4a8", 6); for (const s of [-1, 1]) p.dot(830 + s * 14, 714 + ey, 5, INK);
  for (const s of [-1, 1]) { if ((o.blink ?? 0) > 0.6) p.stroke([[830 + s * 34, 626 + ey], [830 + s * 16, 626 + ey]], 4); else { p.ell(830 + s * 25, 626 + ey, 10, 12, "#fffbe8", 3); p.dot(830 + s * 25, 628 + ey, 5, INK); } }
  p.dot(830, 590 + ey, 9, "#c0202a"); // tilak
  for (let i = 0; i < 11; i++) { const a = rad(200 + i * 14); p.dot(760 + 70 * Math.cos(a) + 40, 720 + 60 * Math.sin(a) + 40, 12, i % 2 ? "#f29a1e" : "#f6c22e"); }
};
/** the dead cow's skeleton lying on the ground (W = 1000); eyes > 0 = Amaruva's eyes glowing inside the ribs */
export const skeleton = (p: Pen, eyes = 0) => {
  const b = "#eee6d4", bD = "#c9bfa8";
  // spine
  p.band([[180, 760], [400, 720], [640, 730], [760, 770]], b, 22, 5, "round");
  // ribs: arches from the spine down to the ground
  for (let i = 0; i < 8; i++) {
    const x = 300 + i * 52, top = 726 - Math.sin((i / 7) * Math.PI) * 14;
    p.stroke([[x, top], [x - 46, top + 80], [x - 32, 950]], 22, INK); p.stroke([[x, top], [x - 46, top + 80], [x - 32, 950]], 12, i % 2 ? b : bD);
  }
  // pelvis + legs lying flat
  p.ell(190, 770, 60, 44, b, 7);
  for (const [x0, y0, x1, y1] of [[160, 800, 60, 940], [210, 810, 150, 955], [680, 800, 790, 950], [720, 790, 860, 930]]) { p.band([[x0, y0], [x1, y1]], b, 16, 4, "round"); p.ell(x1, y1, 16, 12, b, 4); }
  // skull with horns at the right, on its side
  const sk: P2[] = [[760, 770], [860, 740], [960, 800], [940, 850], [860, 870], [780, 840]];
  p.poly(sk, b, 8);
  p.ell(850, 790, 22, 18, "#3a2a2a", 4); p.ell(930, 830, 10, 8, "#3a2a2a", 3);
  p.poly([[820, 750], [790, 680], [760, 650], [800, 700], [800, 760]], "#d9c7a4", 6);
  if (eyes > 0.01) for (const s of [-1, 1]) {
    p.ell(470 + s * 34, 850, 22 * eyes, 12 * eyes, "#ff4a2a", 0); p.ell(470 + s * 34, 850, 9 * eyes, 6 * eyes, "#ffe2a0", 0);
  }
  void mul;
};

// ---------------- icons (fx cards, cut-out) ----------------
/** a weapon on its own, centred on a 512 x 512 card */
export const iconWeapon = (p: Pen, w: Weapon) => {
  p.ell(256, 256, 220, 220, "#fff1c4", 0); p.ell(256, 256, 220, 220, null, 10);
  const y = w === "chakra" ? 300 : w === "gada" ? 360 : 380;
  weapon(p, w, 256, y, 0, w === "chakra" ? 3.6 : w === "trishul" ? 1.6 : 1.9);
};
export const iconCrown = (p: Pen) => {
  const y = 340;
  const mk: P2[] = [[60, y], [70, 150], [160, 250], [256, 90], [352, 250], [442, 150], [452, y]];
  p.gradFill(mk, GOLD, GOLD_D, LIGHT); p.poly(mk, null, 12);
  p.band([[50, y + 20], [462, y + 20]], GOLD_D, 40, 8);
  for (const [x, c] of [[156, "#2f8a5a"], [256, "#c0202a"], [356, "#2f6fb0"]] as const) p.ell(x, y + 20, 20, 16, c, 5);
  for (const [x, yy] of [[70, 140], [256, 80], [442, 140]] as const) p.dot(x, yy, 18, "#fff3c0");
};
export const iconBook = (p: Pen) => {
  p.poly([[60, 140], [256, 180], [452, 140], [452, 400], [256, 440], [60, 400]], "#f6ecd2", 10);
  p.stroke([[256, 180], [256, 440]], 8);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) p.stroke([[256 + s * 40, 220 + i * 36], [256 + s * 160, 200 + i * 36]], 6, "#a08a6a");
  p.poly([[60, 400], [256, 440], [452, 400], [452, 420], [256, 462], [60, 420]], "#8a3a2a", 8);
};
export const iconHeart = (p: Pen) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 64; i++) { const t = (i / 64) * Math.PI * 2; pts.push([256 + 13 * Math.pow(Math.sin(t), 3) * 14, 236 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 14]); }
  p.gradFill(pts, "#e2384a", "#a01a2a", LIGHT); p.poly(pts, null, 12);
  p.ell(180, 170, 34, 20, "#ff9aa6", 0, 0, 360, -30);
};
/** dark smoke puff of black magic (soft) on 256 x 256 */
export const fxSmoke = (p: Pen, k = 0) => {
  const g = p.g;
  for (let i = 0; i < 7; i++) {
    const a = i * 0.9 + k, r = 50 + 20 * Math.sin(i * 2.1 + k);
    const gr = g.createRadialGradient(128 + 50 * Math.cos(a), 128 + 40 * Math.sin(a), 0, 128 + 50 * Math.cos(a), 128 + 40 * Math.sin(a), r);
    gr.addColorStop(0, "rgba(60,20,80,.85)"); gr.addColorStop(1, "rgba(30,10,40,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  }
};
/** map pin: little white deri with a red flag, on 512 x 512 */
export const iconDeri = (p: Pen) => {
  p.poly([[176, 470], [336, 470], [336, 300], [176, 300]], "#f4efe2", 10);
  p.poly([[206, 470], [206, 380], [256, 336], [306, 380], [306, 470]], "#8a1c22", 6);
  p.poly([[160, 300], [352, 300], [256, 150]], "#e9a23a", 10);
  p.stroke([[256, 150], [256, 40]], 8, "#6a4a2a");
  p.poly([[256, 44], [356, 70], [256, 100]], "#d9283a", 7);
  p.ell(256, 480, 110, 20, "#3a2a1a", 0);
};
/** clock face showing hour h (fractional) on 512 x 512 */
export const iconClock = (p: Pen, h: number) => {
  p.ell(256, 256, 220, 220, "#fff8e6", 14);
  p.ell(256, 256, 200, 200, null, 4);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.stroke([[256 + 170 * Math.sin(a), 256 - 170 * Math.cos(a)], [256 + 190 * Math.sin(a), 256 - 190 * Math.cos(a)]], i % 3 ? 6 : 12); }
  const ah = (h / 12) * Math.PI * 2, am = (h % 1) * Math.PI * 2;
  p.stroke([[256, 256], [256 + 110 * Math.sin(ah), 256 - 110 * Math.cos(ah)]], 18, "#241726");
  p.stroke([[256, 256], [256 + 160 * Math.sin(am), 256 - 160 * Math.cos(am)]], 10, "#c0283a");
  p.dot(256, 256, 18, "#241726");
};
