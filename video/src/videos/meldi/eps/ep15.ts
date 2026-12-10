// Part 15: "માનતાની સાવરણી" — Marida's custom: when a vow is fulfilled, the devotee sweeps the temple; lapsi on the tavo.
import TL from "../tl/ep15.json";
import { makeEpisode, K, TLJson, ease } from "../story";
import { newStage, person, glow, burst, petals, icon, DEV, MAN2, WOM3, WOM2, FARMER, GRANNY, BOY, GIRL, MAN3 } from "../kit";
import { endShot, endStage, meldiAbove } from "./common";
import { iconHeart } from "../chars2";
import { broomOver, iconRings, iconCradle, iconPlane } from "../chars3";
import { MARIDA, tavoAt } from "./s2";
import { fxPuff } from "../toon";
import type { Folk } from "../chars";

const [mx, , mz] = MARIDA;
const sweeper = (st: ReturnType<typeof newStage>, f: number, n: string, o: Folk, x: number, z: number, k = 0, sc = 1) => {
  const ph = Math.round((((f + k * 13) % 36) / 36) * 12) / 12;
  person(st, "sw" + n + ph.toFixed(2), o, f, x, z, { pose: "stand", expr: "smile_closed", over: broomOver(ph) }, 0, sc);
  const u = ((f + k * 9) % 18) / 18;
  st.fx.push({ key: "puffS" + Math.floor(u * 8), cw: 256, ch: 256, draw: (p) => { p.g.scale(256 / 500, 256 / 500); fxPuff(p, Math.floor(u * 8) / 8); }, x: x + 0.45, y: 0.1 + u * 0.2, z: z + 0.2, w: 0.5 + u * 0.4, h: 0.5 + u * 0.4, soft: true });
};
const DAY = { light: "day" as const, sunAz: 130, sunEl: 40, sets: ["marida"] };

