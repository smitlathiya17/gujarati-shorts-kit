// Staging kit shared by every episode: the cast, and helpers that push lit character cards (places) and unlit
// effect cards (fx) for one frame. A Stage is a pure function of (shot, frame).
import type { Pen } from "./toon";
import type { Place, FxPlace } from "./actors";
import { folk, goddess, Folk, Goddess, Weapon, SKINS, fxGlow, fxFlame, fxPetal, fxSpark, fxFlag, fxBlob, fxBurst } from "./chars";
import type { V3 } from "./story";

export type Stage = { places: Place[]; fx: FxPlace[]; sets?: string[] };
export const newStage = (): Stage => ({ places: [], fx: [] });

// ---------------- cast ----------------
export const DEV: Folk = { kind: "woman", skin: SKINS[0], top: "#2f6fb0", bottom: "#c0283a", head: "#e8a02a", seed: 3 };
export const WOM2: Folk = { kind: "woman", skin: SKINS[2], top: "#7a3a8a", bottom: "#2f7a5a", head: "#d9283a", trim: "#f4d35e", seed: 5 };
export const WOM3: Folk = { kind: "woman", skin: SKINS[4], top: "#e8a02a", bottom: "#2f4f9a", head: "#2f8a5a", trim: "#f4d35e", seed: 11 };
export const WOM4: Folk = { kind: "woman", skin: SKINS[3], top: "#c0283a", bottom: "#f2c24a", head: "#d9467a", seed: 13 };
export const FARMER: Folk = { kind: "man", skin: SKINS[1], top: "#f4f1ea", bottom: "#f1ece0", head: "#d9283a", moustache: "#2a1c1e", seed: 4 };
export const MAN2: Folk = { kind: "man", skin: SKINS[4], top: "#e9dcc0", bottom: "#f1ece0", head: "#e8a02a", moustache: "#2a1c1e", seed: 9 };
export const MAN3: Folk = { kind: "man", skin: SKINS[2], top: "#3f7ab8", bottom: "#f1ece0", head: "#f4f1ea", moustache: "#2a1c1e", seed: 14 };
export const GRANNY: Folk = { kind: "old", skin: SKINS[3], top: "#efe6d2", bottom: "#6a2a3a", head: "#8a2a3a", seed: 6 };
export const BOY: Folk = { kind: "kid", skin: SKINS[1], top: "#e8a02a", bottom: "#3b5b9a", seed: 7 };
export const GIRL: Folk = { kind: "girl", skin: SKINS[0], top: "#d9467a", bottom: "#2f7ab0", seed: 8 };
/** Amrat Bapa: white pagdi, white kediyu, white beard */
export const BAPA: Folk = { kind: "man", skin: SKINS[2], top: "#f7f4ec", bottom: "#f4f1ea", head: "#f7f4ec", moustache: "#f2eee6", beard: "#f2eee6", seed: 19 };
/** devas: gold-crowned, saffron + gold */
export const DEVA: Folk = { kind: "man", skin: SKINS[3], top: "#f2b632", bottom: "#c0283a", seed: 21 };
export const DEVA2: Folk = { kind: "man", skin: SKINS[0], top: "#4f8ad0", bottom: "#f2c24a", seed: 23 };
/** Shiva: blue skin, tiger-skin dhoti, no pagdi (jata drawn by shivaOver) */
export const SHIVA: Folk = { kind: "man", skin: "#7fa6d6", top: "#7fa6d6", bottom: "#d8842a", seed: 25 };
/** Amaruva in human form: a sadhu in saffron with ash on his brow */
export const SADHU: Folk = { kind: "man", skin: "#b89a86", top: "#e07a2a", bottom: "#e8902e", moustache: "#2a1c1e", beard: "#3a2a22", seed: 27 };
/** little Meldi: red chundadi, gold trim */
export const MELDI_GIRL: Folk = { kind: "girl", skin: "#e3b48a", top: "#c0283a", bottom: "#c0283a", head: "#d9283a", trim: "#f4d35e", seed: 29 };
/** tantriks of black magic */
export const TANTRIK: Folk = { kind: "man", skin: "#9a7a6a", top: "#2a2030", bottom: "#3a2a40", moustache: "#1a1018", beard: "#1a1018", seed: 33 };
export const MELDI_W: Weapon[] = ["abhaya", "lotus", "shield", "bell", "chakra", "gada", "trishul", "sword"];
export const MELDI: Goddess = { sari: "#c0283a", blouse: "#e8a02a", vahan: "goat", arms: 8, weapons: MELDI_W, seed: 2 };

