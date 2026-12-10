// Part 10: "કામરૂની પરીક્ષા" — Chamunda's test in Kamru desh: the army of dark powers becomes one black goat, sealed in a kumpi.
import TL from "../tl/ep10.json";
import { makeEpisode, K, TLJson, HEAVEN, PLAIN, ease } from "../story";
import { newStage, person, deity, glow, sparks, burst, petals, flame, icon, TANTRIK } from "../kit";
import { CHAMUNDA, JAGDAMBA, girl, goat, endShot, endStage, meldiAbove, meldiDeity } from "./common";
import { fxSmoke, iconCrown } from "../chars2";
import { iconKumpi, iconText } from "../chars3";
import type { Stage } from "../kit";

const [hx, hy, hz] = HEAVEN, [bx, , bz] = PLAIN;
const smoke = (st: Stage, f: number, x: number, y: number, z: number, s: number, i = 0) => {
  if (s < 0.02) return;
  const k = Math.floor((f + i * 3) / 4) % 6;
  st.fx.push({ key: "smoke" + k, cw: 256, ch: 256, draw: (p) => fxSmoke(p, k), x, y, z, w: s, h: s, soft: true });
};
const ARMY: [number, number][] = Array.from({ length: 14 }, (_, i) => [Math.sin(i * 2.4) * (3 + (i % 4)), -2 - (i % 5) * 1.2]);
const army = (st: Stage, f: number, k: number, pull = 0) => (glow(st, bx, 1.8, bz - 3, 9 * k, [0.45, 0.2, 0.6]), ARMY).forEach(([x, z], i) => smoke(st, f, bx + x * (1 - pull), 1.4 + (i % 3) * 0.5 + 0.2 * Math.sin(f * 0.05 + i), bz + z * (1 - pull) + pull * 0.5, (1.6 + (i % 3) * 0.5) * k * (1 - 0.8 * pull), i));
const tantriks = (st: Stage, f: number, won: boolean) => {
  for (const [n, x, z] of [["t1", -3.0, -0.6], ["t2", 0, -1.8], ["t3", 3.0, -0.4]] as const)
    person(st, n, TANTRIK, f, bx + x, bz + z, { pose: won ? "shock" : "point", expr: won ? "shock" : "stern", seed: 33 + x }, 0, 1.0);
};
const fires = (st: Stage, f: number) => { for (const [x, z] of [[-4.5, 1.5], [4.6, 1.2]] as const) flame(st, f + x * 3, bx + x, 0.1, bz + z, 0.45); };
const NIGHT = { light: "night" as const, sunAz: 160, sunEl: 25, sets: ["plain"] };

