// Part 16: "માનો થાળ" — a day at Amrat Bapa Meldi Dham: Mangla 6, Rajbhog thaal 12:30 behind the curtain, prasad,
// Sandhya aarti 7 with dhol-nagara, Shayan 9.
import TL from "../tl/ep16.json";
import { makeEpisode, K, TLJson, TEMPLE, ease } from "../story";
import { newStage, person, glow, burst, icon, flame, flag, DEV, MAN2, WOM3, WOM2, FARMER, GRANNY, BOY, GIRL, MAN3 } from "../kit";
import { endShot, endStage, meldiAbove, meldiDeity } from "./common";
import { iconBell, iconGrain, iconMilk, iconFruit, iconSweet, iconThaal } from "../chars3";
import { SANCTUM, PRIEST, curtainAt, notes, CROWD, small } from "./s2";

const [sx, , sz] = SANCTUM, [tx, , tz] = TEMPLE;
const SANC = { sets: ["sanctum"], dof: 0 as const };
const SCAMS = [K(0, [sx, 1.9, sz + 15], [sx, 2.5, sz - 3], 42), K(1, [sx, 1.8, sz + 13], [sx, 2.6, sz - 3], 40)];
const murti = (st: ReturnType<typeof newStage>, f: number) => { meldiDeity(st, f, sx, sz - 4.8, 1.15, 1, 0.9); glow(st, sx, 2.4, sz - 5, 3, [1.0, 0.6, 0.25]); for (const s of [-1, 1]) flame(st, f + s * 4, sx + s * 3.4, 1.45, sz - 3.2, 0.1); };
const temFlags = (st: ReturnType<typeof newStage>, f: number) => { flag(st, f, [tx, 0, tz - 5.5], 1, 20.2); for (const s of [-5, 5]) flag(st, f, [tx + s, 0, tz + 18], 0.8, 9); };

