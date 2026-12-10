// Shared staging for Season 2 (Parts 9-20): extra cast, story places, and small helpers.
import { V3, ease, popK, VAV, VAV_H, PALACE, RAJ, RAJ_TOP, SANCTUM, SLOPE, MARIDA, TEMPLE, slopeY } from "../story";
import { Stage, person, card, glow, flame, blob, DEV, WOM2, WOM3, WOM4, MAN2, MAN3, BOY, GRANNY, GIRL, FARMER } from "../kit";
import type { Folk } from "../chars";
import { rajaOver, horse, elephant, bullockCart, curtain, tavo, signBoard, carvedStone, dreamBubble } from "../chars3";
import { fxNote } from "../toon";
import { MELDI } from "../kit";

export { VAV, VAV_H, PALACE, RAJ, RAJ_TOP, SANCTUM, SLOPE, MARIDA, TEMPLE, slopeY };
/** Malharrao Gaekwad: maroon angarkha, saffron pagdi with plume, moustache */
export const RAJA: Folk = { kind: "man", skin: "#d9a577", top: "#7a1a3a", bottom: "#f1ece0", head: "#e8a02a", moustache: "#2a1c1e", seed: 41, over: rajaOver };
export const PRIEST: Folk = { kind: "man", skin: "#cf9566", top: "#f29a1e", bottom: "#f4f1ea", head: "#f4f1ea", moustache: "#2a1c1e", seed: 43 };
export const RAJBA: Folk = { kind: "old", skin: "#c08552", top: "#f4f1ea", bottom: "#f1ece0", head: "#d9283a", seed: 45 };
export const WORKER: Folk = { kind: "man", skin: "#b97a4c", top: "#e9dcc0", bottom: "#d8cba4", head: "#c0643a", moustache: "#2a1c1e", seed: 47 };
export const MAHOUT: Folk = { kind: "man", skin: "#c08552", top: "#2f7a5a", bottom: "#f1ece0", head: "#f2c24a", moustache: "#2a1c1e", seed: 49 };
export const ON = (n: string, o: Folk): [string, Folk] => [n, o];
export const CROWD: [string, Folk][] = [ON("dev", DEV), ON("man2", MAN2), ON("w3", WOM3), ON("boy", BOY), ON("farmer", FARMER), ON("w2", WOM2), ON("man3", MAN3), ON("girl", GIRL), ON("w4", WOM4), ON("granny", GRANNY)];
export const small = (o: Folk) => (o.kind === "kid" || o.kind === "girl" ? 0.9 : 1);

