// Part 13: "હાથી ટેંબા" — the elephants sink on the slope near Visalpur; the Kadi palace falls each night until the
// akashvani: "put my murti on the seventh floor".
import TL from "../tl/ep13.json";
import { makeEpisode, K, TLJson, ease } from "../story";
import { newStage, person, glow, sparks, burst, petals, icon, deity, MELDI, GRANNY, FARMER, BOY } from "../kit";
import { endShot, endStage, meldiAbove } from "./common";
import { iconText } from "../chars3";
import { SLOPE, slopeY, PALACE, RAJA, WORKER, MAHOUT, elephantAt, sign, stoneSlab } from "./s2";
import { fxPuff } from "../toon";

const [sx, , sz] = SLOPE, [px, , pz] = PALACE;
const TOP7 = 0.8 + 6 * 3.0, FRONT7 = pz + 8 - 6 * 0.7; // seventh floor
const dust = (st: ReturnType<typeof newStage>, f: number, x: number, y: number, z: number, s: number, n = 4) => {
  for (let i = 0; i < n; i++) { const per = 30, u = ((f + i * 9) % per) / per; st.fx.push({ key: "puffD" + Math.floor(u * 8), cw: 256, ch: 256, draw: (p) => { p.g.scale(256 / 500, 256 / 500); fxPuff(p, Math.floor(u * 8) / 8); }, x: x + (i - n / 2) * s * 0.5, y: y + u * s * 0.5, z: z + 0.3, w: s * (0.6 + u), h: s * (0.6 + u), soft: true }); }
};
const herd = (st: ReturnType<typeof newStage>, f: number, x0: number, walk: boolean, sinkAt = 1e9, mahout = true, depth = 0.85) => {
  for (let i = 0; i < 3; i++) {
    const x = x0 - i * 6.5, y = slopeY(x), sink = ease(f, sinkAt + i * 6, sinkAt + i * 6 + 45) * depth;
    elephantAt(st, f, "e" + i, x, sz - i * 0.8, { walk: walk && sink < 0.05, sink, trumpet: sink > 0.05 ? 0.8 : 0, y });
    if (mahout && sink < 0.3) person(st, "mh" + i, { ...MAHOUT, seed: 49 + i }, f, x + 0.9, sz - i * 0.8 + 0.05, { pose: sink > 0.05 ? "shock" : "stand", expr: sink > 0.05 ? "shock" : "smile", sit: true }, y + 2.45 - sink * 2, 0.8);
  }
};