export const EP15 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { ...DAY, name: "hook", dof: { cInf: 8, focus: () => [mx, 1, mz + 13] }, cams: [K(0, [mx + 0.8, 1.4, mz + 19], [mx, 1.2, mz + 13], 40), K(1, [mx + 0.4, 1.4, mz + 17.5], [mx, 1.3, mz + 13], 37)] },
    { ...DAY, name: "title", dof: 0, cams: [K(0, [mx - 20, 18, mz + 44], [mx, 1, mz + 4], 44), K(1, [mx + 18, 16, mz + 42], [mx, 1, mz + 4], 44, 0.02)] },
    { ...DAY, name: "vows", dof: 0, cams: [K(0, [mx, 1.7, mz + 21], [mx, 1.9, mz + 12], 42), K(1, [mx, 1.7, mz + 19.5], [mx, 2.0, mz + 12], 40)] },
    { ...DAY, name: "sweep", dof: 0, cams: [K(0, [mx + 1, 2.8, mz + 24], [mx, 1.0, mz + 11], 44), K(1, [mx + 0.5, 2.5, mz + 22], [mx, 1.0, mz + 11], 42)] },
    { light: "golden", name: "humble", sunAz: 160, sunEl: 14, sets: ["marida"], dof: { cInf: 9, focus: () => [mx, 1, mz + 13] }, cams: [K(0, [mx + 0.6, 1.3, mz + 17.5], [mx, 1.2, mz + 13], 38), K(1, [mx + 0.3, 1.3, mz + 16.5], [mx, 1.3, mz + 13], 35)] },
    { ...DAY, name: "lapsi", dof: { cInf: 8, focus: () => [mx + 6, 0.8, mz + 12] }, cams: [K(0, [mx + 6.4, 2.0, mz + 18.5], [mx + 6, 0.9, mz + 12], 40), K(1, [mx + 6.2, 1.8, mz + 17], [mx + 6, 0.9, mz + 12], 37)] },
    { ...DAY, name: "share", dof: 0, cams: [K(0, [mx - 1, 1.7, mz + 21], [mx, 1.4, mz + 12.5], 42), K(1, [mx - 0.5, 1.6, mz + 19.5], [mx, 1.4, mz + 12.5], 40)] },
    { light: "golden", name: "lesson", sunAz: 160, sunEl: 12, sets: ["marida"], dof: 0, cams: [K(0, [mx, 1.8, mz + 18], [mx, 2.2, mz + 7], 42), K(1, [mx, 1.8, mz + 16], [mx, 2.4, mz + 7], 40)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: sweeper(st, f, "dev", DEV, mx, mz + 13); break; // a vow fulfilled: a broom in hand
      case 2: { sweeper(st, f, "m2", MAN2, mx - 3, mz + 12, 1); sweeper(st, f, "w3", WOM3, mx + 2.5, mz + 10, 2); break; } // the Marida custom
      case 3: { // vows for marriage, a child, a visa
        const C = [["v1", WOM2, -1.6, iconRings, 0.1], ["v2", DEV, 0, iconCradle, 0.37], ["v3", MAN3, 1.6, iconPlane, 0.7]] as const;
        C.forEach(([n, o, x, ic, k], i) => { person(st, n, o, f, mx + x, mz + 12 + (i % 2) * 0.4, { pose: "namaste", expr: "smile_closed" }); icon(st, n, ic, f, beat("L03", [0.06, 0.3, 0.68][i]), mx + x, 2.65, mz + 12.2, 0.7); void k; });
        break;
      }
      case 4: { // the devotee comes back to sweep the whole temple
        const at = beat("L04", 0.9);
        ([["a", DEV, -2.0, 12.5], ["b", MAN2, 0.2, 10.5], ["c", WOM3, 2.0, 13], ["d", FARMER, -0.6, 14.5]] as const).forEach(([n, o, x, z], i) => sweeper(st, f, n, o, mx + x, mz + z, i));
        burst(st, f, at, mx, 2.4, mz + 13, 2.5, 10);
        break;
      }
      case 5: { sweeper(st, f, "gr", GRANNY, mx, mz + 13); petals(st, f, mx, mz + 13, 10, 3, 1.5); break; } // no show, no pride: only seva
      case 6: { // lapsi on the tavo
        const at = beat("L06", 0.3);
        tavoAt(st, f, mx + 6, mz + 12, 1.1);
        person(st, "ck1", WOM2, f, mx + 4.6, mz + 12.6, { pose: "thali", expr: "smile" });
        person(st, "ck2", WOM3, f, mx + 7.4, mz + 12.4, { pose: "tell", expr: "laugh" });
        burst(st, f, at, mx + 6, 1.5, mz + 12.3, 1.6, 9);
        break;
      }
      case 7: { // shared with everyone
        ([["s1", DEV, -1.6, "thali"], ["s2", BOY, -0.4, "namaste"], ["s3", GIRL, 0.6, "namaste"], ["s4", GRANNY, 1.7, "thali"]] as const).forEach(([n, o, x, p], i) => person(st, n, o, f, mx + x, mz + 12.5 + (i % 2) * 0.5, { pose: p, expr: "laugh" }, 0, n === "s2" || n === "s3" ? 0.9 : 1));
        break;
      }
      case 8: { // what matters most to Ma? a humble heart
        const at = beat("L08", 0.55);
        person(st, "bw", DEV, f, mx - 0.8, mz + 9.4, { pose: "bow", expr: "smile_closed" }, 0.5);
        person(st, "bw2", MAN2, f, mx + 0.9, mz + 9.6, { pose: "namaste", expr: "smile_closed" }, 0.5);
        icon(st, "heart", iconHeart, f, at, mx, 3.5, mz + 9.5, 0.9);
        burst(st, f, at, mx, 3.5, mz + 9.6, 1.6, 9);
        if (f > at) glow(st, mx, 3.5, mz + 9.4, 2.5, [1.0, 0.5, 0.5]);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