export const EP16 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "golden", name: "hook", sunAz: 160, sunEl: 12, ...SANC, cams: SCAMS },
    { light: "golden", name: "title", sunAz: 200, sunEl: 8, sets: ["temple", "road"], dof: 0, cams: [K(0, [tx + 22, 19, tz + 46], [tx, 1, tz + 4], 44), K(1, [tx - 16, 16, tz + 42], [tx, 1, tz + 4], 44, -0.02)] },
    { light: "golden", name: "mangla", sunAz: 200, sunEl: 8, ...SANC, cams: SCAMS },
    { light: "day", name: "thaal", sunAz: 150, sunEl: 50, ...SANC, cams: [K(0, [sx, 2.0, sz + 13], [sx, 2.7, sz - 2], 42), K(1, [sx, 2.0, sz + 12], [sx, 2.8, sz - 2], 40)] },
    { light: "day", name: "curtain", sunAz: 150, sunEl: 50, ...SANC, cams: SCAMS },
    { light: "day", name: "prasad", sunAz: 140, sunEl: 45, sets: ["temple"], dof: 0, cams: [K(0, [tx + 11.6, 2.0, tz + 10], [tx + 13.4, 1.0, tz + 2], 44), K(1, [tx + 12.0, 1.9, tz + 9.2], [tx + 13.4, 1.0, tz + 2], 42)] },
    { light: "night", name: "sandhya", sunAz: 160, sunEl: 25, sets: ["temple"], dof: 0, cams: [K(0, [tx, 1.8, tz + 21], [tx, 2.6, tz + 7], 42), K(1, [tx, 1.8, tz + 19], [tx, 2.8, tz + 7], 40)] },
    { light: "night", name: "shayan", sunAz: 160, sunEl: 25, ...SANC, cams: [K(0, [sx, 1.8, sz + 13], [sx, 2.6, sz - 3], 40), K(1, [sx, 1.8, sz + 14.5], [sx, 2.6, sz - 3], 42)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // why is the curtain drawn when the thaal is offered?
        murti(st, f);
        curtainAt(st, 1 - ease(f, a + (b - a) * 0.35, a + (b - a) * 0.8));
        person(st, "pr", PRIEST, f, sx + 2.0, sz + 1.6, { pose: "thali", expr: "smile_closed" });
        notes(st, f, sx + 2.0, 2.4, sz + 1.7, 4, 0.5);
        break;
      }
      case 2: temFlags(st, f); CROWD.slice(0, 4).forEach(([n, o], i) => person(st, "t" + n, o, f, tx - 2 + i * 1.3, tz + 26 - (f - a) / 30 * 0.6 - (i % 2), { pose: "walk", phase: ((f + i * 7) % 30) / 30, expr: "smile" }, 0, small(o))); break;
      case 3: { // 6 am: Mangla aarti, the bell rings, the curtain opens
        const at = beat("L03", 0.55);
        murti(st, f);
        curtainAt(st, ease(f, at, at + 30));
        icon(st, "bell", iconBell, f, at, sx - 2.0, 3.6, sz + 1, 0.9);
        burst(st, f, at, sx - 2.0, 3.6, sz + 1.1, 1.6, 9);
        person(st, "pr", PRIEST, f, sx + 2.0, sz + 1.6, { pose: "diya", expr: "smile_closed" });
        break;
      }
      case 4: { // 12:30: the Rajbhog thaal
        murti(st, f);
        person(st, "pr", PRIEST, f, sx + 0.2, sz + 1.0, { pose: "thali", expr: "smile" });
        icon(st, "thaal", iconThaal, f, a + 6, sx - 2.0, 1.4, sz + 1.6, 0.9);
        [iconGrain, iconMilk, iconFruit, iconSweet].forEach((ic, i) => icon(st, "it" + i, ic, f, beat("L04", [0.4, 0.53, 0.65, 0.84][i]), sx - 1.95 + i * 1.3, 4.0, sz + 1.5, 0.85));
        break;
      }
      case 5: { // the curtain closes; the priest sings, inviting Ma to eat
        const at = beat("L05", 0.18);
        murti(st, f);
        curtainAt(st, 1 - ease(f, at, at + 36));
        person(st, "prS", PRIEST, f, sx + 1.8, sz + 1.6, { pose: "namaste", sit: true, expr: "smile_closed" });
        if (f > at + 20) notes(st, f, sx + 1.8, 1.6, sz + 1.7, 6, 0.7);
        break;
      }
      case 6: { // the thaal becomes mahaprasad in the annakshetra
        const hx = tx + 15, hz = tz + 2;
        for (const [r, dz] of [[0, -2.5], [1, 2.5]] as const) CROWD.slice(r * 4, r * 4 + 4).forEach(([n, o], i) => person(st, "e" + n, o, f, hx - 2.4 + i * 1.6, hz + dz, { pose: "thali", sit: true, expr: i % 2 ? "laugh" : "smile" }, 0.06, small(o)));
        person(st, "srv", MAN3, f, hx + 2.6, hz + 4.6, { pose: "thali", expr: "smile" });
        break;
      }
      case 7: { // 7 pm: Sandhya aarti, dhol and nagara, "Jai Ma Meldi!"
        const at = beat("L07", 0.82);
        flag(st, f, [tx, 0, tz - 5.5], 1, 20.2);
        person(st, "prA", PRIEST, f, tx, tz + 7.4, { pose: "diya", expr: "smile_closed" }, 1.0);
        glow(st, tx, 2.5, tz + 7.5, 2, [1.4, 0.7, 0.2]);
        for (const [n, o, x] of [["dh1", MAN2, -2.0], ["dh2", FARMER, 2.0]] as const) person(st, n, o, f, tx + x, tz + 10.5, { pose: "dhol", phase: ((f + x * 4) % 16) / 16, expr: "laugh" });
        for (const [n, o, x] of [["c1", WOM3, -1.0], ["c2", BOY, 0.2], ["c3", GRANNY, 1.2], ["c4", GIRL, -0.2]] as const) person(st, n, o, f, tx + x, tz + 12.5 + (n === "c4" ? 0.8 : 0), { pose: f > at ? "hands_up" : "namaste", expr: f > at ? "laugh" : "smile_closed" }, 0, n === "c2" || n === "c4" ? 0.9 : 1);
        for (const s of [-1, 1]) flame(st, f + s * 3, tx + s * 1.2, 1.05, tz - 1.6, 0.09);
        break;
      }
      case 8: { curtainAt(st, 0); for (const s of [-1, 1]) flame(st, f + s * 4, sx + s * 3.4, 1.45, sz - 3.2, 0.08); glow(st, sx, 2, sz - 3, 3, [0.5, 0.3, 0.15]); void DEV; void WOM2; break; } // 9 pm: Shayan
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
