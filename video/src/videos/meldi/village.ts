// A Gujarati village for the Meldi Maa short: dusty square (paadar) with the roadside shrine (deri) of Meldi Maa,
// a big neem with a charpai under it, lime-washed houses with clay-tile roofs, a green field with a small field shrine
// on its bund, haystacks, tree clumps and low hills. All painted with Canvas2D textures and two-tone materials.
import * as THREE from "three";
import { Batch, V, lam, quad, tri, boxGeo } from "./build";
import { ctex, rep, grassHD, roofHD, stoneHD, water } from "./paint";
import { Pen } from "./toon";
import { goddess } from "./chars";
import { PACHEDI, PACHEDI_YAW, SHRINE, FIELD_SHRINE, NEEM, PEAK, HEAVEN, PLAIN, CARCASS, TEMPLE, ROAD_Z, MAP, VAV, VAV_H, PALACE, RAJ, RAJ_TOP, SANCTUM, SLOPE, MARIDA } from "./story";

const earth = () => ctex("earthV", 1024, 1024, (g, r) => {
  g.fillStyle = "#d8b27e"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 2600; i++) {
    const x = r() * 1024, y = r() * 1024, s = 2 + r() * 7;
    g.fillStyle = ["#caa16c", "#e2c08f", "#c19563", "#e8cc9e"][i % 4]; g.globalAlpha = 0.5;
    g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, 7); g.fill();
  }
  g.globalAlpha = 1;
  for (let i = 0; i < 60; i++) { g.fillStyle = "#9e7a55"; g.beginPath(); g.ellipse(r() * 1024, r() * 1024, 4, 3, 0, 0, 7); g.fill(); }
});
const crops = () => ctex("cropsV", 512, 512, (g, r) => {
  g.fillStyle = "#8a6a44"; g.fillRect(0, 0, 512, 512);
  for (let row = 0; row < 8; row++) {
    const x0 = row * 64 + 10;
    g.fillStyle = "#4f8f3a"; g.fillRect(x0, 0, 44, 512);
    for (let k = 0; k < 40; k++) {
      g.fillStyle = ["#6cae48", "#5c9e3e", "#7fc055", "#467f33"][k % 4];
      g.beginPath(); g.ellipse(x0 + 22 + (r() - 0.5) * 30, r() * 512, 10 + r() * 8, 6 + r() * 5, r() * 3, 0, 7); g.fill();
    }
    g.fillStyle = "rgba(40,30,20,.35)"; g.fillRect(x0 + 44, 0, 4, 512);
  }
});
const PLASTER = [
  { wall: "#f1ead8", dado: "#3d6fb0", door: "#7a4a2a" },
  { wall: "#e6c58e", dado: "#a8442e", door: "#5a3a26" },
  { wall: "#e9d7d2", dado: "#2f7a5a", door: "#6a3a2a" },
  { wall: "#dfe6ee", dado: "#b8682a", door: "#4a3a5a" },
  { wall: "#efd9a8", dado: "#8a3a5a", door: "#6a4a2a" },
];
/** house face: lime plaster, painted dado band, optional wooden door with toran, small barred windows */
const faceTex = (si: number, wm: number, hm: number, door: boolean) => ctex(`hf${si}_${wm}_${hm}_${door}`, 1024, Math.round(1024 * hm / wm), (g, r) => {
  const st = PLASTER[si % PLASTER.length], W = 1024, H = Math.round(1024 * hm / wm), m = W / wm;
  g.fillStyle = st.wall; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 400; i++) { g.fillStyle = r() < 0.5 ? "rgba(0,0,0,.04)" : "rgba(255,255,255,.08)"; g.fillRect(r() * W, r() * H, 6 + r() * 30, 3 + r() * 10); }
  g.fillStyle = st.dado; g.fillRect(0, H - 0.55 * m, W, 0.55 * m);
  g.fillStyle = "#fff6e0"; for (let x = 10; x < W; x += 0.5 * m) { g.beginPath(); g.moveTo(x, H - 0.55 * m); g.lineTo(x + 0.12 * m, H - 0.7 * m); g.lineTo(x + 0.24 * m, H - 0.55 * m); g.fill(); }
  const ink = "#241726";
  const win = (cx: number, cy: number) => {
    g.fillStyle = "#3a2a2a"; g.fillRect(cx - 0.4 * m, cy - 0.45 * m, 0.8 * m, 0.9 * m);
    g.strokeStyle = "#7a4a2a"; g.lineWidth = 0.12 * m; g.strokeRect(cx - 0.4 * m, cy - 0.45 * m, 0.8 * m, 0.9 * m);
    g.strokeStyle = "#c9c4b8"; g.lineWidth = 0.04 * m; for (let k = -1; k <= 1; k++) { g.beginPath(); g.moveTo(cx + k * 0.2 * m, cy - 0.45 * m); g.lineTo(cx + k * 0.2 * m, cy + 0.45 * m); g.stroke(); }
    g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(cx - 0.46 * m, cy - 0.51 * m, 0.92 * m, 1.02 * m);
  };
  const nW = Math.max(1, Math.floor(wm / 2.4));
  for (let i = 0; i < nW; i++) {
    const cx = ((i + 0.5) / nW) * W;
    if (door && i === Math.floor(nW / 2)) {
      const dw = 1.2 * m, dh = 2.1 * m, x0 = cx - dw / 2, y0 = H - dh;
      g.fillStyle = st.door; g.fillRect(x0, y0, dw, dh);
      g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(cx - 3, y0, 6, dh);
      for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { g.fillStyle = "#d9b04a"; g.beginPath(); g.arc(cx + s * dw * 0.25, y0 + dh * (0.25 + k * 0.25), 6, 0, 7); g.fill(); }
      g.strokeStyle = "#e8c45a"; g.lineWidth = 0.1 * m; g.strokeRect(x0 - 0.06 * m, y0 - 0.06 * m, dw + 0.12 * m, dh + 0.06 * m);
      g.strokeStyle = ink; g.lineWidth = 7; g.strokeRect(x0 - 0.12 * m, y0 - 0.12 * m, dw + 0.24 * m, dh + 0.12 * m);
      // toran: string of mango leaves and marigolds over the door
      for (let k = 0; k <= 10; k++) {
        const x = x0 - 0.1 * m + k * (dw + 0.2 * m) / 10, y = y0 - 0.18 * m;
        g.fillStyle = "#3f8a3a"; g.beginPath(); g.ellipse(x, y + 0.14 * m, 0.05 * m, 0.13 * m, 0, 0, 7); g.fill();
        g.fillStyle = "#f29a1e"; g.beginPath(); g.arc(x, y, 0.06 * m, 0, 7); g.fill();
      }
      // painted swastik + kumkum marks beside the door
      for (const s of [-1, 1]) { g.fillStyle = "#c0202a"; g.beginPath(); g.arc(cx + s * (dw / 2 + 0.35 * m), y0 + 0.5 * m, 0.1 * m, 0, 7); g.fill(); }
    } else win(cx, H - 1.6 * m);
  }
  g.fillStyle = "rgba(0,0,0,.12)"; g.fillRect(0, 0, W, 0.18 * m); // eave shade line
});
const shrineFace = () => ctex("shrineFace", 512, 512, (g) => {
  g.fillStyle = "#f4efe2"; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#e9a23a"; g.fillRect(0, 0, 512, 40); g.fillRect(0, 472, 512, 40);
  // arched niche
  g.fillStyle = "#8a1c22"; g.beginPath(); g.moveTo(130, 470); g.lineTo(130, 220); g.quadraticCurveTo(256, 60, 382, 220); g.lineTo(382, 470); g.closePath(); g.fill();
  g.strokeStyle = "#241726"; g.lineWidth = 12; g.stroke();
  g.strokeStyle = "#e8b532"; g.lineWidth = 8; g.beginPath(); g.moveTo(150, 470); g.lineTo(150, 228); g.quadraticCurveTo(256, 92, 362, 228); g.lineTo(362, 470); g.stroke();
  // folk murti: kumkum-red form with silver eyes and a nose ring, draped in a chundadi
  g.fillStyle = "#d9442a"; g.beginPath(); g.ellipse(256, 330, 70, 100, 0, 0, 7); g.fill();
  g.fillStyle = "#b8202a"; g.beginPath(); g.moveTo(176, 470); g.quadraticCurveTo(256, 250, 336, 470); g.fill();
  for (let i = 0; i < 14; i++) { g.fillStyle = "#ffe08a"; g.beginPath(); g.arc(196 + (i % 7) * 20, 400 + Math.floor(i / 7) * 34, 4, 0, 7); g.fill(); }
  for (const s of [-1, 1]) { g.fillStyle = "#f4f4f8"; g.beginPath(); g.ellipse(256 + s * 28, 300, 20, 13, 0, 0, 7); g.fill(); g.fillStyle = "#241726"; g.beginPath(); g.arc(256 + s * 28, 300, 6, 0, 7); g.fill(); }
  g.fillStyle = "#e8b532"; g.beginPath(); g.moveTo(206, 250); g.lineTo(226, 200); g.lineTo(256, 230); g.lineTo(286, 200); g.lineTo(306, 250); g.closePath(); g.fill();
  g.strokeStyle = "#e8b532"; g.lineWidth = 4; g.beginPath(); g.arc(272, 340, 12, 0, 7); g.stroke();
  // trishuls painted on both sides
  for (const x of [70, 442]) {
    g.strokeStyle = "#c0202a"; g.lineWidth = 8; g.beginPath(); g.moveTo(x, 420); g.lineTo(x, 170); g.stroke();
    g.beginPath(); g.moveTo(x - 30, 200); g.quadraticCurveTo(x - 30, 230, x, 230); g.quadraticCurveTo(x + 30, 230, x + 30, 200); g.stroke();
    g.beginPath(); g.moveTo(x, 150); g.lineTo(x, 175); g.stroke();
  }
});
const jute = () => ctex("jute", 256, 256, (g) => {
  g.fillStyle = "#cfa86a"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "#a8834a"; g.lineWidth = 6;
  for (let i = -256; i < 512; i += 22) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 256, 256); g.stroke(); g.beginPath(); g.moveTo(i + 256, 0); g.lineTo(i, 256); g.stroke(); }
});

