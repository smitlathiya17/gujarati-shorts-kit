// Part 20: "હાજરાહજૂર મા" — the season finale: ever-present Ma; Jasalpur, Marida, Korda, Khadol; Bapa's simple path;
// wherever a lamp is lit with a true heart, Ma is there.
import TL from "../tl/ep20.json";
import { makeEpisode, K, TLJson, HEAVEN, TEMPLE, MAP, SHRINE, ease } from "../story";
import { newStage, person, glow, sparks, burst, petals, icon, flame, flag, shrineAt, deity, DEV, MAN2, WOM3, GRANNY, BOY, BAPA } from "../kit";
import { CHAMUNDA, girl, endShot, endStage, meldiAbove, meldiDeity } from "./common";
import { iconHeart } from "../chars2";
import { iconText, iconSeva, iconHourglass } from "../chars3";
import { iconDeri } from "../chars2";
import { geo } from "../village";

const [hx, hy, hz] = HEAVEN, [tx, , tz] = TEMPLE, [mx, , mz] = MAP;
const PINS: [string, number, number][] = [["જસલપુર", 72.35, 23.3], ["મરીડા", 72.86, 22.68], ["કોરડા", 71.68, 22.48], ["ખડોલ", 73.0, 22.8]];
const pinXZ = PINS.map(([, lon, lat]) => geo(lon, lat));
const CX = 2.0, CZ = -0.6; // map focus