export const blinkAt = (f: number, seed: number) => { const per = 46 + (seed * 17) % 30, k = (f + seed * 11) % per; return k < 2 ? 1 : k < 4 ? 0.5 : 0; };

// ---------------- helpers ----------------
export const blob = (st: Stage, x: number, z: number, s: number, y = 0.03) =>
  st.fx.push({ key: "blob|v", cw: 128, ch: 128, draw: (p) => fxBlob(p), x, y, z, w: s, h: s * 0.6, flat: true });
export const person = (st: Stage, name: string, o: Folk, f: number, x: number, z: number, extra: Partial<Folk> = {}, y = 0, scale = 1) => {
  const q: Folk = { ...o, blink: blinkAt(f, o.seed ?? 1), ...extra };
  const key = `p|${name}|${q.pose}|${q.expr}|${q.blink}|${q.sit}|${(q.phase ?? 0).toFixed(2)}|${q.look ?? 0}|${q.headTilt ?? 0}|${q.facing ?? 0}`;
  st.places.push({ key, draw: (p) => folk(p, q), x, y, z, wd: 600, scale });
  if (!q.sit) blob(st, x, z, 0.9 * scale, y + 0.03);
};
/** any card drawn on a W x 1000 canvas (soles at 975) */
export const card = (st: Stage, key: string, draw: (p: Pen) => void, x: number, z: number, scale = 1, wd = 1000, y = 0, opts: Partial<Place> = {}, blobS = 0) => {
  st.places.push({ key, draw, x, y, z, wd, scale, ...opts });
  if (blobS > 0) blob(st, x, z, blobS * scale, y + 0.03);
};
export const glow = (st: Stage, x: number, y: number, z: number, s: number, c: [number, number, number]) =>
  st.fx.push({ key: "glow", cw: 256, ch: 256, draw: fxGlow, x, y, z, w: s, h: s, add: true, glow: c });