const M = {
  earth: () => lam("earthV", () => ({ map: rep(earth(), 6, 6) })),
  grass: () => lam("grassV", () => ({ map: rep(grassHD(), 150, 150) })),
  crops: () => lam("cropsV", () => ({ map: rep(crops(), 1, 1) })),
  bund: () => lam("bundV", () => ({ color: "#b89466" })),
  white: () => lam("lime", () => ({ color: "#f4efe2" })),
  saffron: () => lam("saffron", () => ({ color: "#e9a23a" })),
  red: () => lam("redV", () => ({ color: "#c0283a" })),
  gold: () => lam("goldV", () => ({ color: "#e8b532" })),
  wood: () => lam("woodV", () => ({ color: "#8a5a34" })),
  bark: () => lam("barkV", () => ({ color: "#6e4a34" })),
  hay: () => lam("hayV", () => ({ color: "#e6c26a" })),
  hill: () => lam("hillV", () => ({ color: "#9aa86a" })),
  stone: () => lam("stoneV", () => ({ color: "#c9b79a" })),
};
const leaf = (k: number) => lam("leaf" + k, () => ({ color: ["#5f9a45", "#4f8a3c", "#6fa94e", "#7aa64a"][k % 4] }));
const at = (x: number, y: number, z: number, ry = 0, s = 1) => new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), ry), V(s, s, s));

/** Gujarati village house: plastered walls, painted front, clay-tile gable roof with deep eaves, otla (front plinth) */
const house = (b: Batch, x: number, z: number, yaw: number, w: number, d: number, h: number, si: number) => {
  const m = at(x, 0, z, yaw), hw = w / 2, hd = d / 2, rh = d * 0.32, o = 0.6;
  const front = lam(`hf${si}_${w}_${h}`, () => ({ map: faceTex(si, w, h, true) }));
  const side = lam(`hs${si}_${d}_${h}`, () => ({ map: faceTex(si, d, h, false) }));
  const back = lam(`hb${si}_${w}_${h}`, () => ({ map: faceTex(si, w, h, false) }));
  const wall = lam("wallp" + si, () => ({ color: PLASTER[si % PLASTER.length].wall }));
  b.add(quad(V(-hw, 0, hd), V(hw, 0, hd), V(hw, h, hd), V(-hw, h, hd)), front, m);
  b.add(quad(V(hw, 0, -hd), V(-hw, 0, -hd), V(-hw, h, -hd), V(hw, h, -hd)), back, m);
  b.add(quad(V(-hw, 0, -hd), V(-hw, 0, hd), V(-hw, h, hd), V(-hw, h, -hd)), side, m);
  b.add(quad(V(hw, 0, hd), V(hw, 0, -hd), V(hw, h, -hd), V(hw, h, hd)), side, m);
  b.add(tri(V(-hw, h, -hd), V(-hw, h, hd), V(-hw, h + rh, 0)), wall, m);
  b.add(tri(V(hw, h, hd), V(hw, h, -hd), V(hw, h + rh, 0)), wall, m);
  const rm = lam("roofV", () => ({ map: roofHD("#c9775a"), side: THREE.DoubleSide }));
  const ru = (w + 2 * o) / 3, rv = Math.hypot(hd + o, rh) / 3;
  b.add(quad(V(-hw - o, h - 0.2, hd + o), V(hw + o, h - 0.2, hd + o), V(hw + o, h + rh, 0), V(-hw - o, h + rh, 0), ru, rv), rm, m);
  b.add(quad(V(hw + o, h - 0.2, -hd - o), V(-hw - o, h - 0.2, -hd - o), V(-hw - o, h + rh, 0), V(hw + o, h + rh, 0), ru, rv), rm, m);
  b.add(boxGeo(V(-hw - o, h + rh - 0.05, -0.12), V(hw + o, h + rh + 0.14, 0.12)), lam("ridgeV", () => ({ color: "#9a5038" })), m);
  b.add(boxGeo(V(-hw - 0.3, 0, hd), V(hw + 0.3, 0.42, hd + 1.1)), M.stone(), m); // otla
  for (const s of [-1, 1]) b.add(boxGeo(V(s * (hw - 0.1) - 0.1, 0.42, hd + 0.85), V(s * (hw - 0.1) + 0.1, h - 0.15, hd + 1.05)), M.wood(), m); // veranda posts
};
const tree = (b: Batch, x: number, z: number, s: number, seed: number) => {
  const trunk = new THREE.CylinderGeometry(0.28 * s, 0.45 * s, 4 * s, 10).translate(0, 2 * s, 0);
  b.add(trunk, M.bark(), at(x, 0, z));
  const blobs: [number, number, number, number][] = [[0, 5.2, 0, 2.6], [1.8, 4.6, 0.6, 2.0], [-1.7, 4.8, -0.4, 2.1], [0.4, 6.6, -0.3, 1.9], [-0.6, 4.4, 1.5, 1.8], [0.8, 4.5, -1.6, 1.8]];
  blobs.forEach(([bx, by, bz, r], i) => b.add(new THREE.IcosahedronGeometry(r * s, 2), leaf(seed + i), at(x + bx * s, by * s, z + bz * s)));
};
const hay = (b: Batch, x: number, z: number, s: number) => {
  b.add(new THREE.CylinderGeometry(1.1 * s, 1.3 * s, 1.4 * s, 14).translate(0, 0.7 * s, 0), M.hay(), at(x, 0, z));
  b.add(new THREE.ConeGeometry(1.25 * s, 1.5 * s, 14).translate(0, 2.15 * s, 0), M.hay(), at(x, 0, z));
};
/** roadside deri: plinth, lime-washed cell with the painted niche, stepped shikhara, kalash, flag pole */
const deri = (b: Batch, c: [number, number, number], s: number, face = 0) => {
  const m = at(c[0], 0, c[2], face, s);
  b.add(boxGeo(V(-1.3, 0, -1.1), V(1.3, 0.45, 1.1)), M.stone(), m);
  b.add(boxGeo(V(-1.0, 0.45, -0.85), V(1.0, 0.55, 0.85)), M.saffron(), m);
  b.add(boxGeo(V(-0.85, 0.55, -0.7), V(0.85, 2.2, 0.7)), M.white(), m);
  b.add(quad(V(-0.85, 0.55, 0.701), V(0.85, 0.55, 0.701), V(0.85, 2.2, 0.701), V(-0.85, 2.2, 0.701)), lam("shrineFace", () => ({ map: shrineFace() })), m);
  b.add(boxGeo(V(-1.0, 2.2, -0.85), V(1.0, 2.42, 0.85)), M.saffron(), m);
  for (let i = 0; i < 3; i++) { const r = 0.95 - i * 0.22; b.add(boxGeo(V(-r, 2.42 + i * 0.36, -r * 0.85), V(r, 2.72 + i * 0.36, r * 0.85)), i % 2 ? M.saffron() : M.white(), m); }
  b.add(new THREE.ConeGeometry(0.55, 1.2, 4).rotateY(Math.PI / 4).translate(0, 4.1, 0), M.white(), m);
  b.add(new THREE.SphereGeometry(0.22, 12, 8).scale(1, 0.6, 1).translate(0, 4.75, 0), M.saffron(), m);
  b.add(new THREE.ConeGeometry(0.12, 0.38, 10).translate(0, 5.0, 0), M.gold(), m);
  b.add(boxGeo(V(-0.03, 4.6, -0.03), V(0.03, 6.4, 0.03)), M.wood(), m);
};
const charpai = (b: Batch, x: number, z: number, yaw: number) => {
  const m = at(x, 0, z, yaw);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(boxGeo(V(sx * 0.95 - 0.06, 0, sz * 0.45 - 0.06), V(sx * 0.95 + 0.06, 0.5, sz * 0.45 + 0.06)), M.wood(), m);
  b.add(boxGeo(V(-1.0, 0.38, -0.5), V(1.0, 0.46, 0.5)), M.wood(), m);
  b.add(quad(V(-0.92, 0.462, 0.42), V(0.92, 0.462, 0.42), V(0.92, 0.462, -0.42), V(-0.92, 0.462, -0.42), 4, 2), lam("juteV", () => ({ map: rep(jute(), 1, 1) })), m);
};

