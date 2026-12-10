// Shared staging for Parts 2-8: the goddesses, girl Meldi, the asura, the closing shot at the deri.
import { K, V3, ShotSpec, ease, popK } from "../story";
import { SHRINE } from "../story";
import { Stage, person, card, deity, glow, petals, shrineAt, sparks, burst, blinkAt, DEV, MAN2, BOY, MELDI, MELDI_GIRL, flame } from "../kit";
import { Goddess, Folk, goatBody } from "../chars";
import { asura, Asura, shivaOver, trishulUnder, haloUnder, crownOver, holdOver, both } from "../chars2";
import type { Expr } from "../toon";

export const JAGDAMBA: Goddess = { sari: "#c0283a", blouse: "#f2c24a", vahan: "lion", arms: 8, weapons: ["abhaya", "lotus", "shield", "bell", "chakra", "gada", "trishul", "sword"], seed: 31 };
export const NAV: Goddess[] = [
  JAGDAMBA,
  { sari: "#f2c24a", blouse: "#c0283a", vahan: "lotus", arms: 4, weapons: ["abhaya", "lotus", "trishul", "sword"], seed: 33 },
  { sari: "#2f8a5a", blouse: "#f4d35e", vahan: "lotus", arms: 4, weapons: ["abhaya", "lotus", "chakra", "bell"], seed: 35 },
  { sari: "#f4f1ea", blouse: "#d9467a", vahan: "lotus", arms: 4, weapons: ["abhaya", "lotus", "gada", "shield"], seed: 37 },
  { sari: "#2a2a4a", blouse: "#e8a02a", skin: "#6a7ab8", vahan: "lotus", arms: 4, weapons: ["sword", "shield", "trishul", "khadag"], seed: 39, expr: "stern" },
];
export const CHAMUNDA: Goddess = { sari: "#7a1a3a", blouse: "#e8a02a", skin: "#c88a6a", vahan: "lotus", arms: 4, weapons: ["abhaya", "trishul", "sword", "bell"], seed: 41 };

/** girl Meldi: halo, optional crown, trishul in the raised hand */
export const girl = (st: Stage, f: number, x: number, z: number, o: { pose?: Folk["pose"]; expr?: Expr; crown?: number; halo?: boolean; trishul?: boolean; phase?: number; y?: number; scale?: number; key?: string } = {}) => {
  const crown = (o.crown ?? 0) > 0.5;
  const hooks = [o.halo !== false ? haloUnder(0.95) : null].filter(Boolean) as ((p: never, g: never) => void)[];
  const pose = o.pose ?? (o.trishul ? "bless" : "stand");
  person(st, (o.key ?? "girl") + (crown ? "C" : "") + (o.trishul ? "T" : "") + (o.halo === false ? "n" : ""), MELDI_GIRL, f, x, z, {
    pose, expr: o.expr ?? "smile", phase: o.phase,
    under: hooks[0] as never,
    over: both(...[crown ? crownOver() : null, o.trishul ? holdOver("trishul", 0.55) : null].filter(Boolean) as never[]),
  }, o.y ?? 0, o.scale ?? 0.95);
  if (o.halo !== false) glow(st, x, (o.y ?? 0) + 1.5 * (o.scale ?? 0.95), z - 0.05, 1.6, [0.6, 0.45, 0.15]);
};
export const shiva = (st: Stage, f: number, x: number, z: number, y = 0, scale = 1.25, expr: Expr = "smile_closed") =>
  person(st, "shiva", { kind: "man", skin: "#7fa6d6", top: "#7fa6d6", bottom: "#d8842a", seed: 25 }, f, x, z, { pose: "bless", expr, under: both(haloUnder(1.05), trishulUnder(1)), over: shivaOver }, y, scale);
export const amaruva = (st: Stage, f: number, x: number, z: number, scale: number, o: Asura = {}, y = 0) => {
  const q = { ...o, blink: blinkAt(f, 17) };
  card(st, `asura|${q.mood}|${(q.arm ?? 0).toFixed(2)}|${q.blink}|${(q.glow ?? 0).toFixed(1)}`, (p) => asura(p, q), x, z, scale, 1000, y, { res: 1.1 }, 1.6);
};
export const goat = (st: Stage, f: number, x: number, z: number, scale = 0.9, a = 1) => {
  if (a <= 0.01) return;
  card(st, "goat", (p) => goatBody(p, 0), x, z, scale * a, 1000, 0, {}, 1.4);
  void f;
};
export const meldiDeity = (st: Stage, f: number, x = 0, z = -1.5, scale = 1.55, a = 1, y = 0) => { if (a > 0.01) deity(st, "meldi", { ...MELDI, vahanPhase: 0 }, f, x, z, scale, a, y); };
/** Meldi on her goat floating above the deri in a glow (closing shots) */
export const meldiAbove = (st: Stage, f: number, a = 1) => { if (a <= 0.01) return; deity(st, "meldi", { ...MELDI, vahanPhase: 0 }, f, 0, -5.2, 1.0, a, 4.6); glow(st, 0, 5.8, -5.3, 5 * a, [1.0, 0.7, 0.3]); };
export { popK, ease };

/** the closing shot: dusk at the deri, three devotees with folded hands, petals */
export const END_CAMS = [K(0, [0.8, 1.45, 0.2], [0, 1.5, -6], 36), K(1, [3.8, 1.6, 10], [0, 1.9, -6], 42, 0.02)];
export const endShot = (light: "golden" = "golden"): ShotSpec => ({ light, name: "end", sunAz: 145, sunEl: 11, dof: 7, cams: END_CAMS });
export const endStage = (st: Stage, f: number, extra?: (st: Stage) => void) => {
  shrineAt(st, f, SHRINE, 1);
  glow(st, SHRINE[0], 1.2, SHRINE[2] + 0.8, 1.9, [0.5, 0.25, 0.08]);
  person(st, "dev", DEV, f, -1.0, -3.9, { pose: "namaste", expr: "smile_closed" });
  person(st, "man2", MAN2, f, 1.2, -3.6, { pose: "namaste", expr: "smile_closed" });
  person(st, "boy", BOY, f, 0.1, -3.0, { pose: "namaste", expr: "smile_closed" }, 0, 0.95);
  petals(st, f, 0, -4, 16, 4, 2.4);
  extra?.(st);
};
/** items shot: the deri by day behind floating icons */
export const ITEM_CAMS = [K(0, [0, 1.6, 6], [0, 1.8, -1.5], 40), K(1, [0, 1.6, 5.2], [0, 1.8, -1.5], 38)];
export const lamps = (st: Stage, f: number, pts: V3[], s = 0.08) => pts.forEach((q, i) => flame(st, f + i * 5, q[0], q[1], q[2], s));
export { sparks, burst, glow, petals, popK as pop };
export const ramp = (f: number, a: number, b: number) => ease(f, a, b);
export const pulse = (f: number, at: number, len = 10) => (f >= at && f < at + len ? 1 - (f - at) / len : 0);
export const unused = { popK };
