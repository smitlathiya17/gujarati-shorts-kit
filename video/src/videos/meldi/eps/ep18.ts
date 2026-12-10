// Part 18: "માની બેઠક" — Sunday at Amrat Bapa Meldi Dham, 10 to 5: devotees bring their worries; vacha and nyay;
// and the reminder: keep medicine and hard work alongside faith.
import TL from "../tl/ep18.json";
import { makeEpisode, K, TLJson, TEMPLE, SHRINE, ROAD_Z, ease } from "../story";
import { newStage, person, glow, burst, petals, icon, flame, flag, shrineAt, DEV, MAN2, WOM3, WOM2, GRANNY, FARMER, MAN3 } from "../kit";
import { endShot, endStage, meldiAbove } from "./common";
import { iconClock } from "../chars2";
import { iconPill, iconHouseStorm, iconCoins, iconSpeech, iconScales, iconText } from "../chars3";
import { CROWD, small } from "./s2";

const [tx, , tz] = TEMPLE;
const temFlags = (st: ReturnType<typeof newStage>, f: number) => { flag(st, f, [tx, 0, tz - 5.5], 1, 20.2); for (const s of [-5, 5]) flag(st, f, [tx + s, 0, tz + 18], 0.8, 9); };
const queue = (st: ReturnType<typeof newStage>, f: number, a: number) => CROWD.forEach(([n, o], i) => {
  const row = Math.floor(i / 2), side = i % 2 ? 0.7 : -0.7;
  person(st, "q" + n, o, f, tx + side, tz + 16 - row * 2.2 - ((f - a) / 30) * 0.5, { pose: "walk", phase: ((f + i * 5) % 30) / 30, expr: "smile" }, 0, small(o));
});