export const buildVillage = (root: THREE.Object3D, sets: string[] = []) => {
  const b = new Batch();
  // ground: grass everywhere, dusty square, field + bund to the east
  b.add(quad(V(-600, 0, 600), V(600, 0, 600), V(600, 0, -600), V(-600, 0, -600), 1, 1), M.grass());
  const sq = new THREE.CircleGeometry(26, 48).rotateX(-Math.PI / 2).translate(0, 0.01, -4);
  { const uv = sq.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1, uv.getY(i) * 1); }
  b.add(sq, M.earth());
  b.add(quad(V(18, 0.012, 3), V(90, 0.012, 3), V(90, 0.012, 1), V(18, 0.012, 1), 1, 1), M.earth()); // cart track to the fields
  b.add(quad(V(27, 0.02, 30), V(90, 0.02, 30), V(90, 0.02, -40), V(27, 0.02, -40), 8, 9), M.crops());
  b.add(boxGeo(V(24.2, 0, -40), V(26.8, 0.3, 30)), M.bund());
  // shrine + field shrine
  deri(b, SHRINE, 1, 0);
  deri(b, FIELD_SHRINE, 0.55, Math.PI / 2);
  // houses around the square (front faces turned toward it)
  const H: [number, number, number, number, number, number][] = [
    [-15, -19, 0.15, 8, 6, 3.6], [-5, -21, 0, 7, 6, 3.2], [6, -20, -0.05, 8, 6, 3.8], [16, -16, -0.5, 7, 6, 3.4],
    [-21, -8, 1.2, 7, 6, 3.4], [-20, 5, 1.6, 8, 6, 3.6], [-13, 15, 2.6, 7, 6, 3.3], [17, 12, -2.2, 7, 6, 3.4],
    [-28, -24, 0.5, 7, 6, 3.4], [2, -32, 0, 8, 6, 3.6], [-16, -33, 0.1, 7, 6, 3.2], [14, -30, -0.2, 7, 6, 3.4],
  ];
  H.forEach(([x, z, yaw, w, d, h], i) => house(b, x, z, yaw, w, d, h, i));
  // trees: the neem on the square, others around; tree clumps further out
  tree(b, NEEM[0], NEEM[2], 1.15, 0);
  for (const [x, z, s, k] of [[11, -10, 0.9, 1], [-12, 6, 0.85, 2], [22, -8, 0.8, 3], [30, -26, 1.0, 1], [34, 22, 0.9, 2], [-30, -6, 1.0, 3], [-4, 24, 0.9, 0], [8, 22, 0.8, 1]] as const) tree(b, x, z, s, k);
  const CLEAR: [number, number, number][] = [];
  if (sets.includes("carcass")) CLEAR.push([CARCASS[0], CARCASS[2], 22]);
  if (sets.includes("plain")) CLEAR.push([PLAIN[0], PLAIN[2], 48]);
  if (sets.includes("peak")) CLEAR.push([PEAK[0], PEAK[2], 30]);
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + 0.2, d = 70 + ((i * 37) % 50), x = Math.cos(a) * d + 10, z = Math.sin(a) * d;
    if (CLEAR.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r)) continue;
    tree(b, x, z, 1.2 + ((i * 13) % 5) * 0.15, i);
  }
  charpai(b, NEEM[0] + 1.6, NEEM[2] + 1.8, 0.25);
  for (const [x, z, s] of [[40, 18, 1], [44, 14, 0.9], [60, -30, 1.1], [22, 8, 0.8]] as const) hay(b, x, z, s);
  // low hills on the horizon
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2, d = 320 + (i % 3) * 40;
    b.add(new THREE.SphereGeometry(1, 20, 10).scale(90 + (i % 4) * 20, 22 + (i % 3) * 8, 60), M.hill(), at(Math.cos(a) * d, -6, Math.sin(a) * d));
  }
  b.build(root);
  const out: Record<string, THREE.Object3D> = {};
  for (const k of sets) {
    const fn = SETS[k];
    if (!fn) continue;
    const g = new THREE.Group(), bb = new Batch();
    fn(bb, g);
    bb.build(g);
    g.visible = false;
    root.add(g);
    out[k] = g;
  }
  return out;
};

export { Pen };

// ================= extra sets for Parts 2-8 (built only when an episode lists them; shown per shot) =================
const sign = (key: string, w: number, h: number, bg: string, fg: string, rows: [string, number][], border = "#241726") => ctex("sign_" + key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = border; g.lineWidth = Math.max(10, w * 0.02); g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, w - g.lineWidth, h - g.lineWidth);
  g.strokeStyle = fg; g.lineWidth = 4; g.strokeRect(w * 0.035, w * 0.035, w - w * 0.07, h - w * 0.07);
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  const tot = rows.reduce((a, [, s]) => a + s * 1.25, 0);
  let y = h / 2 - tot / 2;
  for (const [t, sz] of rows) { g.font = `700 ${sz}px "Noto Serif Gujarati", "Kumar One", sans-serif`; y += sz * 0.625; g.fillText(t, w / 2, y); y += sz * 0.625; }
});
const rock = (b: Batch, x: number, y: number, z: number, s: number, k = 0) =>
  b.add(new THREE.IcosahedronGeometry(1, 1).scale(s * 1.3, s * 0.8, s), lam("rockV" + (k % 3), () => ({ color: ["#a89a88", "#968a7c", "#b8aa94"][k % 3] })), at(x, y, z, k * 1.7));
