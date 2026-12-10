// Part 17: "ચાલીસ દિવસની આરતી" — Amrat Bapa's word: forty days of aarti with a pure heart; patience, rule and faith.
import TL from "../tl/ep17.json";
import { makeEpisode, K, TLJson, TEMPLE, SHRINE, ease } from "../story";
import { newStage, person, glow, burst, petals, icon, flame, flag, shrineAt, DEV, MAN2, WOM3, GRANNY, BOY, FARMER, BAPA } from "../kit";
import { endShot, endStage, meldiAbove, ITEM_CAMS } from "./common";
import { iconText, iconCalendar, iconHourglass, iconDiya } from "../chars3";
import { diyaRow } from "./s2";

const [tx, , tz] = TEMPLE;
const temFlags = (st: ReturnType<typeof newStage>, f: number) => { flag(st, f, [tx, 0, tz - 5.5], 1, 20.2); for (const s of [-5, 5]) flag(st, f, [tx + s, 0, tz + 18], 0.8, 9); };
const templeLamps = (st: ReturnType<typeof newStage>, f: number) => { for (const s of [-1, 1]) flame(st, f + s * 3, tx + s * 1.2, 1.05, tz - 1.6, 0.09); glow(st, tx, 3, tz - 1.8, 3, [0.6, 0.3, 0.1]); };