export const EP13 = makeEpisode({
  tl: TL as TLJson,
  kicks: [],
  shots: [
    { light: "golden", name: "hook", sunAz: 160, sunEl: 10, sets: ["slope"], dof: 0, cams: [K(0, [sx - 4, 3.6, sz + 15], [sx - 5, 2.4, sz], 44), K(1, [sx - 4.5, 3.4, sz + 13], [sx - 5, 2.3, sz], 42)] },
    { light: "day", name: "title", sunAz: 130, sunEl: 40, sets: ["slope"], dof: 0, cams: [K(0, [sx - 36, 4.2, sz + 15], [sx - 32, 3.4, sz], 42), K(1, [sx - 22, 4.2, sz + 15], [sx - 18, 3.2, sz], 42)] },
    { light: "golden", name: "march", sunAz: 160, sunEl: 12, sets: ["slope"], dof: 0, cams: [K(0, [sx - 9, 3.6, sz + 15], [sx - 10, 2.4, sz], 42), K(1, [sx - 6, 3.2, sz + 13], [sx - 7, 1.8, sz], 42)] },
    { light: "golden", name: "tembo", sunAz: 160, sunEl: 12, sets: ["slope"], dof: { cInf: 7, focus: () => [sx - 2, 1.6, sz + 3] }, cams: [K(0, [sx + 2, 2.4, sz + 12], [sx - 2, 1.8, sz + 2], 40), K(1, [sx + 1, 2.2, sz + 10], [sx - 2, 1.9, sz + 2], 37)] },
    { light: "day", name: "build", sunAz: 130, sunEl: 40, sets: ["ruin"], dof: 0, cams: [K(0, [px + 2.5, 2.2, pz + 24], [px + 1, 2.6, pz + 9], 44), K(1, [px + 1.5, 2.0, pz + 21], [px + 1, 2.8, pz + 9], 42)] },
    { light: "night", name: "ruin", sunAz: 160, sunEl: 25, sets: ["ruin"], dof: { cInf: 8, focus: () => [px, 1.4, pz + 15] }, cams: [K(0, [px + 2, 2.0, pz + 24], [px, 1.8, pz + 14], 40), K(1, [px + 1.2, 1.8, pz + 21.5], [px, 1.9, pz + 14], 36)] },
    { light: "night", name: "voice", sunAz: 160, sunEl: 25, sets: ["ruin"], dof: 0, cams: [K(0, [px + 1, 1.6, pz + 26], [px, 5, pz + 10], 46), K(1, [px + 0.5, 1.6, pz + 24], [px, 7, pz + 8], 48)] },
    { light: "golden", name: "done", sunAz: 160, sunEl: 12, sets: ["palace"], dof: 0, cams: [K(0, [px + 4, 2.0, pz + 44], [px, 9, pz + 8], 46), K(1, [px + 2, 2.2, pz + 38], [px, 13, pz + 6], 46)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // where the elephants sank ... a name the place still carries
        herd(st, f, sx - 4, false, a + 40, false, 0.5);
        if (f > a + 40) dust(st, f, sx - 8, 1.6, sz, 3, 5);
        break;
      }
      case 2: herd(st, f, sx - 34 + 16 * ease(f, a, b - 1), true); break; // elephant carts, laden with stone
      case 3: { // down the slope near Visalpur ... the ground gave way
        const at = beat("L03", 0.82);
        herd(st, f, sx - 10 + 6 * ease(f, a, at), f < at, at);
        if (f > at) dust(st, f, sx - 10, 1.2, sz, 3.4, 6);
        burst(st, f, at, sx - 8, 2.2, sz + 0.6, 4, 12, "#e8c08a");
        break;
      }
      case 4: { // "Hathi Tembo" to this day
        sign(st, "હાથી ટેંબા", sx - 2, sz + 2.5, 1.0, slopeY(sx - 2));
        for (const [n, o, x] of [["granny", GRANNY, -4.2], ["farmer", FARMER, 0.8], ["boy", BOY, -0.8]] as const) person(st, "t" + n, o, f, sx + x, sz + 3.4, { pose: n === "farmer" ? "point" : "listen", expr: "smile" }, slopeY(sx + x), n === "boy" ? 0.9 : 1);
        break;
      }
      case 5: { // built by day ... fallen by night
        const at = beat("L05", 0.78);
        for (const [i, x] of [-6, -2, 3, 7].entries()) person(st, "wk" + i, { ...WORKER, seed: 47 + i * 3 }, f, px + x, pz + 10 + (i % 2), { pose: f > at ? "shock" : "hands_up", expr: f > at ? "shock" : "smile" }, 0.8);
        for (const [i, x] of [-4, 1, 5].entries()) stoneSlab(st, "b" + i, px + x, pz + 9.4, 0.6, i, 0.8);
        person(st, "rajaB", RAJA, f, px + 3.4, pz + 15.5, { pose: f > at ? "shock" : "point", expr: f > at ? "shock" : "grin" });
        burst(st, f, at, px, 4.5, pz + 8.6, 8, 12, "#e8c08a");
        if (f > at) dust(st, f, px, 3, pz + 9, 5, 6);
        break;
      }
      case 6: { // day after day ... the king folds his hands
        person(st, "rajaN", RAJA, f, px, pz + 15, { pose: "namaste", expr: "relief" });
        dust(st, f, px, 1, pz + 12, 3, 3);
        break;
      }
      case 7: { // the akashvani: "put my murti on the seventh floor"
        const at = beat("L07", 0.18);
        person(st, "rajaV", RAJA, f, px, pz + 15, { pose: f > at ? "hands_up" : "namaste", expr: f > at ? "shock" : "relief" });
        const k = ease(f, at - 6, at + 16);
        deity(st, "skyM", { ...MELDI, vahanPhase: 0 }, f, px, pz + 2, 2.4 * k + 0.01, 1, 6.5);
        glow(st, px, 9, pz + 1.8, 16 * k, [1.2, 0.8, 0.4]);
        sparks(st, f, px, 7, pz + 3, 24, 5, k);
        burst(st, f, at, px, 8.5, pz + 2.2, 7, 14);
        icon(st, "seven", (p) => iconText(p, "૭", "#fff1c4", "#c0283a", 300), f, beat("L07", 0.82), px + 4.6, 9.5, pz + 4, 2.2);
        break;
      }
      case 8: { // the king obeys ... and the palace stands
        const k = ease(f, a + 15, a + 45);
        deity(st, "top7", { ...MELDI, vahanPhase: 0 }, f, px, FRONT7 + 0.4, 1.0, k, TOP7);
        glow(st, px, TOP7 + 1.4, FRONT7 + 0.5, 6 * k, [1.4, 0.9, 0.4]);
        person(st, "rajaP", RAJA, f, px - 1.2, pz + 16, { pose: "namaste", expr: "smile_closed" });
        petals(st, f, px, pz + 14, 16, 6, 4);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