const banyan = (b: Batch, x: number, z: number, s: number) => {
  tree(b, x, z, s, 1);
  for (let i = 0; i < 9; i++) { const a = i * 0.7, r = (1.5 + (i % 3)) * s; b.add(boxGeo(V(-0.04, 0, -0.04), V(0.04, 4.2 * s, 0.04)), M.bark(), at(x + Math.cos(a) * r, 0, z + Math.sin(a) * r)); }
};
const linga = (b: Batch, c: [number, number, number]) => {
  const m = at(c[0], 0, c[2]);
  b.add(boxGeo(V(-1.6, 0, -1.6), V(1.6, 0.35, 1.6)), M.stone(), m);
  b.add(new THREE.CylinderGeometry(0.85, 0.95, 0.35, 24).translate(0, 0.52, 0), lam("yoniV", () => ({ color: "#3a3a44" })), m);
  b.add(boxGeo(V(0.7, 0.42, -0.12), V(1.35, 0.6, 0.12)), lam("yoniV", () => ({ color: "#3a3a44" })), m);
  b.add(new THREE.CylinderGeometry(0.36, 0.4, 0.8, 24).translate(0, 1.05, 0), lam("lingaV", () => ({ color: "#2e2e38" })), m);
  b.add(new THREE.SphereGeometry(0.36, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 1.45, 0), lam("lingaV", () => ({ color: "#2e2e38" })), m);
  for (let i = 0; i < 3; i++) b.add(boxGeo(V(-0.37, 1.2 + i * 0.09, -0.02), V(0.37, 1.24 + i * 0.09, 0.38)), M.white(), m); // tripundra
  b.add(new THREE.TorusGeometry(0.42, 0.06, 8, 24).rotateX(Math.PI / 2).translate(0, 0.9, 0), lam("garlandV", () => ({ color: "#f29a1e" })), m);
};
/** temple: plinth, pillared mandapa with dome, garbhagriha with the painted murti, tall stepped shikhara, flags */
const temple = (b: Batch, c: [number, number, number]) => {
  const m = at(c[0], 0, c[2]);
  b.add(boxGeo(V(-9, 0, -10), V(9, 1.0, 6)), M.stone(), m);
  for (let i = 0; i < 4; i++) b.add(boxGeo(V(-3, 0, 6 + i * 0.5), V(3, 1.0 - i * 0.25, 6.5 + i * 0.5)), M.stone(), m); // steps
  // mandapa: 3 x 2 pillars, flat roof, dome
  for (const x of [-4.5, 0 - 1.8, 1.8, 4.5]) for (const z of [-1, 4.8]) b.add(new THREE.CylinderGeometry(0.3, 0.34, 4.2, 12).translate(x, 3.1, z), M.white(), m);
  b.add(boxGeo(V(-5.6, 5.2, -2.2), V(5.6, 5.8, 5.8)), M.saffron(), m);
  b.add(new THREE.SphereGeometry(3.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.75, 1).translate(0, 5.8, 1.8), M.white(), m);
  b.add(new THREE.ConeGeometry(0.3, 0.9, 12).translate(0, 8.6, 1.8), M.gold(), m);
  // garbhagriha + shikhara
  b.add(boxGeo(V(-4, 1.0, -9), V(4, 6.4, -2)), M.white(), m);
  b.add(quad(V(-2.2, 1.0, -1.99), V(2.2, 1.0, -1.99), V(2.2, 5.4, -1.99), V(-2.2, 5.4, -1.99)), lam("shrineFace", () => ({ map: shrineFace() })), m);
  for (let i = 0; i < 6; i++) { const r = 4.2 - i * 0.6; b.add(boxGeo(V(-r, 6.4 + i * 1.3, -5.5 - r * 0.9), V(r, 7.5 + i * 1.3, -5.5 + r * 0.9)), i % 2 ? M.saffron() : M.white(), m); }
  b.add(new THREE.ConeGeometry(1.2, 3.0, 8).translate(0, 15.6, -5.5), M.white(), m);
  b.add(new THREE.SphereGeometry(0.55, 12, 8).scale(1, 0.6, 1).translate(0, 17.2, -5.5), M.saffron(), m);
  b.add(new THREE.ConeGeometry(0.25, 0.8, 10).translate(0, 17.8, -5.5), M.gold(), m);
  b.add(boxGeo(V(-0.05, 17, -5.55), V(0.05, 21, -5.45)), M.wood(), m);
};
const gate = (b: Batch, x: number, z: number, w: number, txt = "શ્રી અમરત બાપાનાં મેલડી મા", key = "gate") => {
  const m = at(x, 0, z);
  for (const s of [-1, 1]) { b.add(boxGeo(V(s * w / 2 - 0.5, 0, -0.5), V(s * w / 2 + 0.5, 6.2, 0.5)), M.saffron(), m); b.add(new THREE.ConeGeometry(0.6, 1.4, 4).rotateY(Math.PI / 4).translate(s * w / 2, 6.9, 0), M.white(), m); }
  b.add(boxGeo(V(-w / 2 - 0.6, 5.0, -0.35), V(w / 2 + 0.6, 6.6, 0.35)), M.white(), m);
  b.add(quad(V(-w / 2, 5.05, 0.36), V(w / 2, 5.05, 0.36), V(w / 2, 6.55, 0.36), V(-w / 2, 6.55, 0.36)),
    lam("gateSign" + key, () => ({ map: sign(key, 2048, 340, "#b8202a", "#ffe08a", [[txt, 150]], "#7a1018") })), m);
};
/** Mata-ni-pachedi: maroon kalamkari cloth with the goddess on her goat in the middle (1024 x 1400) */
const pachediTex = () => ctex("pachedi", 1024, 1400, (g, r) => {
  g.fillStyle = "#6a1a1e"; g.fillRect(0, 0, 1024, 1400);
  g.fillStyle = "#f4ead2"; g.fillRect(40, 40, 944, 1320);
  g.fillStyle = "#7a1c20"; g.fillRect(70, 70, 884, 1260);
  for (let i = 0; i < 22; i++) for (const [y, c] of [[54, "#f4ead2"], [1346, "#f4ead2"]] as const) { g.fillStyle = c; g.beginPath(); g.arc(60 + i * 43, y, 10, 0, 7); g.fill(); }
  for (let i = 0; i < 30; i++) for (const x of [54, 970]) { g.fillStyle = "#241726"; g.beginPath(); g.arc(x, 60 + i * 44, 8, 0, 7); g.fill(); }
  // rows of little devotees + lamps above and below
  for (const y of [190, 1210]) for (let i = 0; i < 9; i++) {
    const x = 130 + i * 96; g.fillStyle = "#f4ead2"; g.beginPath(); g.arc(x, y - 40, 18, 0, 7); g.fill();
    g.beginPath(); g.moveTo(x - 26, y + 50); g.lineTo(x, y - 20); g.lineTo(x + 26, y + 50); g.fill();
    g.fillStyle = "#241726"; g.beginPath(); g.arc(x, y - 40, 6, 0, 7); g.fill();
  }
  // arch over the goddess
  g.strokeStyle = "#f4ead2"; g.lineWidth = 14; g.beginPath(); g.moveTo(150, 1100); g.lineTo(150, 520); g.quadraticCurveTo(512, 220, 874, 520); g.lineTo(874, 1100); g.stroke();
  g.save(); g.translate(2, 210); g.scale(1.0, 0.95);
  goddess(new Pen(g), { sari: "#c0283a", blouse: "#e8a02a", vahan: "goat", arms: 8, weapons: ["abhaya", "lotus", "shield", "bell", "chakra", "gada", "trishul", "sword"], seed: 2 });
  g.restore();
  void r;
});
// ================= Season 2 sets (Parts 9-20) =================
const sandstone = () => lam("sandstoneV", () => ({ map: rep(stoneHD("sandHD", ["#d9c29a", "#cfb68c", "#e0caa4", "#c8ae84"], "#a8916c"), 1, 1) }));
const tiled = (key: string, t: () => THREE.Texture, u: number, v: number) => lam(key, () => ({ map: rep(t(), u, v) }));
const sand = () => ctex("sandT", 512, 512, (g, r) => {
  g.fillStyle = "#e6c48a"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) { g.fillStyle = ["#dcb87c", "#efd29c", "#d6b072"][i % 3]; g.globalAlpha = 0.5; g.fillRect(r() * 512, r() * 512, 2 + r() * 5, 2); }
  g.globalAlpha = 0.25; g.strokeStyle = "#c49a5e"; g.lineWidth = 3;
  for (let i = 0; i < 18; i++) { const y = r() * 512; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(170, y - 14, 340, y + 14, 512, y); g.stroke(); }
});
/** carved stepwell wall: rows of niches with little deities and lotus bands */
const vavWall = () => ctex("vavWall", 1024, 512, (g) => {
  g.fillStyle = "#d4bc94"; g.fillRect(0, 0, 1024, 512);
  for (let y = 0; y < 512; y += 64) { g.fillStyle = "rgba(90,60,30,.18)"; g.fillRect(0, y, 1024, 4); }
  for (let i = 0; i < 8; i++) {
    const x = 64 + i * 128;
    g.fillStyle = "#b89c72"; g.beginPath(); g.moveTo(x - 40, 400); g.lineTo(x - 40, 210); g.quadraticCurveTo(x, 150, x + 40, 210); g.lineTo(x + 40, 400); g.closePath(); g.fill();
    g.strokeStyle = "#7a5a3a"; g.lineWidth = 6; g.stroke();
    g.fillStyle = "#8a6a46"; g.beginPath(); g.arc(x, 250, 16, 0, 7); g.fill(); g.fillRect(x - 20, 270, 40, 90);
    g.fillStyle = "#c0283a"; g.beginPath(); g.arc(x, 250, 5, 0, 7); g.fill();
  }
  for (let i = 0; i < 32; i++) { g.fillStyle = "#a8865c"; g.beginPath(); g.ellipse(16 + i * 32, 460, 14, 9, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(16 + i * 32, 80, 14, 9, 0, 0, 7); g.fill(); }
  g.strokeStyle = "#5a3a22"; g.lineWidth = 8; g.strokeRect(4, 4, 1016, 504);
});
/** palace storey: cusped jharokha arches, latticed screens, a painted band */
const palFace = (k: number) => ctex("palFace" + k, 1024, 512, (g, r) => {
  g.fillStyle = k % 2 ? "#f0dcb4" : "#ead2a6"; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#c0643a"; g.fillRect(0, 0, 1024, 40); g.fillStyle = "#3d6fb0"; g.fillRect(0, 40, 1024, 10);
  for (let i = 0; i < 4; i++) {
    const x = 128 + i * 256;
    g.fillStyle = "#e9a23a"; g.fillRect(x - 86, 420, 172, 26);
    g.fillStyle = "#5a3a2a"; g.beginPath(); g.moveTo(x - 62, 420); g.lineTo(x - 62, 210); g.quadraticCurveTo(x - 62, 130, x, 110); g.quadraticCurveTo(x + 62, 130, x + 62, 210); g.lineTo(x + 62, 420); g.closePath(); g.fill();
    g.strokeStyle = "#f7ecd2"; g.lineWidth = 4; for (let a = -60; a <= 60; a += 15) { g.beginPath(); g.moveTo(x + a, 140); g.lineTo(x + a, 420); g.stroke(); } for (let y = 160; y < 420; y += 18) { g.beginPath(); g.moveTo(x - 62, y); g.lineTo(x + 62, y); g.stroke(); }
    g.strokeStyle = "#7a3a1a"; g.lineWidth = 10; g.beginPath(); g.moveTo(x - 72, 425); g.lineTo(x - 72, 210); g.quadraticCurveTo(x - 72, 120, x, 98); g.quadraticCurveTo(x + 72, 120, x + 72, 210); g.lineTo(x + 72, 425); g.stroke();
  }
  for (let i = 0; i < 300; i++) { g.fillStyle = "rgba(120,80,40,.05)"; g.fillRect(r() * 1024, r() * 512, 20, 6); }
  g.fillStyle = "#b8682a"; g.fillRect(0, 470, 1024, 42);
});
const chhatri = (b: Batch, x: number, y: number, z: number, s: number, mat = M.white()) => {
  const m = at(x, y, z, 0, s);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(new THREE.CylinderGeometry(0.12, 0.14, 1.6, 8).translate(sx * 0.8, 0.8, sz * 0.8), mat, m);
  b.add(boxGeo(V(-1.05, 1.6, -1.05), V(1.05, 1.8, 1.05)), M.saffron(), m);
  b.add(new THREE.SphereGeometry(0.95, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 1.8, 0), mat, m);
  b.add(new THREE.ConeGeometry(0.12, 0.5, 8).translate(0, 2.95, 0), M.gold(), m);
};
const SETS2: Record<string, (b: Batch, g: THREE.Group) => void> = {
  vav: (b) => {
    const [x, , z] = VAV, H = VAV_H, st = sandstone(), wall = lam("vavWallV", () => ({ map: rep(vavWall(), 1, 1), side: THREE.DoubleSide }));
    // raised plinth around the pit (pit: x -4..4, z -14..12)
    for (const [x0, z0, x1, z1] of [[-22, -26, -4, 22], [4, -26, 22, 22], [-4, 12, 4, 22], [-4, -26, 4, -20]]) b.add(boxGeo(V(x + x0, 0, z + z0), V(x + x1, H, z + z1), 4), st);
    for (const s of [-1, 1]) b.add(boxGeo(V(x + s * 22 - (s > 0 ? 0 : 1.5), 0, z - 26), V(x + s * 22 + (s > 0 ? 1.5 : 0), H * 0.55, z + 22)), st); // ramp shoulder
    // carved inner walls
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { const z0 = z + 12 - k * 5.4, xx = x + s * 3.99; b.add(quad(V(xx, 0.2, z0 - (s > 0 ? 5.4 : 0)), V(xx, 0.2, z0 - (s > 0 ? 0 : 5.4)), V(xx, H, z0 - (s > 0 ? 0 : 5.4)), V(xx, H, z0 - (s > 0 ? 5.4 : 0))), wall); }
    // steps: from the top (z+12, y=H) down to the water (z-6)
    const N = 16;
    for (let i = 0; i < N; i++) { const z0 = z + 12 - i * (18 / N), y = H - (i + 1) * ((H - 0.35) / N); b.add(boxGeo(V(x - 4, 0, z0 - 18 / N), V(x + 4, y, z0)), st); }
    b.add(quad(V(x - 4, 0.3, z - 6), V(x + 4, 0.3, z - 6), V(x + 4, 0.3, z - 20), V(x - 4, 0.3, z - 20), 2, 3), lam("vavWater", () => ({ map: rep(water(), 1, 1), color: "#7ab0b8" })));
    // pillared pavilions spanning the pit at two landings
    for (const [zz, yb] of [[z + 4, H * 0.55], [z - 3, H * 0.2]] as const) {
      for (const s of [-1, 1]) for (const dz of [-1.2, 1.2]) b.add(new THREE.CylinderGeometry(0.22, 0.26, H + 2.2 - yb, 8).translate(x + s * 3.6, yb + (H + 2.2 - yb) / 2, zz + dz), st);
      b.add(boxGeo(V(x - 4.2, H + 2.2, zz - 1.7), V(x + 4.2, H + 2.7, zz + 1.7)), st);
      b.add(boxGeo(V(x - 4.4, H + 2.7, zz - 1.9), V(x + 4.4, H + 2.85, zz + 1.9)), M.saffron());
    }
    // octagonal well at the far end: eight pillars + a shikhara (the shrine of Ugti Meldi)
    const wz = z - 23;
    b.add(new THREE.CylinderGeometry(3.2, 3.2, 0.6, 8).translate(x, H + 0.3, wz), st);
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; b.add(new THREE.CylinderGeometry(0.2, 0.24, 3.4, 8).translate(x + Math.cos(a) * 2.8, H + 2.3, wz + Math.sin(a) * 2.8), M.white()); }
    b.add(new THREE.CylinderGeometry(3.4, 3.4, 0.5, 8).translate(x, H + 4.25, wz), M.saffron());
    for (let i = 0; i < 5; i++) { const r = 3.0 - i * 0.5; b.add(new THREE.CylinderGeometry(r * 0.85, r, 1.2, 8).translate(x, H + 5.1 + i * 1.1, wz), i % 2 ? M.saffron() : lam("vavRed", () => ({ color: "#b8442e" }))); }
    b.add(new THREE.ConeGeometry(0.9, 2.2, 8).translate(x, H + 11.6, wz), M.white());
    b.add(new THREE.ConeGeometry(0.2, 0.7, 8).translate(x, H + 13, wz), M.gold());
    b.add(boxGeo(V(x - 0.04, H + 12.6, wz - 0.04), V(x + 0.04, H + 16.4, wz + 0.04)), M.wood());
    b.add(new THREE.CylinderGeometry(1.4, 1.4, 0.7, 8).translate(x, H + 0.95, wz), M.stone());
    // neem trees and a village wall line behind
    for (const [tx, tz, s] of [[-28, -8, 1.2], [28, -16, 1.1], [-30, 18, 1.0], [30, 14, 1.15], [-12, -34, 1.0], [14, -36, 1.1]] as const) tree(b, x + tx, z + tz, s, 3);
    for (const [hx, hz, yaw] of [[-40, -30, 0.4], [-30, -44, 0.1], [40, -34, -0.4]] as const) house(b, x + hx, z + hz, yaw, 7, 6, 3.4, 1);
  },
  palace: (b) => {
    const [x, , z] = PALACE, st = sandstone();
    b.add(boxGeo(V(x - 18, 0, z - 12), V(x + 18, 0.8, z + 12), 4), st);
    for (let i = 0; i < 4; i++) b.add(boxGeo(V(x - 4, 0, z + 12 + i * 0.5), V(x + 4, 0.8 - i * 0.2, z + 12.5 + i * 0.5)), st);
    for (let k = 0; k < 7; k++) {
      const w = 13 - k * 1.25, d = 8 - k * 0.7, y0 = 0.8 + k * 3.0;
      const face = lam("palFaceV" + (k % 2), () => ({ map: rep(palFace(k % 2), 1, 1) }));
      b.add(quad(V(x - w, y0, z + d), V(x + w, y0, z + d), V(x + w, y0 + 3, z + d), V(x - w, y0 + 3, z + d), Math.max(1, Math.round(w / 4)), 1), face);
      for (const s of [-1, 1]) b.add(quad(V(x + s * w, y0, z + s * d), V(x + s * w, y0, z - s * d), V(x + s * w, y0 + 3, z - s * d), V(x + s * w, y0 + 3, z + s * d), Math.max(1, Math.round(d / 4)), 1), face);
      b.add(boxGeo(V(x - w - 0.4, y0 + 2.8, z - d - 0.4), V(x + w + 0.4, y0 + 3.1, z + d + 0.4)), M.saffron());
      b.add(boxGeo(V(x - w + 0.1, y0, z - d + 0.1), V(x + w - 0.1, y0 + 2.8, z - d + 0.3)), lam("palBack", () => ({ color: "#e2c89c" })));
      if (k < 6) for (const s of [-1, 1]) chhatri(b, x + s * (w - 0.9), y0 + 3.1, z + d - 0.9, 0.75);
    }
    const top = 0.8 + 7 * 3.0;
    b.add(new THREE.SphereGeometry(2.6, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.15, 1).translate(x, top + 0.1, z), M.white());
    b.add(new THREE.ConeGeometry(0.35, 1.4, 10).translate(x, top + 3.5, z), M.gold());
    b.add(boxGeo(V(x - 0.05, top + 3.2, z - 0.05), V(x + 0.05, top + 6.6, z + 0.05)), M.wood());
    for (const [tx, tz] of [[-26, -6], [26, -8], [-30, 10], [30, 12], [-12, 24], [14, 26]] as const) tree(b, x + tx, z + tz, 1.1, 1);
  },
  ruin: (b) => {
    const [x, , z] = PALACE, st = sandstone();
    b.add(boxGeo(V(x - 18, 0, z - 12), V(x + 18, 0.8, z + 12), 4), st);
    const face = lam("palFaceV0", () => ({ map: rep(palFace(0), 1, 1) }));
    b.add(quad(V(x - 13, 0.8, z + 8), V(x + 13, 0.8, z + 8), V(x + 13, 3.8, z + 8), V(x - 13, 3.8, z + 8), 3, 1), face);
    // broken upper walls: jagged blocks
    for (let i = 0; i < 13; i++) { const h = 0.6 + ((i * 7) % 5) * 0.55; b.add(boxGeo(V(x - 12 + i * 1.9, 3.8, z + 7.2), V(x - 10.4 + i * 1.9, 3.8 + h, z + 8)), st); }
    for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 3 + (i % 5) * 1.6; rock(b, x + Math.cos(a) * r * 2.2, 0.6, z + 12 + Math.sin(a) * r * 0.6, 0.5 + (i % 3) * 0.3, i); }
    for (const px of [-8, -4, 4, 8]) { b.add(boxGeo(V(x + px - 0.06, 0, z + 9.6), V(x + px + 0.06, 9, z + 9.72)), M.wood()); }
    for (const yy of [3, 6]) b.add(boxGeo(V(x - 8.4, yy, z + 9.6), V(x + 8.4, yy + 0.1, z + 9.72)), M.wood());
    for (const [tx, tz] of [[-26, -6], [26, -8], [-30, 10], [30, 12], [-12, 24], [14, 26]] as const) tree(b, x + tx, z + tz, 1.1, 1);
  },
  raj: (b) => {
    const [x, , z] = RAJ, sm = lam("sandV", () => ({ map: rep(sand(), 8, 8) }));
    b.add(new THREE.CircleGeometry(70, 48).rotateX(-Math.PI / 2).translate(x, 0.02, z), sm);
    for (let i = 0; i < 14; i++) { const a = i * 2.3, d = 26 + (i % 4) * 10; b.add(new THREE.SphereGeometry(1, 20, 10).scale(9 + (i % 3) * 4, 2.2 + (i % 2), 6 + (i % 3) * 2), sm, at(x + Math.cos(a) * d, -0.6, z + Math.sin(a) * d)); }
    // the rocky hill with a path and a chhatri on top
    const [hx, hy, hz] = RAJ_TOP;
    b.add(new THREE.CylinderGeometry(7, 13, hy, 9).translate(hx, hy / 2, hz), lam("rajRock", () => ({ color: "#b8865a" })));
    for (let i = 0; i < 22; i++) { const a = i * 0.8, r = 9 + (i % 4) * 1.5; if (Math.sin(a) > 0.5) continue; rock(b, hx + Math.cos(a) * r, 0.2 + (i % 3) * 1.2, hz + Math.sin(a) * r, 0.9 + (i % 3) * 0.5, i); }
    for (let i = 0; i < 12; i++) b.add(boxGeo(V(hx - 1.2, 0, hz + 13 - i * 0.55), V(hx + 1.2, (i + 1) * (hy / 12), hz + 13.55 - i * 0.55)), lam("rajStep", () => ({ color: "#c9a272" })));
    chhatri(b, hx, hy, hz, 1.6, lam("rajChh", () => ({ color: "#e6c08e" })));
    for (let i = 0; i < 6; i++) { const a = i * 1.1; b.add(new THREE.ConeGeometry(40 + (i % 3) * 10, 30 + (i % 2) * 14, 6).translate(0, 14, 0), lam("rajHill", () => ({ color: "#c49a6a" })), at(x + Math.sin(a) * 110, -2, z - 70 - Math.cos(a) * 40, i)); }
    for (const [tx, tz] of [[-16, 10], [18, 6], [-24, -6], [22, -18]] as const) tree(b, x + tx, z + tz, 0.8, 4);
  },
  slope: (b) => {
    const [x, , z] = SLOPE, em = M.earth();
    b.add(quad(V(x - 40, 2.4, z + 4), V(x - 20, 2.4, z + 4), V(x - 20, 2.4, z - 4), V(x - 40, 2.4, z - 4), 2, 1), em);
    b.add(quad(V(x - 20, 2.4, z + 4), V(x + 20, 0.01, z + 4), V(x + 20, 0.01, z - 4), V(x - 20, 2.4, z - 4), 4, 1), em);
    for (const s of [-1, 1]) {
      b.add(quad(V(x - 40, 0, z + s * 4), V(x + 20, 0, z + s * 4), V(x - 20, 2.4, z + s * 4), V(x - 40, 2.4, z + s * 4)), lam("slopeSide", () => ({ color: "#b89466", side: THREE.DoubleSide })));
      for (let i = 0; i < 10; i++) rock(b, x - 36 + i * 5.5, 0.1, z + s * (6 + (i % 3)), 0.6 + (i % 3) * 0.3, i);
    }
    b.add(boxGeo(V(x - 40, 0, z - 30), V(x - 20, 2.4, z - 4)), lam("slopeHill", () => ({ color: "#a89a6a" })));
    for (const [tx, tz, s] of [[-30, -14, 1.0], [-10, -16, 0.9], [8, -12, 1.0], [26, -20, 1.1], [-48, -10, 0.9]] as const) tree(b, x + tx, z + tz, s, 2);
  },
  sanctum: (b) => {
    const [x, , z] = SANCTUM;
    const marble = lam("marbleV", () => ({ map: rep(ctex("marbleT", 512, 512, (g) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? "#f2ece0" : "#c9b8a0"; g.fillRect(i * 128, j * 128, 128, 128); } }), 6, 4) }));
    b.add(quad(V(x - 8, 0.02, z + 8), V(x + 8, 0.02, z + 8), V(x + 8, 0.02, z - 6), V(x - 8, 0.02, z - 6)), marble);
    const wallM = lam("sancWall", () => ({ color: "#e9c88a" }));
    b.add(boxGeo(V(x - 8, 0, z - 6.4), V(x + 8, 9, z - 6)), wallM);
    for (const s of [-1, 1]) b.add(boxGeo(V(x + s * 8 - 0.2, 0, z - 6.4), V(x + s * 8 + 0.2, 9, z + 8)), wallM);
    b.add(boxGeo(V(x - 8.2, 9, z - 6.4), V(x + 8.2, 9.4, z + 8)), lam("sancCeil", () => ({ color: "#c0643a" })));
    // gold arched frame around the niche + silver throne
    const gold = M.gold();
    for (const s of [-1, 1]) b.add(boxGeo(V(x + s * 2.6 - 0.3, 0, z - 5.9), V(x + s * 2.6 + 0.3, 5.2, z - 5.5)), gold);
    b.add(new THREE.TorusGeometry(2.6, 0.28, 8, 24, Math.PI).translate(x, 5.2, z - 5.7), gold);
    b.add(boxGeo(V(x - 2.3, 0, z - 5.9), V(x + 2.3, 7.6, z - 5.98)), lam("nicheBg", () => ({ color: "#8a1c22" })));
    b.add(boxGeo(V(x - 1.8, 0, z - 5.5), V(x + 1.8, 0.9, z - 3.8)), lam("silverV", () => ({ color: "#d8d8e0" })));
    for (const s of [-1, 1]) { b.add(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6).translate(x + s * 4.5, 7.9, z + 3), M.wood()); b.add(new THREE.ConeGeometry(0.35, 0.6, 12, 1, true).translate(x + s * 4.5, 6.6, z + 3), gold); }
    // a row of brass lamps on stands
    for (const s of [-1, 1]) { b.add(new THREE.CylinderGeometry(0.06, 0.25, 1.3, 10).translate(x + s * 3.4, 0.65, z - 3.2), gold); b.add(new THREE.CylinderGeometry(0.3, 0.12, 0.15, 12).translate(x + s * 3.4, 1.35, z - 3.2), gold); }
  },
  marida: (b) => {
    const [x, , z] = MARIDA;
    b.add(quad(V(x - 24, 0.02, z + 18), V(x + 24, 0.02, z + 18), V(x + 24, 0.02, z - 16), V(x - 24, 0.02, z - 16), 1, 1), lam("courtM", () => ({ map: rep(ctex("courtMT", 512, 512, (g) => {
      g.fillStyle = "#f0e6d6"; g.fillRect(0, 0, 512, 512);
      g.strokeStyle = "#d6c4a8"; g.lineWidth = 5; for (let i = 0; i <= 512; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
    }), 12, 9) })));
    temple(b, MARIDA);
    // golden shikhara caps for the Marida temple
    for (const xx of [-4, 4]) b.add(new THREE.SphereGeometry(1.2, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).translate(x + xx, 5.8, z + 1.8), M.gold());
    for (const [x0, z0, x1, z1] of [[-24, 18, -5, 18], [5, 18, 24, 18], [-24, -16, 24, -16], [-24, -16, -24, 18], [24, -16, 24, 18]]) b.add(boxGeo(V(x + Math.min(x0, x1) - 0.3, 0, z + Math.min(z0, z1) - 0.3), V(x + Math.max(x0, x1) + 0.3, 1.8, z + Math.max(z0, z1) + 0.3)), M.white());
    gate(b, x, z + 18, 10, "શ્રી રાજરાજેશ્વરી મેલડી મા · મરીડા", "gateM");
    for (const s of [-1, 1]) { b.add(boxGeo(V(x + s * 3.6 - 0.6, 0, z + 8.6), V(x + s * 3.6 + 0.6, 0.9, z + 9.8)), M.stone()); b.add(new THREE.SphereGeometry(0.55, 12, 8).scale(0.8, 1.1, 1.2).translate(x + s * 3.6, 1.4, z + 9.2), M.gold()); } // lions (stylised)
    for (const [tx, tz] of [[-28, -6], [28, -4], [-30, 12], [30, 14], [-10, -26], [12, -28]] as const) tree(b, x + tx, z + tz, 1.0, 2);
    for (const [hx, hz, yaw] of [[-40, 30, 0.6], [40, 30, -0.6], [-44, 4, 1.3]] as const) house(b, x + hx, z + hz, yaw, 7, 6, 3.4, 2);
  },
};
const SETS: Record<string, (b: Batch, g: THREE.Group) => void> = {
  ...SETS2,
  pachedi: (b) => {
    const m = at(PACHEDI[0], 0, PACHEDI[2], PACHEDI_YAW);
    for (const s of [-1, 1]) b.add(boxGeo(V(s * 1.7 - 0.07, 0, -0.07), V(s * 1.7 + 0.07, 4.8, 0.07)), M.wood(), m);
    b.add(boxGeo(V(-1.9, 4.6, -0.07), V(1.9, 4.74, 0.07)), M.wood(), m);
    b.add(quad(V(-1.55, 0.6, 0.08), V(1.55, 0.6, 0.08), V(1.55, 4.84 - 0.25, 0.08), V(-1.55, 4.84 - 0.25, 0.08)), lam("pachediV", () => ({ map: pachediTex(), side: THREE.DoubleSide })), m);
  },
  peak: (b) => {
    const [x, , z] = PEAK;
    for (let i = 0; i < 26; i++) { const a = Math.PI * (1.05 + 0.9 * ((i * 0.618) % 1)), r = 6 + (i % 5) * 3.5; rock(b, x + Math.cos(a) * r, -0.4, z - 2 + Math.sin(a) * r, 1.0 + (i % 4) * 0.8, i); }
    for (let i = 0; i < 7; i++) { const a = -1.2 + i * 0.4, d = 70 + (i % 2) * 20; b.add(new THREE.ConeGeometry(30 + (i % 3) * 8, 48 + (i % 3) * 14, 7).translate(0, 22, 0), M.hill(), at(x + Math.sin(a) * d, -2, z - Math.cos(a) * d, i)); }
    banyan(b, x - 4.5, z - 5, 1.3);
    linga(b, PEAK);
  },
  heaven: (b) => {
    const [x, y, z] = HEAVEN;
    const cl = lam("cloudV", () => ({ color: "#f6f4fb" }));
    for (let i = 0; i < 70; i++) { const a = i * 2.39, r = Math.sqrt(i / 70) * 30; b.add(new THREE.SphereGeometry(1, 16, 10).scale(5 + (i % 4), 1.5 + (i % 3) * 0.35, 5 + (i % 3)), cl, at(x + Math.cos(a) * r, y - 1.5, z + Math.sin(a) * r)); }
    b.add(new THREE.CylinderGeometry(30, 30, 0.4, 48).translate(x, y - 0.2, z), cl);
    const gold = lam("goldPal", () => ({ color: "#efc24a" })), red = lam("palRed", () => ({ color: "#c0384a" }));
    const m = at(x, y, z - 8);
    b.add(boxGeo(V(-10, 0, -6), V(10, 0.8, 6)), M.white(), m);
    for (let i = -4; i <= 4; i++) for (const zz of [-5, 5]) b.add(new THREE.CylinderGeometry(0.4, 0.45, 7, 14).translate(i * 2.3, 4.3, zz), gold, m);
    b.add(boxGeo(V(-10.5, 7.8, -6.3), V(10.5, 8.8, 6.3)), red, m);
    for (const xx of [-6, 0, 6]) { b.add(new THREE.SphereGeometry(xx ? 2.4 : 3.6, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).translate(xx, 8.8, 0), gold, m); b.add(new THREE.ConeGeometry(0.3, 1.4, 10).translate(xx, xx ? 11.6 : 13, 0), M.white(), m); }
  },
  plain: (b) => {
    const [x, , z] = PLAIN;
    b.add(new THREE.CircleGeometry(45, 48).rotateX(-Math.PI / 2).translate(x, 0.015, z), M.earth());
    for (let i = 0; i < 18; i++) { const a = i * 2.1, r = 22 + (i % 5) * 5; rock(b, x + Math.cos(a) * r, -0.3, z + Math.sin(a) * r, 0.8 + (i % 3) * 0.6, i); }
  },
  carcass: (b) => {
    const [x, , z] = CARCASS;
    b.add(new THREE.CircleGeometry(14, 40).rotateX(-Math.PI / 2).translate(x, 0.016, z), M.earth());
    const bk = lam("baboolBark", () => ({ color: "#4a3428" })), lf = lam("baboolLeaf", () => ({ color: "#7a8a4a" }));
    const m = at(x - 4, 0, z - 3);
    b.add(new THREE.CylinderGeometry(0.2, 0.32, 3.4, 8).translate(0, 1.7, 0).rotateZ(0.12), bk, m);
    for (const [bx, by, bz, r] of [[-1.4, 3.6, 0, 1.6], [1.2, 3.9, 0.4, 1.8], [0, 4.4, -0.6, 1.5]]) b.add(new THREE.SphereGeometry(r, 14, 8).scale(1, 0.32, 1), lf, at(x - 4 + bx, by, z - 3 + bz));
    for (let i = 0; i < 8; i++) rock(b, x + Math.cos(i) * 7, -0.2, z + Math.sin(i) * 6, 0.4 + (i % 3) * 0.2, i);
  },
  road: (b) => {
    const asphalt = lam("asphalt", () => ({ map: rep(ctex("asphaltT", 512, 512, (g, r) => {
      g.fillStyle = "#5a5660"; g.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? "#4e4a54" : "#666270"; g.fillRect(r() * 512, r() * 512, 3, 3); }
      g.fillStyle = "#f4f1ea"; g.fillRect(0, 250, 300, 12);
    }), 40, 1) }));
    b.add(quad(V(-200, 0.02, ROAD_Z + 4), V(400, 0.02, ROAD_Z + 4), V(400, 0.02, ROAD_Z - 4), V(-200, 0.02, ROAD_Z - 4), 1, 1), asphalt);
    for (const s of [-1, 1]) b.add(quad(V(-200, 0.018, ROAD_Z + s * 4 + (s > 0 ? 1.5 : 0)), V(400, 0.018, ROAD_Z + s * 4 + (s > 0 ? 1.5 : 0)), V(400, 0.018, ROAD_Z + s * 4 - (s < 0 ? 1.5 : 0)), V(-200, 0.018, ROAD_Z + s * 4 - (s < 0 ? 1.5 : 0))), M.earth());
    // signboards: highway direction sign and the village name board
    const post = (x: number, z: number, h: number) => b.add(boxGeo(V(-0.08, 0, -0.08), V(0.08, h, 0.08)), lam("postV", () => ({ color: "#d9d4cc" })), at(x, 0, z));
    post(96, ROAD_Z + 6, 3.8); post(100, ROAD_Z + 6, 3.8);
    b.add(quad(V(95, 2.2, ROAD_Z + 6.1), V(101, 2.2, ROAD_Z + 6.1), V(101, 4.4, ROAD_Z + 6.1), V(95, 4.4, ROAD_Z + 6.1)), lam("hwSign", () => ({ map: sign("hw", 1200, 440, "#1f7a3a", "#ffffff", [["← મહુધા", 120], ["ડાકોર →", 120]], "#ffffff") })), at(0, 0, 0));
    post(128, ROAD_Z + 6, 2.6); post(131, ROAD_Z + 6, 2.6);
    b.add(quad(V(127.5, 1.4, ROAD_Z + 6.1), V(131.5, 1.4, ROAD_Z + 6.1), V(131.5, 2.8, ROAD_Z + 6.1), V(127.5, 2.8, ROAD_Z + 6.1)), lam("khSign", () => ({ map: sign("kh", 1000, 350, "#f2c24a", "#241726", [["મોટી ખડોલ", 150]]) })), at(0, 0, 0));
    for (let i = 0; i < 24; i++) { const x = -150 + i * 22 + (i % 3) * 4; if (Math.abs(x - 98) < 8 || Math.abs(x - 130) < 6) continue; tree(b, x, ROAD_Z + (i % 2 ? 10 : -10), 0.9 + (i % 3) * 0.15, i); }
  },
  temple: (b) => {
    const [x, , z] = TEMPLE;
    b.add(quad(V(x - 24, 0.02, z + 18), V(x + 24, 0.02, z + 18), V(x + 24, 0.02, z - 16), V(x - 24, 0.02, z - 16), 1, 1), lam("courtV", () => ({ map: rep(ctex("courtT", 512, 512, (g) => {
      g.fillStyle = "#e9dcc4"; g.fillRect(0, 0, 512, 512);
      g.strokeStyle = "#c9b898"; g.lineWidth = 5; for (let i = 0; i <= 512; i += 128) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 512); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(512, i); g.stroke(); }
    }), 12, 9) })));
    temple(b, TEMPLE);
    // compound wall with the gate on the road side (+z)
    for (const [x0, z0, x1, z1] of [[-24, 18, -5, 18], [5, 18, 24, 18], [-24, -16, 24, -16], [-24, -16, -24, 18], [24, -16, 24, 18]]) b.add(boxGeo(V(x + Math.min(x0, x1) - 0.3, 0, z + Math.min(z0, z1) - 0.3), V(x + Math.max(x0, x1) + 0.3, 1.8, z + Math.max(z0, z1) + 0.3)), M.white());
    gate(b, x, z + 18, 10);
    // seva hall (annakshetra): open shed with a tiled roof on the east; gaushala: fence + shed on the west
    const hall = at(x + 15, 0, z + 2);
    for (const pz of [-5, 5]) for (const px of pz > 0 ? [-6.5, 6.5] : [-6, 0, 6]) b.add(boxGeo(V(px - 0.15, 0, pz - 0.15), V(px + 0.15, 3.6, pz + 0.15)), M.wood(), hall);
    b.add(quad(V(-7, 3.6, 6), V(7, 3.6, 6), V(7, 4.8, 0), V(-7, 4.8, 0), 4, 2), lam("roofV", () => ({ map: roofHD("#c9775a"), side: THREE.DoubleSide })), hall);
    b.add(quad(V(7, 3.6, -6), V(-7, 3.6, -6), V(-7, 4.8, 0), V(7, 4.8, 0), 4, 2), lam("roofV", () => ({ map: roofHD("#c9775a"), side: THREE.DoubleSide })), hall);
    for (const pz of [-2.5, 2.5]) b.add(boxGeo(V(-5.5, 0.02, pz - 0.5), V(5.5, 0.06, pz + 0.5)), lam("matV", () => ({ color: "#4a7ab0" })), hall);
    const gs = at(x - 16, 0, z + 4);
    for (let i = -6; i <= 6; i += 1.5) for (const pz of [-5, 5]) b.add(boxGeo(V(i - 0.07, 0, pz - 0.07), V(i + 0.07, 1.2, pz + 0.07)), M.wood(), gs);
    for (const pz of [-5, 5]) for (const yy of [0.5, 1.0]) b.add(boxGeo(V(-6, yy, pz - 0.05), V(6, yy + 0.1, pz + 0.05)), M.wood(), gs);
    b.add(boxGeo(V(-6, 0, -5.2), V(6, 3.2, -4.8)), M.white(), gs);
    b.add(boxGeo(V(-2, 0, 1.0), V(2, 0.5, 1.8)), M.stone(), gs); // water trough
    for (const [hx, hz] of [[x - 26, z + 12], [x + 26, z + 12]]) hay(b, hx, hz, 0.6);
    for (const [tx, tz] of [[x - 28, z - 6], [x + 28, z - 4], [x - 30, z + 12], [x + 30, z + 14], [x - 10, z - 26], [x + 12, z - 28]]) tree(b, tx, tz, 1.0, 2);
  },
  garba: (b) => {
    const m = at(0, 0, 4);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(boxGeo(V(sx * 0.9 - 0.07, 0, sz * 0.9 - 0.07), V(sx * 0.9 + 0.07, 2.2, sz * 0.9 + 0.07)), M.red(), m);
    b.add(boxGeo(V(-1.1, 2.2, -1.1), V(1.1, 2.4, 1.1)), M.gold(), m);
    b.add(new THREE.ConeGeometry(1.0, 1.0, 4).rotateY(Math.PI / 4).translate(0, 2.9, 0), M.red(), m);
    b.add(boxGeo(V(-0.7, 0, -0.7), V(0.7, 0.4, 0.7)), M.saffron(), m);
    b.add(new THREE.SphereGeometry(0.32, 16, 10).translate(0, 0.72, 0), lam("garboV", () => ({ color: "#c0643a" })), m);
  },
  map: (b) => {
    const [x, , z] = MAP;
    const tw = 12, td = 9;
    const tbl = at(x, 0, z);
    b.add(boxGeo(V(-tw / 2 - 0.3, 0.7, -td / 2 - 0.3), V(tw / 2 + 0.3, 0.9, td / 2 + 0.3)), lam("tableV", () => ({ color: "#8a5a34" })), tbl);
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.add(boxGeo(V(sx * (tw / 2 - 0.3) - 0.2, 0, sz * (td / 2 - 0.3) - 0.2), V(sx * (tw / 2 - 0.3) + 0.2, 0.7, sz * (td / 2 - 0.3) + 0.2)), lam("tableV", () => ({ color: "#8a5a34" })), tbl);
    b.add(quad(V(-tw / 2, 0.905, td / 2), V(tw / 2, 0.905, td / 2), V(tw / 2, 0.905, -td / 2), V(-tw / 2, 0.905, -td / 2)), lam("mapV", () => ({ map: gujaratMap() })), tbl);
  },
};

