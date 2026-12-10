// Part 19: "ડાકલાં અને રેગડી" — the dakla drum and regdi songs: Ma's story passed from mouth to mouth, kept alive at the Dham.
import TL from "../tl/ep19.json";
import { makeEpisode, K, TLJson, TEMPLE, SHRINE, ease } from "../story";
import { newStage, person, glow, burst, flame, flag, shrineAt, DEV, MAN2, WOM3, WOM2, GRANNY, FARMER, BOY, GIRL, MAN3 } from "../kit";
import { endShot, endStage, meldiAbove } from "./common";
import { daklaOver, dakla } from "../chars3";
import { notes, diyaRow } from "./s2";
import type { Folk } from "../chars";

const [tx, , tz] = TEMPLE;
/** the dakla player: hits on the given beat frames (or steadily) */
const player = (st: ReturnType<typeof newStage>, f: number, n: string, o: Folk, x: number, z: number, hits: number[] | null, y = 0, sit = true) => {
  const h = hits ? Math.max(0, ...hits.map((t) => (f >= t && f < t + 8 ? 1 - (f - t) / 8 : 0))) : Math.max(0, Math.sin(f * 0.45));
  const k = Math.round(h * 4) / 4;
  person(st, n + k, o, f, x, z, { pose: "clap", expr: "laugh", sit, over: daklaOver(k) }, y);
};
const circle = (st: ReturnType<typeof newStage>, f: number, cx: number, cz: number, cast: [string, Folk][], y = 0) =>
  cast.forEach(([n, o], i) => { const a = Math.PI * (0.15 + 0.7 * (i / Math.max(1, cast.length - 1))); person(st, "c" + n, o, f, cx + Math.cos(a) * 2.2, cz - Math.sin(a) * 1.0, { pose: i % 2 ? "clap" : "namaste", sit: true, expr: i % 2 ? "laugh" : "smile_closed" }, y, o.kind === "kid" || o.kind === "girl" ? 0.9 : 1); });
const SINGERS: [string, Folk][] = [["s1", WOM3], ["s2", FARMER], ["s3", GRANNY], ["s4", MAN3], ["s5", WOM2]];

