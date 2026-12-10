// Part 8: "સેવા અને શ્રદ્ધા" — annakshetra, gau seva, aarti, dhol on Sundays, the lesson, the mother of all Gujarat.
import TL from "../tl/ep08.json";
import { makeEpisode, K, TLJson, SHRINE, TEMPLE, ease, V3 } from "../story";
import { newStage, person, card, glow, sparks, petals, flame, flag, shrineAt, DEV, WOM2, WOM3, WOM4, MAN2, MAN3, BOY, GRANNY, GIRL, FARMER, BAPA } from "../kit";
import { girl, endShot, endStage, meldiDeity } from "./common";
import { cow } from "../chars2";

const [tx, , tz] = TEMPLE;
const FLAGS: V3[] = [[tx, 0, tz - 5.5], [tx - 5, 0, tz + 18], [tx + 5, 0, tz + 18]];
const temFlags = (st: ReturnType<typeof newStage>, f: number) => { flag(st, f, FLAGS[0], 1, 20.2); for (const q of FLAGS.slice(1)) flag(st, f, q, 0.8, 9); };

export const EP8 = makeEpisode({
  tl: TL as TLJson,
  jay: "જય મા મેલડી\nજય અમરત બાપા",
  shots: [
    { light: "golden", name: "hook", sunAz: 150, sunEl: 12, dof: (f) => ({ cInf: 10, focus: () => (f < 90 ? [0, 1.1, 0.5] : [0, 2, -2.5]) }), cams: [K(0, [0, 1.0, 4.2], [0, 1.05, 0.5], 38), K(1, [0, 1.5, 9], [0, 2.0, -1.5], 40)] },
    { light: "day", name: "title", dof: 0, sets: ["temple"], cams: [K(0, [tx + 30, 25, tz + 45], [tx, 0, tz], 44), K(1, [tx - 25, 22, tz + 45], [tx, 0, tz], 44, -0.02)] },
    { light: "day", name: "food", sunAz: 130, sunEl: 45, sets: ["temple"], dof: { cInf: 8, focus: () => [tx + 15, 0.9, tz + 2] }, cams: [K(0, [tx + 16.7, 1.7, tz + 10.2], [tx + 14.6, 0.7, tz + 2], 42), K(1, [tx + 16.2, 1.6, tz + 9.2], [tx + 14.6, 0.8, tz + 2], 40)] },
    { light: "day", name: "cow", sunAz: 120, sunEl: 45, sets: ["temple"], dof: { cInf: 9, focus: () => [tx - 16, 1.0, tz + 3] }, cams: [K(0, [tx - 15.2, 1.7, tz + 8.7], [tx - 15.4, 1.0, tz + 1.8], 46), K(1, [tx - 15.4, 1.6, tz + 7.8], [tx - 15.4, 1.0, tz + 1.8], 44)] },
    { light: "golden", name: "aarti", sunAz: 160, sunEl: 12, sets: ["temple"], dof: { cInf: 10, focus: () => [tx, 2.2, tz + 5.4] }, cams: [K(0, [tx + 1.2, 2.1, tz + 14], [tx, 2.1, tz + 2], 40), K(1, [tx + 0.6, 2.1, tz + 11.5], [tx, 2.2, tz + 2], 36)] },
    { light: "night", name: "dhol", sunAz: 160, sunEl: 25, sets: ["temple"], dof: { cInf: 6, focus: () => [tx, 1.2, tz + 13] }, cams: [K(0, [tx, 2.5, tz + 24], [tx, 1.4, tz + 13], 40), K(1, [tx - 4, 2.1, tz + 22], [tx, 1.4, tz + 13], 38, 0.02)] },
    { light: "golden", name: "together", sunAz: 145, sunEl: 11, dof: 6, cams: [K(0, [0, 1.7, 12], [0, 1.9, -1], 42), K(1, [0, 1.6, 8.8], [0, 2.1, -1], 40)] },
    { light: "golden", name: "mother", sunAz: 150, sunEl: 14, dof: 9, cams: [K(0, [0, 1.1, 5.5], [0, 2.4, -1.5], 38), K(1, [0, 1.15, 3.8], [0, 2.8, -1.5], 34)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // the girl born of mel ... today Gujarat's mother
        shrineAt(st, f, SHRINE, 1);
        girl(st, f, 0, 0.5, { trishul: true, crown: 1, expr: "smile" });
        meldiDeity(st, f, 0, -2.5, 1.55, ease(f, a + 60, a + 100));
        if (f > a + 60) glow(st, 0, 2, -2.6, 5 * ease(f, a + 60, a + 100), [1.0, 0.75, 0.3]);
        break;
      }
      case 2: { temFlags(st, f); break; }
      case 3: { // annakshetra: everyone gets Ma's mahaprasad
        const rows: [string, typeof DEV][] = [["dev", DEV], ["man2", MAN2], ["boy", BOY], ["w3", WOM3], ["farmer", FARMER], ["granny", GRANNY], ["girl", GIRL], ["man3", MAN3]];
        rows.forEach(([n, o], i) => person(st, "s" + n, o, f, tx + 10.5 + (i % 4) * 2.6, tz + (i < 4 ? -0.5 : 4.5), { pose: "listen", sit: true, expr: "smile" }, 0, 0.95));
        person(st, "server", WOM2, f, tx + 11 + ((f - a) / 30) * 1.2, tz + 2, { pose: "thali", expr: "smile" });
        person(st, "server2", MAN2, f, tx + 17.5 - ((f - a) / 30) * 0.8, tz + 2.3, { pose: "thali", expr: "grin", seed: 15 });
        break;
      }
      case 4: { // gau seva
        card(st, "cow1|" + Math.floor(f / 20) % 2, (p) => cow(p, { eat: Math.floor(f / 20) % 2 ? 0.4 : 0, blink: f % 60 < 3 ? 1 : 0 }), tx - 16.4, tz + 1.4, 1.0, 1000, 0, {}, 1.3);
        card(st, "cow2", (p) => cow(p, { blink: (f + 20) % 70 < 3 ? 1 : 0 }), tx - 14.7, tz + 0.6, 0.95, 1000, 0, { mirror: true }, 1.3);
        person(st, "feeder", BAPA, f, tx - 15.1, tz + 3.4, { pose: "thali", expr: "smile" });
        person(st, "kid", BOY, f, tx - 16.5, tz + 4.3, { pose: "hands_up", expr: "laugh" }, 0, 0.92);
        break;
      }
      case 5: { // aarti morning and evening
        temFlags(st, f);
        const ang = (f - a) * 0.18, r = 0.28;
        person(st, "priest", BAPA, f, tx, tz + 5.4, { pose: "diya", expr: "smile_closed" }, 1.0, 1.0);
        flame(st, f, tx + r * Math.sin(ang), 2.05 + r * Math.cos(ang), tz + 5.7, 0.11);
        glow(st, tx, 2.1, tz + 5.8, 1.4, [1.3, 0.7, 0.25]);
        person(st, "c1", WOM3, f, tx - 2.4, tz + 8.4, { pose: "clap", phase: (f % 18) / 18, expr: "smile" });
        person(st, "c2", MAN3, f, tx + 2.4, tz + 8.6, { pose: "clap", phase: ((f + 9) % 18) / 18, expr: "smile" });
        flame(st, f, tx - 1.2, 1.05, tz - 1.6, 0.09); flame(st, f + 7, tx + 1.2, 1.05, tz - 1.6, 0.09);
        glow(st, tx, 3, tz - 1.8, 3, [0.7, 0.35, 0.1]);
        break;
      }
      case 6: { // full-moon and Sunday nights: dhol and nagara
        temFlags(st, f);
        const rot = (f - a) * 0.014, cast = [DEV, WOM2, WOM3, WOM4, GIRL, DEV, WOM4, WOM2];
        cast.forEach((o, i) => { const g = rot + (i / cast.length) * Math.PI * 2; person(st, "g" + i, o, f, tx + Math.sin(g) * 3.2, tz + 13 + Math.cos(g) * 3.2, { pose: i % 2 ? "clap" : "walk", phase: ((f + i * 6) % 24) / 24, expr: "laugh", seed: 40 + i }, 0, o.kind === "girl" ? 0.9 : 1); });
        person(st, "dhol1", MAN2, f, tx - 5.2, tz + 15.5, { pose: "dhol", phase: (f % 12) / 12, expr: "grin" });
        person(st, "dhol2", FARMER, f, tx + 5.0, tz + 15.8, { pose: "dhol", phase: ((f + 6) % 12) / 12, expr: "laugh" });
        glow(st, tx, 2, tz + 13, 6, [0.8, 0.5, 0.2]);
        glow(st, tx, 10, tz - 5.5, 10, [0.7, 0.45, 0.2]);
        break;
      }
      case 7: { // whoever comes with a true heart: everyone together at the deri
        shrineAt(st, f, SHRINE, 1);
        meldiDeity(st, f, 0, -2.6, 1.45);
        glow(st, 0, 2, -2.7, 5, [1.0, 0.75, 0.3]);
        const back: [string, typeof DEV, number][] = [["dev", DEV, -3.0], ["man2", MAN2, -1.6], ["bapa", BAPA, 1.6], ["w3", WOM3, 3.0], ["farmer", FARMER, 4.3], ["w2", WOM2, -4.3]];
        back.forEach(([n, o, x]) => person(st, "t" + n, o, f, x, -0.2 - Math.abs(x) * 0.15, { pose: "namaste", expr: "smile_closed" }));
        const front: [string, typeof DEV, number, number][] = [["boy", BOY, -2.2, 0.92], ["girl", GIRL, 2.2, 0.9], ["granny", GRANNY, -0.9, 1.0], ["man3", MAN3, 0.9, 1.0]];
        front.forEach(([n, o, x, s]) => person(st, "t" + n, o, f, x, 1.6, { pose: "namaste", expr: f > beat("L07", 0.6) ? "smile" : "smile_closed" }, 0, s));
        petals(st, f, 0, 0, 22, 4.5, 4);
        if (f > beat("L07", 0.6)) sparks(st, f, 0, 1.5, -1.5, 14, 3, ease(f, beat("L07", 0.6), beat("L07", 0.7)));
        break;
      }
      case 8: { // Meldi on her goat: Gujarat's mother
        shrineAt(st, f, SHRINE, 1);
        meldiDeity(st, f);
        glow(st, 0, 1.95, -1.7, 4.5, [1.2, 0.85, 0.35]);
        sparks(st, f, 0, 1.2, -1.4, 20, 2.2, 1);
        petals(st, f, 0, -1, 14, 4, 2.4);
        break;
      }
      case 9: endStage(st, f, (s) => girl(s, f, 2.6, -2.6, { crown: 1, expr: "smile_closed", pose: "bless", key: "girlEnd" })); break;
    }
    void b;
    return st;
  },
});