export const EP17 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "night", name: "hook", sunAz: 160, sunEl: 25, sets: ["temple"], dof: { cInf: 9, focus: () => [tx, 2, tz + 8.5] }, cams: [K(0, [tx + 0.8, 1.9, tz + 18], [tx, 2.2, tz + 8], 40), K(1, [tx + 0.4, 1.9, tz + 16], [tx, 2.3, tz + 8], 37)] },
    { light: "golden", name: "title", sunAz: 150, sunEl: 12, sets: ["temple", "road"], dof: 0, cams: [K(0, [tx - 20, 18, tz + 46], [tx, 1, tz + 4], 44), K(1, [tx + 18, 16, tz + 42], [tx, 1, tz + 4], 44, 0.02)] },
    { light: "golden", name: "bapa", sunAz: 150, sunEl: 12, sets: ["temple"], dof: { cInf: 10, focus: () => [tx, 2.2, tz + 9] }, cams: [K(0, [tx + 0.5, 1.7, tz + 19.5], [tx, 1.5, tz + 10.5], 40), K(1, [tx + 0.3, 1.7, tz + 18.5], [tx, 1.6, tz + 10.5], 38)] },
    { light: "night", name: "answer", sunAz: 160, sunEl: 25, sets: ["temple"], dof: { cInf: 9, focus: () => [tx, 1.6, tz + 11] }, cams: [K(0, [tx + 0.5, 1.6, tz + 17.5], [tx, 1.9, tz + 11], 38), K(1, [tx + 0.3, 1.6, tz + 16.2], [tx, 2.0, tz + 11], 35)] },
    { light: "night", name: "days", sunAz: 160, sunEl: 25, dof: 0, cams: [K(0, [0.4, 1.6, 4.0], [0, 1.8, -3.5], 42), K(1, [0.2, 1.6, 3.0], [0, 1.9, -3.5], 40)] },
    { light: "day", name: "meaning", sunAz: 140, sunEl: 40, dof: 7, cams: ITEM_CAMS },
    { light: "night", name: "calm", sunAz: 160, sunEl: 25, dof: { cInf: 10, focus: () => [0, 1.3, -2.6] }, cams: [K(0, [0.3, 1.35, 1.2], [0, 1.3, -3], 38), K(1, [0.15, 1.35, 0.4], [0, 1.35, -3], 35)] },
    { light: "golden", name: "forty", sunAz: 145, sunEl: 10, dof: 7, cams: [K(0, [1.2, 1.6, 4.5], [0, 1.9, -3], 42), K(1, [0.6, 1.6, 3.4], [0, 2.0, -3], 40)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // Amrat Bapa's word: forty days, one aarti
        temFlags(st, f); templeLamps(st, f);
        person(st, "bapaD", BAPA, f, tx, tz + 8.4, { pose: "diya", expr: "smile_closed" }, 1.0);
        glow(st, tx, 2.6, tz + 8.6, 1.8, [1.5, 0.75, 0.2]);
        for (const [n, o, x] of [["d1", DEV, -1.5], ["d2", MAN2, 1.5]] as const) person(st, n, o, f, tx + x, tz + 11, { pose: "namaste", expr: "smile_closed" });
        icon(st, "forty", (p) => iconText(p, "૪૦", "#fff1c4", "#c0283a", 220), f, a + Math.round((beat("L01", 0.5) - a)), tx + 1.6, 3.9, tz + 9, 0.9);
        break;
      }
      case 2: temFlags(st, f); break; // the Dham remembers one of Bapa's sayings
      case 3: { // whoever comes with a pure heart, forty days in a row ...
        temFlags(st, f);
        person(st, "bapaT", BAPA, f, tx, tz + 8.8, { pose: "tell", expr: "smile" }, 1.0);
        for (const [n, o, x, z] of [["l1", WOM3, -1.2, 11.4], ["l2", FARMER, 1.2, 11.6], ["l3", BOY, -0.3, 12.6]] as const) person(st, n, o, f, tx + x, tz + z, { pose: "listen", expr: "smile", sit: true }, 0, n === "l3" ? 0.9 : 1);
        break;
      }
      case 4: { // ... finds answers to the deepest questions of the heart
        templeLamps(st, f);
        const sw = a + Math.round((beat("L04", 0.6) - a));
        person(st, "dv", DEV, f, tx, tz + 11, { pose: "namaste", expr: f > sw ? "relief" : "smile_closed" });
        icon(st, "q", (p) => iconText(p, "?", "#fff1c4", "#241726", 300), f, a + 6, tx, 2.85, tz + 11, 0.6, sw);
        icon(st, "ans", iconDiya, f, sw + 4, tx, 2.85, tz + 11, 0.65);
        burst(st, f, sw + 4, tx, 2.85, tz + 11.1, 1.2, 8);
        if (f > sw) glow(st, tx, 2.85, tz + 11, 1.8 * ease(f, sw, sw + 12), [1.2, 0.8, 0.3]);
        break;
      }
      case 5: { // day one, day ten, day twenty ... same time, same lamp
        shrineAt(st, f, SHRINE, 1);
        person(st, "dvD", DEV, f, 0, -3.2, { pose: "diya", expr: "smile_closed" });
        glow(st, 0, 1.6, -3.0, 1.4, [1.4, 0.7, 0.2]);
        ["૧", "૧૦", "૨૦"].forEach((d, i) => icon(st, "cal" + d, (p) => iconCalendar(p, d), f, beat("L05", [0.02, 0.18, 0.3][i]), -1.05 + i * 1.05, 3.05, -2.4, 0.75));
        break;
      }
      case 6: { // not magic: patience, rule, faith
        shrineAt(st, f, SHRINE, 1);
        [iconHourglass, (p: Parameters<typeof iconHourglass>[0]) => iconCalendar(p, "✓"), iconDiya].forEach((ic, i) => icon(st, "m" + i, ic, f, beat("L06", [0.42, 0.55, 0.72][i]), -0.8 + i * 0.8, 2.0, -0.6, 0.7));
        break;
      }
      case 7: { // standing before the lamp, the mind grows calm
        shrineAt(st, f, SHRINE, 1);
        diyaRow(st, f, -1.0, 1.0, 0.05, -2.2, 6, 0.07);
        person(st, "dvC", DEV, f, 0, -3.1, { pose: "namaste", expr: "smile_closed", blink: 1 });
        glow(st, 0, 0.5, -2.2, 2.2 * ease(f, a, a + 60) + 0.5, [1.0, 0.55, 0.2]);
        break;
      }
      case 8: { // after forty days: the same devotee, a changed mind
        const at = beat("L08", 0.05);
        shrineAt(st, f, SHRINE, 1);
        person(st, "dvF", DEV, f, -0.5, -3.0, { pose: "namaste", expr: "relief" });
        person(st, "gr", GRANNY, f, 0.9, -3.3, { pose: "bless", expr: "smile" });
        icon(st, "c40", (p) => iconCalendar(p, "૪૦"), f, at, 0.2, 3.0, -2.8, 0.9);
        burst(st, f, at, 0.2, 3.0, -2.7, 1.6, 9);
        petals(st, f, 0, -3, 14, 4, 2.4);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