export const EP19 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "night", name: "hook", sunAz: 160, sunEl: 25, dof: { cInf: 8, focus: () => [0, 1, -1] }, cams: [K(0, [0.6, 1.4, 5.0], [0, 1.2, -1.5], 40), K(1, [0.3, 1.4, 3.8], [0, 1.3, -1.5], 37)] },
    { light: "golden", name: "title", sunAz: 145, sunEl: 10, dof: 0, cams: [K(0, [-6, 2.4, 9], [0, 1.4, -2], 44), K(1, [4, 2.2, 8.5], [0, 1.4, -2], 44)] },
    { light: "night", name: "drum", sunAz: 160, sunEl: 25, dof: { cInf: 10, focus: () => [0, 1, -0.6] }, cams: [K(0, [0.2, 1.1, 1.6], [0, 1.05, -1], 36), K(1, [0.1, 1.1, 1.0], [0, 1.05, -1], 33)] },
    { light: "night", name: "song", sunAz: 160, sunEl: 25, dof: 0, cams: [K(0, [1.0, 1.7, 5.0], [0, 1.0, -1.2], 42), K(1, [0.5, 1.6, 4.2], [0, 1.0, -1.2], 40)] },
    { light: "night", name: "night", sunAz: 160, sunEl: 25, dof: 0, cams: [K(0, [-1.0, 2.2, 6.0], [0, 0.9, -1.5], 42), K(1, [-0.5, 2.0, 5.0], [0, 0.9, -1.5], 40)] },
    { light: "golden", name: "gen", sunAz: 145, sunEl: 10, dof: 7, cams: [K(0, [0.3, 1.5, 5.6], [0, 1.3, -1.5], 42), K(1, [0.15, 1.5, 5.0], [0, 1.4, -1.5], 40)] },
    { light: "night", name: "dham", sunAz: 160, sunEl: 25, sets: ["temple"], dof: 0, cams: [K(0, [tx + 1, 2.0, tz + 22], [tx, 2.6, tz + 8], 42), K(1, [tx + 0.5, 1.9, tz + 19.5], [tx, 2.8, tz + 8], 40)] },
    { light: "night", name: "lesson", sunAz: 160, sunEl: 25, dof: 0, cams: [K(0, [0, 2.0, 7], [0, 2.4, -6], 44), K(1, [0, 2.6, 9], [0, 4.0, -8], 46)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // dak ... dak ... the village wakes
        const hits = [beat("L01", 0.02), beat("L01", 0.12)];
        shrineAt(st, f, SHRINE, 1);
        player(st, f, "pl", MAN2, 0, -1.4, hits);
        const woke = f > hits[1] + 10;
        for (const [n, o, x] of [["w1", DEV, -1.5], ["w2", BOY, 1.4]] as const) person(st, n, o, f, x, -2.6, { pose: woke ? "hands_up" : "stand", expr: woke ? "laugh" : "shock" }, 0, n === "w2" ? 0.9 : 1);
        for (const h of hits) burst(st, f, h, -0.25, 1.1, -1.2, 0.9, 6, "#ffe08a");
        if (woke) notes(st, f, 0, 1.6, -1.3, 4, 0.7);
        break;
      }
      case 2: { shrineAt(st, f, SHRINE, 1); circle(st, f, 0, -1.5, SINGERS); player(st, f, "pl", MAN2, 0, -0.6, null); break; } // an old folk tradition
      case 3: { // the dakla: a small hourglass drum
        const hits = [beat("L03", 0.02), beat("L03", 0.5), beat("L03", 0.6), beat("L03", 0.7)];
        const h = Math.max(0, ...hits.map((t) => (f >= t && f < t + 8 ? 1 - (f - t) / 8 : 0))), k = Math.round(h * 4) / 4;
        st.fx.push({ key: "dakla" + k, cw: 512, ch: 512, draw: (p) => dakla(p, 256, 256, 1.6, k), x: 0, y: 1.05, z: -0.9, w: 0.55, h: 0.55 });
        glow(st, 0, 1.05, -1.1, 1.6, [0.9, 0.5, 0.2]);
        for (const t of hits) burst(st, f, t, 0.3, 1.05, -0.85, 0.6, 6, "#ffe08a");
        break;
      }
      case 4: { shrineAt(st, f, SHRINE, 1); circle(st, f, 0, -1.2, SINGERS); notes(st, f, 0, 1.4, -1.4, 7, 1.4); break; } // regdi: songs of praise
      case 5: { // night falls, lamps are lit, the bhajan begins
        const at = beat("L05", 0.2);
        shrineAt(st, f, SHRINE, 1);
        const n = Math.round(8 * ease(f, at, at + 30));
        if (n > 0) diyaRow(st, f, -1.6, -1.6 + 3.2 * (n - 1) / 7, 0.05, 0.3, n, 0.07);
        circle(st, f, 0, -1.5, SINGERS);
        player(st, f, "pl", MAN2, 0, -0.6, null);
        if (f > beat("L05", 0.6)) notes(st, f, 0, 1.4, -1.0, 5, 1.0);
        break;
      }
      case 6: { // grandfather to father, father to son
        const b1 = beat("L06", 0.55), b2 = beat("L06", 0.75);
        person(st, "g0", GRANNY, f, -1.1, -1.5, { pose: "tell", expr: "smile" });
        person(st, "g1", MAN2, f, 0, -1.5, { pose: f > b1 ? "tell" : "listen", expr: "smile" });
        person(st, "g2", BOY, f, 1.05, -1.5, { pose: f > b2 ? "clap" : "listen", expr: f > b2 ? "laugh" : "smile" }, 0, 0.9);
        notes(st, f, -1.1 + 1.1 * ease(f, b1 - 20, b1) + 1.05 * ease(f, b2 - 12, b2), 2.2, -1.4, 3, 0.25);
        break;
      }
      case 7: { // Amrat Bapa Meldi Dham keeps it alive
        flag(st, f, [tx, 0, tz - 5.5], 1, 20.2);
        for (const s of [-1, 1]) flame(st, f + s * 3, tx + s * 1.2, 1.05, tz - 1.6, 0.09);
        glow(st, tx, 3, tz - 1.8, 3, [0.6, 0.3, 0.1]);
        player(st, f, "plT", MAN2, tx - 0.8, tz + 10.5, null);
        player(st, f, "plT2", FARMER, tx + 0.8, tz + 10.6, null);
        for (const [n, o, x] of [["t1", WOM3, -2.0], ["t2", GIRL, -0.6], ["t3", GRANNY, 0.6], ["t4", DEV, 2.0]] as const) person(st, n, o, f, tx + x, tz + 12.4, { pose: "clap", sit: true, expr: "laugh" }, 0, n === "t2" ? 0.9 : 1);
        notes(st, f, tx, 1.8, tz + 10.6, 6, 1.4);
        break;
      }
      case 8: { // Ma's story lives in people's voices
        shrineAt(st, f, SHRINE, 1);
        circle(st, f, 0, -1.5, SINGERS);
        player(st, f, "pl", MAN2, 0, -0.6, null);
        for (const [x, z] of [[-6, -14], [6, -14], [-14, -4], [12, -6], [0, -2]] as const) notes(st, f + x * 3, x, 1.8 + 2.5 * ease(f, a, a + 120), z, 4, 1.2, 0.4);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