export const EP10 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { ...NIGHT, name: "hook", dof: { cInf: 7, focus: () => [bx, 1.2, bz] }, cams: [K(0, [bx + 1.5, 1.8, bz + 12], [bx, 1.8, bz - 1], 44), K(1, [bx + 0.6, 1.5, bz + 8], [bx, 1.3, bz], 38)] },
    { light: "golden", name: "title", sunAz: 170, sunEl: 14, sets: ["heaven"], dof: 0, cams: [K(0, [hx - 6, hy + 1.8, hz + 14], [hx - 2, hy + 1.4, hz + 4], 42), K(1, [hx + 2, hy + 1.8, hz + 13], [hx + 2, hy + 1.4, hz + 4], 42)] },
    { light: "golden", name: "chamunda", sunAz: 170, sunEl: 12, sets: ["heaven"], dof: { cInf: 9, focus: () => [hx, hy + 2.2, hz + 2] }, cams: [K(0, [hx + 0.6, hy + 1.6, hz + 15], [hx + 0.2, hy + 2.3, hz + 2], 40), K(1, [hx + 0.3, hy + 1.6, hz + 13.5], [hx + 0.2, hy + 2.4, hz + 2], 38)] },
    { ...NIGHT, name: "land", dof: 0, cams: [K(0, [bx - 6, 2.6, bz + 13], [bx, 1.4, bz], 42), K(1, [bx + 4, 2.2, bz + 12], [bx, 1.4, bz], 40)] },
    { ...NIGHT, name: "army", dof: { cInf: 6, focus: () => [bx, 1.2, bz + 3] }, cams: [K(0, [bx + 0.8, 1.4, bz + 13], [bx, 2.0, bz - 1], 44), K(1, [bx + 0.3, 1.4, bz + 11.5], [bx, 2.1, bz - 1], 42)] },
    { ...NIGHT, name: "goat", dof: { cInf: 7, focus: () => [bx, 1.0, bz + 1.5] }, cams: [K(0, [bx + 0.6, 1.5, bz + 12], [bx - 0.3, 1.3, bz + 1.5], 40), K(1, [bx + 0.3, 1.4, bz + 10.5], [bx - 0.3, 1.2, bz + 1.5], 38)] },
    { ...NIGHT, name: "bottle", dof: { cInf: 9, focus: () => [bx, 1.3, bz + 3] }, cams: [K(0, [bx + 0.4, 1.5, bz + 11], [bx, 1.6, bz + 2.6], 40), K(1, [bx + 0.2, 1.5, bz + 9.8], [bx, 1.7, bz + 2.6], 38)] },
    { light: "golden", name: "crown", sunAz: 170, sunEl: 12, sets: ["heaven"], dof: 0, cams: [K(0, [hx + 1, hy + 1.8, hz + 13], [hx, hy + 2.4, hz + 2], 42), K(1, [hx + 0.5, hy + 1.8, hz + 11], [hx, hy + 2.6, hz + 2], 40)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // an army of shadows ... that became one goat
        const at = Math.round(a + (b - a) * 0.72), pull = ease(f, a + 20, at);
        army(st, f, 1, pull); fires(st, f);
        burst(st, f, at, bx, 1.2, bz + 0.6, 3.5, 12, "#c9a0ff");
        if (f >= at) { goat(st, f, bx, bz + 0.5, 0.95, ease(f, at, at + 8)); sparks(st, f, bx, 1, bz + 0.6, 14, 1.6, 0.8); }
        break;
      }
      case 2: { // Uma sends girl Meldi across the clouds to Chamunda
        deity(st, "uma", { ...JAGDAMBA, vahanPhase: 0, expr: "smile" }, f, hx - 5, hz + 1, 1.7, 1, hy);
        girl(st, f, hx - 3 + 6 * ease(f, a + 10, b - 1), hz + 5, { pose: "walk", phase: (f % 26) / 26, expr: "smile", y: hy });
        break;
      }
      case 3: { // "Strength, yes. But the test remains. Go to Kamru."
        const at = beat("L03", 0.85);
        deity(st, "cham", { ...CHAMUNDA, vahanPhase: 0, expr: "stern" }, f, hx - 0.8, hz + 1, 2.0, 1, hy);
        glow(st, hx - 0.8, hy + 3, hz + 0.9, 6, [0.9, 0.5, 0.4]);
        girl(st, f, hx + 1.6, hz + 3.5, { pose: "namaste", expr: "smile_closed", y: hy });
        icon(st, "kamru", (p) => iconText(p, "કામરૂ", "#2a1a30", "#e0b0ff", 130), f, at, hx + 1.4, hy + 3.9, hz + 3, 1.1);
        break;
      }
      case 4: tantriks(st, f, false); army(st, f, 0.6); fires(st, f); break; // the land of the tantriks
      case 5: { // the whole army rises against her
        const at = beat("L05", 0.5), k = 0.6 + 0.5 * ease(f, a, at);
        army(st, f, k); tantriks(st, f, false); fires(st, f);
        girl(st, f, bx + 0.9, bz + 3.0, { trishul: true, expr: "stern" });
        burst(st, f, at, bx, 2.2, bz - 1, 3, 10, "#c9a0ff");
        break;
      }
      case 6: { // she gathers them all ... and makes a black goat
        const at = beat("L06", 0.8), pull = ease(f, a + 10, at);
        army(st, f, 1, pull); tantriks(st, f, f >= at);
        girl(st, f, bx - 1.3, bz + 3.2, { trishul: true, pose: "bless", expr: f >= at ? "grin" : "stern" });
        burst(st, f, at, bx, 1.1, bz + 0.6, 3.2, 12, "#c9a0ff");
        if (f >= at) { goat(st, f, bx + 0.4, bz + 0.6, 0.95, ease(f, at, at + 8)); sparks(st, f, bx + 0.4, 1, bz + 0.6, 16, 1.6, 1); }
        break;
      }
      case 7: { // their power, sealed in a little kumpi
        const at = beat("L07", 0.38), k = ease(f, at - 30, at);
        girl(st, f, bx - 0.8, bz + 3, { trishul: true, crown: 1, expr: "smile" });
        goat(st, f, bx + 1.2, bz + 2.0, 0.8);
        for (let i = 0; i < 6; i++) smoke(st, f, bx + 0.4 + (1 - k) * Math.sin(i) * 2.5, 2.2 + (1 - k) * Math.cos(i * 1.7), bz + 3.2, 1.2 * (1 - k), i);
        icon(st, "kumpi" + (f > at ? 1 : 0), (p) => iconKumpi(p, f > at ? 1 : 0), f, at - 30, bx + 0.4, 2.7, bz + 3.3, 0.8);
        burst(st, f, at, bx + 0.4, 2.7, bz + 3.4, 1.2, 9, "#c9a0ff");
        break;
      }
      case 8: { // the goat becomes her vahan; Chamunda makes her protector of Kaliyug
        const at = beat("L08", 0.22), at2 = beat("L08", 0.86);
        deity(st, "cham", { ...CHAMUNDA, vahanPhase: 0, expr: "smile" }, f, hx - 3.2, hz - 0.5, 1.8, 1, hy);
        meldiDeity(st, f, hx + 1.0, hz + 1.5, 1.5, ease(f, at - 6, at + 6), hy);
        burst(st, f, at, hx + 1.0, hy + 1.6, hz + 1.6, 3, 10);
        icon(st, "crown", iconCrown, f, at2, hx + 1.0, hy + 3.95, hz + 1.7, 0.8);
        burst(st, f, at2, hx + 1.0, hy + 3.95, hz + 1.75, 1.6, 9);
        if (f > at) petals(st, f, hx, hz + 2, 16, 4, 3, hy);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
