// Part 14: "રાજબાનું સપનું" — Marida: Rajba dreams of Ma's murti on a Rajasthan hill; the village finds it at Jaipur.
import TL from "../tl/ep14.json";
import { makeEpisode, K, TLJson, NEEM, ease } from "../story";
import { newStage, person, glow, sparks, burst, petals, icon, flame, DEV, MAN2, WOM3, FARMER, GRANNY, BOY, MAN3, WOM2 } from "../kit";
import { endShot, endStage, meldiAbove, meldiDeity } from "./common";
import { iconText } from "../chars3";
import { RAJ, RAJ_TOP, MARIDA, RAJBA, CROWD, small, dream } from "./s2";

const [rx, , rz] = RAJ, [tx, ty, tz] = RAJ_TOP, [mx, , mz] = MARIDA;
const CX = NEEM[0] + 1.6, CZ = NEEM[2] + 1.8; // the charpai under the neem
const sleeper = (st: ReturnType<typeof newStage>, f: number) => person(st, "rajbaS", RAJBA, f, CX, CZ + 0.1, { pose: "namaste", sit: true, expr: "smile_closed", blink: 1 }, 0.46);
const walkRow = (st: ReturnType<typeof newStage>, f: number, a: number, x0: number, z0: number, speed: number, n = 7) =>
  CROWD.slice(0, n).forEach(([nm, o], i) => person(st, "j" + nm, o, f, x0 + ((f - a) / 30) * speed - i * 1.5, z0 + (i % 2) * 0.8, { pose: "walk", phase: ((f + i * 7) % 28) / 28, expr: "smile" }, 0, small(o)));