export const flame = (st: Stage, f: number, x: number, y: number, z: number, s = 0.12) => {
  const k = Math.floor(f / 3) % 6;
  st.fx.push({ key: "flame" + k, cw: 128, ch: 192, draw: (p) => fxFlame(p, k), x, y: y + s * 0.6, z, w: s, h: s * 1.5, glow: [2.2, 1.6, 1.0] });
  glow(st, x, y + s * 0.6, z, s * 7, [1.6, 0.8, 0.25]);
};
export const flag = (st: Stage, f: number, c: V3, s: number, h = 6.1) => {
  const k = Math.floor(f / 2) % 24;
  st.fx.push({ key: "flag" + k, cw: 256, ch: 160, draw: (p) => fxFlag(p, k / 24 * Math.PI * 2 / 5 * 6), x: c[0] + 0.45 * s, y: h * s + (c[1] ?? 0), z: c[2], w: 0.95 * s, h: 0.6 * s });
};
export const petals = (st: Stage, f: number, cx: number, cz: number, n: number, top: number, spread = 2, y0 = 0) => {
  for (let i = 0; i < n; i++) {
    const per = 70 + (i * 13) % 40, u = ((f + i * 29) % per) / per;
    const x = cx + Math.sin(i * 7.3) * spread + 0.3 * Math.sin(f * 0.07 + i), z = cz + Math.cos(i * 3.1) * spread * 0.6;
    st.fx.push({ key: "petal" + (i % 3), cw: 64, ch: 64, draw: (p) => fxPetal(p, ["#f29a1e", "#f6c22e", "#e0402a"][i % 3]), x, y: y0 + top - u * top, z, w: 0.09, h: 0.09, rot: f * 0.1 + i });
  }
};
export const sparks = (st: Stage, f: number, cx: number, cy: number, cz: number, n: number, r: number, k = 1) => {
  for (let i = 0; i < n; i++) {
    const per = 50 + (i * 11) % 30, u = ((f + i * 17) % per) / per, a = i * 2.39;
    const s = 0.1 * k * Math.sin(u * Math.PI);
    if (s < 0.01) continue;
    st.fx.push({ key: "spark", cw: 64, ch: 64, draw: fxSpark, x: cx + Math.cos(a) * r * (0.6 + 0.4 * u), y: cy + u * 1.2 * r * 0.5, z: cz + Math.sin(a) * r * 0.4, w: s, h: s, glow: [2.5, 2.1, 1.2] });
  }
};
export const burst = (st: Stage, f: number, at: number, x: number, y: number, z: number, s: number, len = 8, col = "#ffe28a") => {
  if (f < at - 2 || f >= at + len) return;
  const k = Math.min(1, (f - at + 3) / 5) * (1 - Math.max(0, (f - at - len + 4) / 4));
  st.fx.push({ key: "burst" + col, cw: 256, ch: 256, draw: (p) => fxBurst(p, col), x, y, z, w: s * k, h: s * k, glow: [1.6, 1.4, 1.0], rot: (f - at) * 0.05 });
};
export const shrineAt = (st: Stage, f: number, c: V3, s = 1) => {
  flame(st, f, c[0] - 0.35 * s, 0.55 * s, c[2] + 0.95 * s, 0.1 * s);
  flame(st, f + 7, c[0] + 0.35 * s, 0.55 * s, c[2] + 0.95 * s, 0.1 * s);
  glow(st, c[0], 1.2 * s, c[2] + 0.8 * s, 1.6 * s, [0.5, 0.25, 0.08]);
  flag(st, f, c, s);
};
export const deity = (st: Stage, name: string, g: Goddess, f: number, x: number, z: number, scale: number, a = 1, y = 0) => {
  const q: Goddess = { ...g, blink: blinkAt(f, g.seed ?? 2) };
  const key = `g|${name}|${q.arms.toFixed(2)}|${(q.pop ?? []).map((v) => v.toFixed(2)).join(",")}|${q.blink}|${q.vahanPhase ?? 0}|${q.vahan}|${q.expr ?? ""}`;
  st.places.push({ key, draw: (p) => goddess(p, q), x, y, z, wd: 1000, scale: scale * a, res: 1.3 });
  if (a > 0.05 && y < 0.5) blob(st, x, z, 2.2 * scale * a, y + 0.03);
};
/** an icon card floating at (x, y, z), popping in at `at` */
export const icon = (st: Stage, key: string, draw: (p: Pen) => void, f: number, at: number, x: number, y: number, z: number, s: number, out = 1e9) => {
  const k = popK(f, at) * (1 - Math.min(1, Math.max(0, (f - out) / 8)));
  if (k <= 0.01) return;
  st.fx.push({ key: "icon|" + key, cw: 512, ch: 512, draw, x, y: y + 0.04 * Math.sin(f * 0.08), z, w: s * k, h: s * k });
};
const popK = (f: number, at: number) => { const t = Math.max(0, Math.min(1, (f - at + 2) / 10)); return t <= 0 ? 0 : t * (1.25 - 0.25 * t); };
/** a row of walkers along x (or z) */
export const walkers = (st: Stage, f: number, cast: [string, Folk][], x0: number, z0: number, dx: number, dz: number, speed: number, gap = 1.3) => {
  cast.forEach(([n, o], i) => {
    const t = f / 30 * speed;
    person(st, n, o, f, x0 + dx * (t - i * gap) + (i % 2 ? 0.4 : -0.3) * dz, z0 + dz * (t - i * gap) + (i % 2 ? 0.5 : -0.4) * Math.abs(dx), { pose: "walk", phase: ((f + i * 9) % 30) / 30, expr: "smile" });
  });
};