export const rajaOnHorse = (st: Stage, f: number, x: number, z: number, o: { walk?: boolean; y?: number; pose?: Folk["pose"]; expr?: Folk["expr"]; mirror?: boolean } = {}) => {
  const ph = o.walk ? (f % 28) / 28 : 0, y = o.y ?? 0, bob = o.walk ? 0.03 * Math.sin(ph * Math.PI * 4) : 0;
  card(st, "horse" + (o.walk ? ph.toFixed(2) : "s"), (p) => horse(p, { ph }), x, z, 1.5, 1000, y, { mirror: o.mirror }, 2.2);
  person(st, "raja", RAJA, f, x, z + 0.03, { pose: o.pose ?? "stand", expr: o.expr ?? "smile", sit: true }, y + 1.05 + bob, 0.95);
};
export const elephantAt = (st: Stage, f: number, key: string, x: number, z: number, o: { walk?: boolean; sink?: number; trumpet?: number; y?: number; scale?: number } = {}) => {
  const ph = o.walk ? ((f + key.length * 7) % 40) / 40 : 0, s = o.sink ?? 0, tr = o.trumpet ?? 0;
  card(st, `el|${ph.toFixed(2)}|${s.toFixed(2)}|${tr.toFixed(2)}`, (p) => elephant(p, { ph, sink: s, trumpet: tr }), x, z, o.scale ?? 1.45, 1000, o.y ?? 0, {}, s < 0.5 ? 2.4 : 0);
};
export const cartAt = (st: Stage, f: number, key: string, x: number, z: number, o: { strain?: number; roll?: boolean; y?: number; scale?: number } = {}) => {
  const ph = o.roll ? (f % 40) / 40 : 0, sv = o.strain ?? 0;
  card(st, `cart|${key}|${sv.toFixed(2)}|${ph.toFixed(2)}`, (p) => bullockCart(p, { strain: sv, ph }), x, z, o.scale ?? 1.1, 1000, o.y ?? 0, {}, 2.2);
};
export const stoneSlab = (st: Stage, key: string, x: number, z: number, s: number, seed = 0, y = 0) => card(st, "slab" + key + seed, (p) => carvedStone(p, seed), x, z, s, 1000, y, {}, 0.8);
export const curtainAt = (st: Stage, open: number) => {
  const k = Math.round(open * 24) / 24;
  card(st, "curtain" + k.toFixed(3), (p) => curtain(p, k), SANCTUM[0], SANCTUM[2] - 3.0, 2.8, 1000, 0, { yaw: 0 });
};
export const tavoAt = (st: Stage, f: number, x: number, z: number, s = 1.1) => {
  const k = Math.floor(f / 3) % 12;
  card(st, "tavo" + k, (p) => tavo(p, k / 12), x, z, s, 1000, 0, {}, 1.6);
  glow(st, x, 0.35 * s, z + 0.1, 1.6 * s, [1.2, 0.6, 0.2]);
};
export const sign = (st: Stage, txt: string, x: number, z: number, s = 1.0, y = 0) => card(st, "sign" + txt, (p) => signBoard(p, txt), x, z, s, 1000, y, {}, 0);
/** musical notes drifting up from (x, y, z) */
export const notes = (st: Stage, f: number, x: number, y: number, z: number, n = 5, spread = 0.8, s = 0.28) => {
  for (let i = 0; i < n; i++) {
    const per = 60 + (i * 13) % 30, u = ((f + i * 23) % per) / per;
    const a = Math.sin(u * Math.PI);
    if (a < 0.05) continue;
    st.fx.push({ key: "note" + (i % 3), cw: 128, ch: 128, draw: (p) => { p.g.scale(128 / 300, 128 / 300); fxNote(p, i % 3, "#c0283a"); }, x: x + Math.sin(i * 2.1 + u * 3) * spread, y: y + u * 1.6, z, w: s * a, h: s * a });
  }
};
/** a goddess vision in a dream bubble above a sleeper */
export const dream = (st: Stage, f: number, at: number, x: number, y: number, z: number, s: number) => {
  const k = popK(f, at);
  if (k <= 0.01) return;
  st.fx.push({ key: "dream", cw: 512, ch: 512, draw: (p) => dreamBubble(p, { ...MELDI, vahanPhase: 0 }), x, y: y + 0.05 * Math.sin(f * 0.07), z, w: s * k, h: s * k });
};
/** a crowd standing in rows facing the camera (+z), centred on (cx, cz) */
export const rows = (st: Stage, f: number, cast: [string, Folk][], cx: number, cz: number, pose: Folk["pose"] = "namaste", expr: Folk["expr"] = "smile_closed", per = 4, dx = 1.5, dz = 1.6, y = 0) =>
  cast.forEach(([n, o], i) => { const r = Math.floor(i / per), c = (i % per) - (Math.min(per, cast.length - r * per) - 1) / 2; person(st, "r" + n, o, f, cx + c * dx + (r % 2 ? 0.5 : 0), cz - r * dz, { pose, expr }, y, small(o)); });
export const diyaRow = (st: Stage, f: number, x0: number, x1: number, y: number, z: number, n: number, s = 0.07) => { for (let i = 0; i < n; i++) flame(st, f + i * 5, x0 + ((x1 - x0) * i) / Math.max(1, n - 1), y, z, s); };
/** standing height on the vav steps at world z (top = VAV_H at vz+12, water at vz-6) */
export const stepY = (z: number) => { const i = Math.floor((VAV[2] + 12 - z) / 1.125); return i < 0 ? VAV_H : i >= 16 ? 0.35 : VAV_H - (i + 1) * ((VAV_H - 0.35) / 16); };
export { ease, popK, blob };
export type { V3 };