export const EP14 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "night", name: "hook", sunAz: 160, sunEl: 25, dof: { cInf: 8, focus: () => [CX, 1, CZ] }, cams: [K(0, [CX + 1.0, 1.7, CZ + 6.5], [CX, 1.6, CZ], 40), K(1, [CX + 0.6, 1.6, CZ + 5.2], [CX, 1.7, CZ], 37)] },
    { light: "day", name: "title", sunAz: 130, sunEl: 40, sets: ["marida"], dof: 0, cams: [K(0, [mx + 22, 19, mz + 44], [mx, 1, mz + 4], 44), K(1, [mx - 16, 16, mz + 42], [mx, 1, mz + 4], 44, -0.02)] },
    { light: "night", name: "night", sunAz: 160, sunEl: 25, dof: 0, cams: [K(0, [CX - 5, 3.2, CZ + 10], [CX, 1.2, CZ], 42), K(1, [CX - 2.5, 2.4, CZ + 7.5], [CX, 1.0, CZ], 40)] },
    { light: "night", name: "dream", sunAz: 160, sunEl: 25, dof: { cInf: 8, focus: () => [CX, 1, CZ] }, cams: [K(0, [CX + 0.6, 1.5, CZ + 6.2], [CX, 1.8, CZ], 40), K(1, [CX + 0.3, 1.5, CZ + 5.4], [CX, 1.9, CZ], 38)] },
    { light: "night", name: "village", sunAz: 160, sunEl: 25, dof: 0, cams: [K(0, [0, 1.8, 7], [0, 1.5, -2], 42), K(1, [0, 1.7, 5.8], [0, 1.6, -2], 40)] },
    { light: "golden", name: "journey", sunAz: 200, sunEl: 10, sets: ["raj"], dof: 0, cams: [K(0, [rx + 1, 2.2, rz + 30], [rx + 1, 1.6, rz + 18], 42), K(1, [rx + 9, 2.2, rz + 30], [rx + 9, 1.6, rz + 18], 42)] },
    { light: "golden", name: "found", sunAz: 200, sunEl: 12, sets: ["raj"], dof: 0, cams: [K(0, [tx, 3.0, tz + 30], [tx, 5.0, tz], 42), K(1, [tx, 3.4, tz + 24], [tx, 6.0, tz], 40)] },
    { light: "day", name: "install", sunAz: 130, sunEl: 40, sets: ["marida"], dof: 0, cams: [K(0, [mx, 1.8, mz + 22], [mx, 2.6, mz + 8], 42), K(1, [mx, 1.8, mz + 19.5], [mx, 2.8, mz + 8], 40)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { sleeper(st, f); dream(st, f, a + 25, CX + 0.2, 2.75, CZ + 0.2, 1.3); break; } // one dream ...
      case 2: { CROWD.slice(0, 4).forEach(([n, o], i) => person(st, "m" + n, o, f, mx - 3 + i * 2, mz + 12 + (i % 2), { pose: "namaste", expr: "smile_closed" }, 0, small(o))); break; } // Marida
      case 3: { sleeper(st, f); flame(st, f, CX - 1.4, 0.05, CZ + 0.8, 0.08); break; } // one night, Rajba sleeps
      case 4: { // "on a hill in Rajasthan lies my murti. bring me."
        sleeper(st, f);
        dream(st, f, a + 4, CX + 0.2, 2.75, CZ + 0.2, 1.4);
        glow(st, CX, 2.7, CZ, 3, [0.9, 0.7, 0.3]);
        break;
      }
      case 5: { // others in the village had the same dream
        const S = [["d1", FARMER, -1.6, -2.4], ["d2", WOM3, -0.5, -1.8], ["d3", MAN3, 0.6, -2.4], ["d4", GRANNY, 1.6, -1.8]] as const;
        S.forEach(([n, o, x, z], i) => { person(st, n, o, f, x, z, { pose: "namaste", sit: true, expr: "smile_closed", blink: 1 }); dream(st, f, beat("L05", 0.05) + i * 14, x, 1.95, z + 0.1, 0.75); });
        break;
      }
      case 6: walkRow(st, f, a, rx + 3, rz + 18, 240 / Math.max(1, b - a), 5); break; // the whole village sets out for Rajasthan
      case 7: { // searching ... at Jaipur, the murti
        const at = beat("L07", 0.88);
        const k = ease(f, at - 10, at + 10);
        meldiDeity(st, f, tx, tz + 0.1, 0.75, 0.35 + 0.65 * k, ty);
        glow(st, tx, ty + 1.2, tz, 6 * k + 1, [1.4, 0.9, 0.4]);
        burst(st, f, at, tx, ty + 1.2, tz + 0.2, 4, 12);
        [["dev", DEV, -1.6], ["man2", MAN2, 0], ["w2", WOM2, 1.6], ["boy", BOY, 0.8]].forEach(([n, o, x], i) => person(st, "f" + n, o as typeof DEV, f, tx + (x as number), tz + 14.5 + (i % 2) * 0.7, { pose: f > at ? "hands_up" : "point", expr: f > at ? "laugh" : "smile" }, 0, n === "boy" ? 0.9 : 1));
        if (f > at) sparks(st, f, tx, ty + 1, tz + 0.5, 18, 2, 1);
        icon(st, "jaipur", (p) => iconText(p, "જયપુર", "#fff1c4", "#c0283a", 110), f, a + 10, tx + 2.6, ty + 3.2, tz + 2, 1.4);
        break;
      }
      case 8: { // to Marida with dhol and nagara: today a grand temple
        const at = beat("L08", 0.1);
        meldiDeity(st, f, mx, mz + 7.4, 1.05, 1, 0.75);
        glow(st, mx, 2.2, mz + 7.3, 4, [1.2, 0.8, 0.3]);
        for (const [n, o, x] of [["dh1", MAN2, -2.0], ["dh2", FARMER, 2.0]] as const) person(st, n, o, f, mx + x, mz + 11.4, { pose: "dhol", phase: ((f + x * 5) % 20) / 20, expr: "laugh" });
        for (const [n, o, x] of [["c1", WOM3, -1.0], ["c2", BOY, 0.4], ["c3", GRANNY, 1.2]] as const) person(st, n, o, f, mx + x, mz + 13, { pose: f > at ? "hands_up" : "namaste", expr: "laugh" }, 0, n === "c2" ? 0.9 : 1);
        petals(st, f, mx, mz + 10, 18, 5, 3);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