export const EP20 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "golden", name: "hook", sunAz: 150, sunEl: 14, dof: 6, cams: [K(0, [0, 1.6, 6.5], [0, 2.4, -1.5], 40), K(1, [0, 1.7, 5.0], [0, 2.7, -1.5], 37)] },
    { light: "golden", name: "title", sunAz: 145, sunEl: 10, dof: 0, cams: [K(0, [2.5, 1.7, 6], [0, 1.6, -3], 42), K(1, [1.2, 1.7, 4.8], [0, 1.8, -3], 40)] },
    { light: "golden", name: "kaliyug", sunAz: 170, sunEl: 12, sets: ["heaven"], dof: 0, cams: [K(0, [hx + 0.6, hy + 1.8, hz + 16], [hx, hy + 2.2, hz + 3], 42), K(1, [hx + 0.3, hy + 1.8, hz + 14], [hx, hy + 2.4, hz + 3], 40)] },
    { light: "day", name: "places", sunAz: 150, sunEl: 55, sets: ["map"], dof: 0, cams: [K(0, [mx + CX, 7.5, mz + CZ + 5.5], [mx + CX, 0.9, mz + CZ], 42), K(1, [mx + CX, 6.6, mz + CZ + 4.8], [mx + CX, 0.9, mz + CZ], 40)] },
    { light: "golden", name: "one", sunAz: 150, sunEl: 20, sets: ["map"], dof: 0, cams: [K(0, [mx + CX, 6.4, mz + CZ + 4.6], [mx + CX, 0.9, mz + CZ], 40), K(1, [mx + CX, 5.4, mz + CZ + 3.8], [mx + CX, 0.9, mz + CZ], 38)] },
    { light: "golden", name: "path", sunAz: 150, sunEl: 12, sets: ["temple"], dof: 0, cams: [K(0, [tx + 0.6, 1.8, tz + 19], [tx, 2.4, tz + 9], 42), K(1, [tx + 0.3, 1.8, tz + 17.5], [tx, 2.5, tz + 9], 40)] },
    { light: "night", name: "home", sunAz: 160, sunEl: 25, dof: { cInf: 8, focus: () => [-5, 1.2, -16.3] }, cams: [K(0, [-4.2, 1.5, -10], [-5, 1.5, -17], 40), K(1, [-4.5, 1.5, -11.2], [-5, 1.5, -17], 37)] },
    { light: "golden", name: "girl", sunAz: 145, sunEl: 11, dof: 7, cams: [K(0, [1.2, 1.5, 5.5], [0, 1.4, -2], 40), K(1, [0.6, 1.4, 4.2], [0, 1.5, -2], 37)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // why "Hajrahajur"? Ma appears at the deri
        shrineAt(st, f, SHRINE, 1);
        const k = ease(f, a + 20, a + 60);
        meldiDeity(st, f, 0, -1.5, 1.55, k);
        glow(st, 0, 2.4, -1.7, 6 * k, [1.2, 0.8, 0.35]);
        sparks(st, f, 0, 1.6, -1, 16, 2.2, k);
        break;
      }
      case 2: { // always present: call, and she comes
        shrineAt(st, f, SHRINE, 1);
        const at = beat("L02", 0.62), k = ease(f, at, at + 30);
        person(st, "dv", DEV, f, -0.9, -2.8, { pose: f > at ? "namaste" : "tell", expr: f > at ? "smile_closed" : "smile" });
        glow(st, 0.6, 1.4, -3.2, 3 * k, [1.2, 0.8, 0.35]);
        meldiDeity(st, f, 0.7, -3.4, 0.9, k * 0.85);
        break;
      }
      case 3: { // Kaliyug's protector, the task Chamunda gave
        deity(st, "cham", { ...CHAMUNDA, vahanPhase: 0, expr: "smile" }, f, hx - 1.4, hz + 1, 1.9, 1, hy);
        girl(st, f, hx + 1.4, hz + 4, { crown: 1, trishul: true, expr: "smile", y: hy });
        sparks(st, f, hx, hy + 2, hz + 3, 14, 2.5, 0.8);
        break;
      }
      case 4: { // Jasalpur, Marida, Korda, Khadol
        PINS.forEach(([name], i) => {
          const [px, pz] = pinXZ[i], at = beat("L04", [0.02, 0.27, 0.5, 0.74][i]);
          icon(st, "pin" + i, iconDeri, f, at, mx + px, 1.25, mz + pz, 0.5);
          icon(st, "lab" + i, (p) => iconText(p, name, "#fff1c4", "#7a1a1a", 96), f, at + 3, mx + px + (i === 3 ? 0.55 : i === 1 ? -0.55 : 0), 1.85 + (i === 1 ? 0.35 : 0), mz + pz, 0.55);
          burst(st, f, at, mx + px, 1.3, mz + pz + 0.05, 0.8, 8);
        });
        break;
      }
      case 5: { // every story different, the faith one
        PINS.forEach((_, i) => { const [px, pz] = pinXZ[i]; icon(st, "pin" + i, iconDeri, f, a - 20, mx + px, 1.25, mz + pz, 0.5); glow(st, mx + px, 1.1, mz + pz, 1.2, [1.0, 0.7, 0.3]); });
        const at = beat("L05", 0.7);
        icon(st, "heart", iconHeart, f, at, mx + CX, 2.6, mz + CZ, 0.9);
        burst(st, f, at, mx + CX, 2.6, mz + CZ + 0.1, 1.6, 9);
        if (f > at) glow(st, mx + CX, 2.6, mz + CZ, 3, [1.2, 0.6, 0.5]);
        break;
      }
      case 6: { // Bapa's path: a true heart, seva, patience
        flag(st, f, [tx, 0, tz - 5.5], 1, 20.2);
        person(st, "bapa", BAPA, f, tx, tz + 9.2, { pose: "bless", expr: "smile" }, 0);
        ([iconHeart, iconSeva, iconHourglass] as const).forEach((ic, i) => icon(st, "p" + i, ic, f, beat("L06", [0.62, 0.78, 0.9][i]), tx - 1.2 + i * 1.2, 3.25, tz + 9.6, 0.8));
        break;
      }
      case 7: { // not only in the temple: wherever a true lamp is lit, Ma is there
        const at = beat("L07", 0.5), k = ease(f, at, at + 30);
        person(st, "hw", WOM3, f, -5.4, -16.4, { pose: "diya", expr: "smile_closed" }, 0.42);
        flame(st, f, -4.0, 0.5, -16.2, 0.09); glow(st, -5.2, 1.2, -16.2, 2, [1.2, 0.6, 0.2]);
        meldiDeity(st, f, -3.6, -17.2, 0.85, k * 0.8, 0.42);
        glow(st, -3.6, 1.6, -17.3, 3 * k, [1.0, 0.7, 0.35]);
        break;
      }
      case 8: { // the daughter born of mal ... turns no one away
        shrineAt(st, f, SHRINE, 1);
        girl(st, f, 0, -2.4, { crown: 1, trishul: true, expr: "smile", pose: "bless" });
        for (const [n, o, x, z] of [["g", GRANNY, -1.6, -1.2], ["m", MAN2, 1.6, -1.0], ["b", BOY, -0.6, -0.4]] as const) person(st, n, o, f, x, z, { pose: "namaste", expr: "smile_closed" }, 0, n === "b" ? 0.9 : 1);
        petals(st, f, 0, -2, 16, 4, 2.6);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