export const EP18 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "day", name: "hook", sunAz: 130, sunEl: 45, sets: ["temple", "road"], dof: 0, cams: [K(0, [tx + 2.5, 3.4, tz + 26], [tx, 1.6, tz + 10], 42), K(1, [tx + 2, 3.0, tz + 23], [tx, 1.8, tz + 10], 40)] },
    { light: "day", name: "title", sunAz: 120, sunEl: 40, sets: ["road", "temple"], dof: 0, cams: [K(0, [tx - 14, 1.7, ROAD_Z + 13], [tx - 4, 2.6, ROAD_Z + 5], 42), K(1, [tx - 4, 1.8, ROAD_Z + 13], [tx, 3.0, ROAD_Z - 4], 42)] },
    { light: "day", name: "queue", sunAz: 130, sunEl: 45, sets: ["temple", "road"], dof: 0, cams: [K(0, [tx + 3, 3.0, tz + 25], [tx + 1, 1.8, tz + 10], 42), K(1, [tx + 2.5, 2.8, tz + 22.5], [tx + 1, 1.9, tz + 10], 40)] },
    { light: "day", name: "worry", sunAz: 130, sunEl: 45, sets: ["temple"], dof: 0, cams: [K(0, [tx, 1.7, tz + 21], [tx, 1.9, tz + 12], 42), K(1, [tx, 1.7, tz + 19.6], [tx, 2.0, tz + 12], 40)] },
    { light: "golden", name: "vacha", sunAz: 150, sunEl: 12, sets: ["temple"], dof: 0, cams: [K(0, [tx + 0.8, 1.9, tz + 21], [tx, 2.6, tz + 6], 44), K(1, [tx + 0.4, 1.9, tz + 19.5], [tx, 2.8, tz + 6], 42)] },
    { light: "golden", name: "nyay", sunAz: 150, sunEl: 12, sets: ["temple"], dof: 0, cams: [K(0, [tx - 0.8, 1.8, tz + 21], [tx, 3.4, tz + 6], 42), K(1, [tx - 0.4, 1.8, tz + 19], [tx, 3.6, tz + 6], 40)] },
    { light: "day", name: "advice", sunAz: 140, sunEl: 40, dof: 7, cams: [K(0, [0.8, 1.6, 4.2], [0, 1.8, -3], 42), K(1, [0.4, 1.6, 3.2], [0, 1.9, -3], 40)] },
    { light: "golden", name: "light", sunAz: 160, sunEl: 10, sets: ["temple", "road"], dof: 0, cams: [K(0, [tx, 1.7, tz + 30], [tx, 1.9, tz + 18], 42), K(1, [tx, 1.7, tz + 28], [tx, 1.9, tz + 16], 42)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: temFlags(st, f); queue(st, f, a); break; // why such crowds on Sunday?
      case 2: CROWD.slice(0, 5).forEach(([n, o], i) => person(st, "w" + n, o, f, tx - 14 + ((f - a) / 30) * 1.3 - i * 1.4, ROAD_Z + 5.4 + (i % 2) * 0.6, { pose: "walk", phase: ((f + i * 7) % 28) / 28, expr: "smile" }, 0, small(o))); break;
      case 3: { // 10 to 5; devotees come from far away
        temFlags(st, f); queue(st, f, a);
        const h = 10 + 7 * ease(f, beat("L03", 0.05), beat("L03", 0.35));
        icon(st, "clock" + h.toFixed(1), (p) => iconClock(p, h), f, a + 4, tx + 3.0, 3.2, tz + 9.5, 1.5);
        break;
      }
      case 4: { // illness, a quarrel at home, worry for the business
        temFlags(st, f);
        ([["p1", GRANNY, -1.25, iconPill], ["p2", WOM2, 0, iconHouseStorm], ["p3", MAN3, 1.25, iconCoins]] as const).forEach(([n, o, x, ic], i) => {
          person(st, n, o, f, tx + x, tz + 12 + (i % 2) * 0.4, { pose: "namaste", expr: "nervous" });
          icon(st, n, ic, f, beat("L04", [0.04, 0.3, 0.68][i]), tx + x, 2.7, tz + 12.2, 0.62);
        });
        break;
      }
      case 5: { // the vacha: words that show the right path
        temFlags(st, f);
        for (const s of [-1, 1]) flame(st, f + s * 3, tx + s * 1.2, 1.05, tz - 1.6, 0.09);
        const at = beat("L05", 0.35);
        icon(st, "vacha", (p) => iconSpeech(p, "ૐ"), f, at, tx, 4.4, tz + 9, 1.5);
        if (f > at) glow(st, tx, 4.5, tz - 1, 8 * ease(f, at, at + 20), [1.2, 0.8, 0.35]);
        for (const [n, o, x] of [["v1", DEV, -1.2], ["v2", FARMER, 0], ["v3", WOM3, 1.2]] as const) person(st, n, o, f, tx + x, tz + 12, { pose: "listen", expr: "smile", sit: true });
        break;
      }
      case 6: { // nyay: Ma stands with the truth
        temFlags(st, f);
        const at = beat("L06", 0.12);
        icon(st, "scales", iconScales, f, at, tx, 5.2, tz + 6, 1.8);
        burst(st, f, at, tx, 5.2, tz + 6.1, 2.8, 10);
        if (f > at) glow(st, tx, 5.2, tz + 5.8, 4, [1.0, 0.8, 0.4]);
        for (const [n, o, x] of [["n1", MAN2, -1.4], ["n2", GRANNY, 1.4]] as const) person(st, n, o, f, tx + x, tz + 11, { pose: "namaste", expr: "smile_closed" });
        break;
      }
      case 7: { // but keep medicine and hard work too; Ma wants that as well
        shrineAt(st, f, SHRINE, 1);
        person(st, "fa", FARMER, f, -0.7, -2.6, { pose: "tell", expr: "smile" });
        person(st, "gr", GRANNY, f, 0.8, -2.9, { pose: "bless", expr: "smile" });
        icon(st, "pill", iconPill, f, beat("L07", 0.33), -0.75, 2.95, -2.3, 0.75);
        icon(st, "work", (p) => iconText(p, "મહેનત", "#fff1c4", "#2f6a5a", 92), f, beat("L07", 0.45), 0.75, 2.95, -2.3, 0.75);
        break;
      }
      case 8: { // came with a heavy heart, leaves light
        temFlags(st, f);
        person(st, "out", MAN2, f, tx, tz + 16 + ((f - a) / 30) * 1.0, { pose: "walk", phase: (f % 30) / 30, expr: "relief" });
        person(st, "out2", WOM3, f, tx + 1.2, tz + 15.4 + ((f - a) / 30) * 1.0, { pose: "walk", phase: ((f + 9) % 30) / 30, expr: "smile" });
        petals(st, f, tx, tz + 18, 12, 4.5, 3);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