// ---------------- Gujarat map (painted, 2048 x 1536 = 12 x 9 m) ----------------
/** lon/lat -> map metres relative to the table centre (x east, z south) */
export const geo = (lon: number, lat: number): [number, number] => [(lon - 71.25) * 1.8, -(lat - 22.4) * 1.8];
const GUJ: [number, number][] = [[68.2, 23.6], [68.6, 24.3], [69.6, 24.3], [70.6, 24.4], [71.2, 24.6], [72.2, 24.6], [73.0, 24.4], [73.4, 23.9], [74.0, 23.4], [74.3, 22.9], [74.1, 22.3],
  [73.7, 21.9], [73.9, 21.4], [73.6, 21.0], [73.4, 20.6], [72.9, 20.2], [72.8, 20.7], [72.8, 21.3], [72.6, 21.8], [72.5, 22.3], [72.2, 22.1], [72.1, 21.5], [71.6, 21.1],
  [71.0, 20.8], [70.4, 20.8], [69.8, 21.2], [69.0, 22.2], [69.3, 22.4], [70.0, 22.6], [70.5, 23.0], [69.8, 22.8], [69.0, 22.6], [68.4, 23.0]];
export const PLACES: Record<string, [number, number]> = { khadol: [73.0, 22.8], surat: [72.83, 21.17], kutch: [69.67, 23.25], ahmedabad: [72.58, 23.02], rajkot: [70.8, 22.3], vadodara: [73.18, 22.3], mahudha: [72.94, 22.82], dakor: [73.15, 22.75] };
const gujaratMap = () => ctex("gujMap", 2048, 1536, (g, r) => {
  const W = 2048, H = 1536, px = (lon: number, lat: number): [number, number] => { const [mx, mz] = geo(lon, lat); return [W / 2 + (mx / 12) * W, H / 2 + (mz / 9) * H]; };
  // parchment sea
  g.fillStyle = "#8fc4d8"; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 300; i++) { g.strokeStyle = "rgba(255,255,255,.25)"; g.lineWidth = 3; const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 15, y - 8, x + 30, y); g.stroke(); }
  // neighbouring land (north/east) in a muted tone
  g.fillStyle = "#d8cba4"; g.beginPath(); g.moveTo(0, 0); g.lineTo(W, 0); g.lineTo(W, H); const ne = GUJ.slice(0, 16).map((q) => px(...q)).reverse(); g.lineTo(ne[0][0] + 400, H);
  for (const q of ne) g.lineTo(q[0], q[1]); g.lineTo(0, px(...GUJ[0])[1]); g.closePath(); g.fill();
  // Gujarat
  g.beginPath(); GUJ.forEach((q, i) => { const [x, y] = px(...q); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath();
  g.fillStyle = "#f2d27a"; g.fill();
  g.save(); g.clip(); for (let i = 0; i < 500; i++) { g.fillStyle = r() < 0.5 ? "rgba(140,110,40,.08)" : "rgba(255,255,255,.12)"; g.beginPath(); g.arc(r() * W, r() * H, 6 + r() * 26, 0, 7); g.fill(); } g.restore();
  g.strokeStyle = "#7a3a1a"; g.lineWidth = 10; g.lineJoin = "round"; g.stroke();
  g.setLineDash([24, 18]); g.strokeStyle = "rgba(122,58,26,.5)"; g.lineWidth = 5; g.stroke(); g.setLineDash([]);
  g.fillStyle = "#7a3a1a"; g.font = '700 64px "Noto Serif Gujarati"'; g.textAlign = "center";
  g.fillText("ગુજરાત", ...px(71.4, 23.55));
  g.font = '700 40px "Noto Serif Gujarati"'; g.fillStyle = "#2a4a6a"; g.fillText("અરબી સમુદ્ર", ...px(69.6, 20.9));
  const lab: Record<string, string> = { surat: "સુરત", kutch: "કચ્છ", ahmedabad: "અમદાવાદ", rajkot: "રાજકોટ", vadodara: "વડોદરા" };
  { const a = px(...PLACES.mahudha), d = px(...PLACES.dakor); g.strokeStyle = "#5a5660"; g.lineWidth = 12; g.beginPath(); g.moveTo(...a); g.lineTo(...d); g.stroke();
    g.font = '700 30px "Noto Serif Gujarati"'; g.fillStyle = "#3a2a1a"; g.fillText("મહુધા", a[0] - 50, a[1] - 18); g.fillText("ડાકોર", d[0] + 40, d[1] + 44); }
  for (const [k, t] of Object.entries(lab)) { const [x, y] = px(...PLACES[k]); g.fillStyle = "#3a2a1a"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.font = '700 38px "Noto Serif Gujarati"'; g.fillText(t, x, y - 22); }
});
