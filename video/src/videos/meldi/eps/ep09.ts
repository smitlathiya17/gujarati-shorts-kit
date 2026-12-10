// Part 9: "નનામી દેવી" — the nameless girl who stood alone before the Navadurga for her name; Mahadev names her Meldi.
import TL from "../tl/ep09.json";
import { makeEpisode, K, TLJson, HEAVEN, PLAIN, PEAK, CARCASS, SHRINE, ease } from "../story";
import { newStage, person, deity, glow, sparks, burst, petals, icon, shrineAt, card, GRANNY, BOY } from "../kit";
import { NAV, girl, shiva, endShot, endStage, meldiAbove, meldiDeity } from "./common";
import { skeleton } from "../chars2";
import { iconText } from "../chars3";
import type { Goddess } from "../chars";

const [hx, hy, hz] = HEAVEN, [bx, , bz] = PLAIN, [px, , pz] = PEAK, [cx, , cz] = CARCASS;
const NINE: Goddess[] = Array.from({ length: 9 }, (_, i) => ({ ...NAV[i % NAV.length], seed: 51 + i * 2, arms: i % 3 === 0 ? 8 : 4, vahanPhase: 0 }));
const nine = (st: ReturnType<typeof newStage>, f: number, expr?: Goddess["expr"], a = 1) =>
  NINE.forEach((g, i) => { const k = i - 4; deity(st, "nine" + i + (expr ?? ""), { ...g, expr: expr ?? g.expr }, f, hx + k * 1.7, hz + 7 - Math.abs(k) * 0.45, 0.95 * a, 1, hy); });

export const EP9 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "golden", name: "hook", sunAz: 200, sunEl: 10, sets: ["plain"], dof: { cInf: 9, focus: () => [bx, 1.2, bz + 2] }, cams: [K(0, [bx + 1.5, 1.3, bz + 10], [bx, 1.4, bz + 2], 40), K(1, [bx + 0.6, 1.3, bz + 6.5], [bx, 1.5, bz + 2], 34)] },
    { light: "day", name: "title", sunAz: 140, sunEl: 40, sets: ["carcass"], dof: 0, cams: [K(0, [cx + 9, 2.2, cz + 12], [cx, 1.0, cz], 42), K(1, [cx + 3, 1.8, cz + 10], [cx, 1.0, cz], 40)] },
    { light: "golden", name: "nav", sunAz: 170, sunEl: 14, sets: ["heaven"], dof: 0, cams: [K(0, [hx, hy + 2.2, hz + 24], [hx, hy + 1.4, hz + 6], 46), K(1, [hx + 1.0, hy + 2.0, hz + 21], [hx, hy + 1.5, hz + 6], 44)] },
    { light: "golden", name: "alone", sunAz: 170, sunEl: 14, sets: ["heaven"], dof: { cInf: 12, focus: () => [hx - 2, hy + 1.1, hz + 11.5] }, cams: [K(0, [hx - 1.4, hy + 1.3, hz + 18], [hx - 1.5, hy + 1.5, hz + 9], 40), K(1, [hx - 1.6, hy + 1.2, hz + 16.5], [hx - 1.5, hy + 1.5, hz + 9], 37)] },
    { light: "golden", name: "stand", sunAz: 170, sunEl: 14, sets: ["heaven"], dof: { cInf: 8, focus: () => [hx, hy + 1.1, hz + 11.5] }, cams: [K(0, [hx + 0.6, hy + 1.0, hz + 18], [hx, hy + 1.7, hz + 7], 42), K(1, [hx + 0.3, hy + 1.0, hz + 16.5], [hx, hy + 1.8, hz + 7], 42)] },
    { light: "golden", name: "win", sunAz: 170, sunEl: 14, sets: ["heaven"], dof: 0, cams: [K(0, [hx + 1.5, hy + 2.2, hz + 21], [hx, hy + 1.5, hz + 8], 44), K(1, [hx + 0.8, hy + 2.0, hz + 19], [hx, hy + 1.6, hz + 8], 42)] },
    { light: "golden", name: "shiva", sunAz: 160, sunEl: 12, sets: ["peak"], dof: { cInf: 10, focus: () => [px, 1.6, pz + 3] }, cams: [K(0, [px + 0.4, 1.7, pz + 12.5], [px, 2.0, pz + 3], 40), K(1, [px + 0.2, 1.7, pz + 11], [px, 2.1, pz + 3], 38)] },
    { light: "golden", name: "lesson", sunAz: 145, sunEl: 11, dof: 7, cams: [K(0, [1.4, 1.5, 5.0], [0, 1.4, -4], 40), K(1, [0.8, 1.5, 3.6], [0, 1.5, -4.5], 38)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // a girl alone on an empty plain at dusk: who is she?
        girl(st, f, bx, bz + 2, { expr: "neutral", halo: false });
        const at = beat("L01", 0.5);
        icon(st, "q", (p) => iconText(p, "?", "#fff1c4", "#241726", 300), f, at, bx, 2.45, bz + 2, 0.7);
        break;
      }
      case 2: { // after Amaruva: the empty skeleton, the little victor
        card(st, "skel0", (p) => skeleton(p, 0), cx, cz - 0.6, 1.6, 1000, 0, {}, 0);
        girl(st, f, cx + 2.2, cz + 1.2, { trishul: true, expr: "smile" });
        break;
      }
      case 3: nine(st, f, "smile"); sparks(st, f, hx, hy + 2.5, hz - 5, 18, 8, 0.6); break;
      case 4: { // nameless, apart from the nine
        nine(st, f, "neutral");
        girl(st, f, hx - 2, hz + 11.5, { expr: "nervous", halo: false, y: hy });
        icon(st, "q2", (p) => iconText(p, "?", "#fff1c4", "#241726", 300), f, beat("L04", 0.75), hx - 2, hy + 2.45, hz + 11.5, 0.6);
        break;
      }
      case 5: { // she stands alone before them
        const at = beat("L05", 0.68);
        nine(st, f, "stern");
        girl(st, f, hx, hz + 11.5, { expr: "stern", trishul: f > at, y: hy, halo: f > at });
        burst(st, f, at, hx, hy + 1.3, hz + 11.6, 2.2, 10);
        if (f > at) glow(st, hx, hy + 1.2, hz + 11.5, 3 * ease(f, at, at + 10), [1.4, 1.0, 0.4]);
        break;
      }
      case 6: { // ... and she won
        const at = beat("L06", 0.8);
        nine(st, f, f > at ? "smile" : "stern");
        girl(st, f, hx, hz + 11.5, { expr: f > at ? "grin" : "stern", trishul: true, pose: f > at ? "bless" : "stand", y: hy });
        burst(st, f, at, hx, hy + 1.4, hz + 11.6, 3.4, 12);
        if (f > at) { sparks(st, f, hx, hy + 1.2, hz + 11.5, 22, 2.5, 1); petals(st, f, hx, hz + 10, 16, 4, 3, hy); }
        break;
      }
      case 7: { // Mahadev names her: "Meldi"
        const at = beat("L07", 0.82);
        shiva(st, f, px - 1.0, pz + 2.6, 0, 1.2);
        girl(st, f, px + 1.1, pz + 3.4, { pose: "namaste", expr: "smile_closed", crown: f > at ? 1 : 0 });
        icon(st, "name", (p) => iconText(p, "મેલડી", "#fff1c4", "#c0283a", 120), f, at, px + 0.2, 3.35, pz + 3.4, 1.0);
        burst(st, f, at, px + 0.2, 3.35, pz + 3.45, 2.0, 10);
        break;
      }
      case 8: { // the lonely granny at the deri, and Ma beside her
        shrineAt(st, f, SHRINE, 1);
        person(st, "granny", GRANNY, f, -1.6, -2.4, { pose: "namaste", expr: "smile_closed", sit: true });
        person(st, "boy", BOY, f, 1.5, -2.2, { pose: "namaste", expr: "smile_closed", sit: true }, 0, 0.9);
        const k = ease(f, a + 30, a + 70);
        meldiDeity(st, f, 0, -3.2, 1.0, k * 0.95);
        glow(st, 0, 1.4, -3.4, 4 * k, [1.0, 0.7, 0.3]);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
