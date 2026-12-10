// Part 11: "ઉગતી મેલડી" — Jasalpur's stepwell: Ma appears at sunrise ~700 years ago; the girl who came out with dry hair.
import TL from "../tl/ep11.json";
import { makeEpisode, K, TLJson, ease } from "../story";
import { newStage, person, glow, sparks, burst, petals, flame, icon, walkers, DEV, WOM2, WOM3, WOM4, MAN2, MAN3, FARMER, GRANNY, GIRL, BOY } from "../kit";
import { endShot, endStage, meldiAbove, meldiDeity } from "./common";
import { iconText } from "../chars3";
import { VAV, VAV_H, CROWD, small } from "./s2";

const [vx, , vz] = VAV, H = VAV_H, wz = vz - 23;
const VAVS = ["vav"];
const rise = (st: ReturnType<typeof newStage>, f: number, k: number) => {
  meldiDeity(st, f, vx, vz - 13, 1.25, k, 0.35 + 0.6 * k);
  glow(st, vx, 1.8 + 0.6 * k, vz - 13.2, 7 * k, [1.4, 0.9, 0.4]);
  if (k > 0.1) sparks(st, f, vx, 1.2, vz - 12.5, 20, 2.5, k);
};

export const EP11 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "golden", name: "hook", sunAz: 180, sunEl: 6, sets: VAVS, dof: 0, cams: [K(0, [vx, 6.2, vz + 21], [vx, 1.8, vz - 12], 42), K(1, [vx, 5.0, vz + 15], [vx, 1.9, vz - 12], 38)] },
    { light: "day", name: "title", sunAz: 120, sunEl: 40, sets: VAVS, dof: 0, cams: [K(0, [vx + 24, 7, vz + 46], [vx, 3, vz], 44), K(1, [vx - 18, 6, vz + 44], [vx, 3, vz], 44)] },
    { light: "day", name: "vav", sunAz: 150, sunEl: 55, sets: VAVS, dof: 0, cams: [K(0, [vx, 5.0, vz + 17], [vx, 1.2, vz - 14], 44), K(1, [vx, 3.2, vz + 7.5], [vx, 1.0, vz - 14], 44)] },
    { light: "golden", name: "dawn", sunAz: 180, sunEl: 6, sets: VAVS, dof: { cInf: 9, focus: () => [vx, 1.5, vz - 13] }, cams: [K(0, [vx + 1, 2.4, vz - 1], [vx, 2.0, vz - 13], 40), K(1, [vx + 0.4, 2.2, vz - 3.5], [vx, 2.2, vz - 13], 36)] },
    { light: "golden", name: "sun", sunAz: 180, sunEl: 8, sets: VAVS, dof: 0, cams: [K(0, [vx + 3, 6.4, vz + 19], [vx, 2.4, vz - 11], 42), K(1, [vx + 1.5, 5.8, vz + 16], [vx, 2.6, vz - 11], 40)] },
    { light: "day", name: "well", sunAz: 130, sunEl: 45, sets: VAVS, dof: { cInf: 8, focus: () => [vx - 5, H + 1, vz - 12] }, cams: [K(0, [vx + 4, H + 2.2, vz - 3], [vx - 5, H + 0.6, vz - 12], 42), K(1, [vx + 3, H + 2.0, vz - 4.5], [vx - 5, H + 0.6, vz - 12], 40)] },
    { light: "day", name: "dry", sunAz: 130, sunEl: 45, sets: VAVS, dof: { cInf: 8, focus: () => [vx - 6, H + 1, vz - 11] }, cams: [K(0, [vx - 2.4, H + 1.7, vz - 2.5], [vx - 6.2, H + 1.1, vz - 11], 40), K(1, [vx - 3.0, H + 1.6, vz - 4], [vx - 6.2, H + 1.1, vz - 11], 37)] },
    { light: "golden", name: "today", sunAz: 160, sunEl: 12, sets: VAVS, dof: 0, cams: [K(0, [vx - 3, H + 3.4, wz + 21], [vx, H + 3.2, wz + 2], 44), K(1, [vx - 1.5, H + 3.0, wz + 18], [vx, H + 3.6, wz + 2], 42)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: rise(st, f, ease(f, a + 25, a + 70)); break; // first ray: Ma rises from the vav
      case 2: walkers(st, f, CROWD.slice(0, 5), vx - 26, vz + 27, 1, 0, 1.2); break; // Jasalpur
      case 3: person(st, "w2", WOM2, f, vx - 1.2, vz + 3, { pose: "walk", phase: (f % 30) / 30, expr: "smile" }, H * 0.55); break; // the old stepwell
      case 4: { // ~700 years ago, at dawn, Ma appeared
        const at = beat("L04", 0.85);
        rise(st, f, ease(f, at - 40, at + 4));
        burst(st, f, at, vx, 2.2, vz - 12.8, 4, 12);
        break;
      }
      case 5: { // risen with the sun: Ugti Meldi
        rise(st, f, 1);
        for (const [i, [n, o]] of [ON("dev", DEV), ON("man2", MAN2), ON("w3", WOM3), ON("farmer", FARMER)].entries()) person(st, "s" + n, o, f, vx + (i < 2 ? -5.5 : 5.5), vz - 6 - (i % 2) * 2.2, { pose: "namaste", expr: "smile_closed" }, H);
        const at = beat("L05", 0.7);
        icon(st, "ugti", (p) => iconText(p, "ઉગતી મેલડી", "#fff1c4", "#c0283a", 76), f, at, vx, 4.3, vz - 12.5, 1.8);
        break;
      }
      case 6: { // women draw water; a little girl slips in
        const at = beat("L06", 0.8), fall = ease(f, at - 4, at + 10);
        for (const [n, o, x, z] of [["w4", WOM4, -6.6, -11.4], ["granny", GRANNY, -6.0, -13.6]] as const) person(st, n, o, f, vx + x, vz + z, { pose: f > at ? "shock" : "thali", expr: f > at ? "shock" : "smile" }, H);
        if (fall < 0.98) person(st, "girlW", GIRL, f, vx - 4.6 + fall * 1.6, vz - 12.4, { pose: f > at ? "hands_up" : "stand", expr: f > at ? "shock" : "smile" }, H - fall * (H - 0.3), 0.88);
        if (fall > 0.9) burst(st, f, at + 10, vx - 3.0, 0.6, vz - 12.4, 2.2, 10, "#bfe6ff");
        break;
      }
      case 7: { // pulled out ... not even her hair was wet!
        const at = beat("L07", 0.62);
        person(st, "girlD", GIRL, f, vx - 5.6, vz - 10.2, { pose: f > at ? "hands_up" : "stand", expr: f > at ? "laugh" : "smile" }, H, 0.88);
        for (const [n, o, x, z] of [["w4", WOM4, -7.4, -10.6], ["granny", GRANNY, -4.6, -11.6], ["man3", MAN3, -6.6, -12.6]] as const) person(st, n, o, f, vx + x, vz + z, { pose: f > at ? "namaste" : "shock", expr: f > at ? "smile_closed" : "shock" }, H);
        if (f > at) { sparks(st, f, vx - 5.6, H + 1.4, vz - 10.1, 14, 0.7, 1); glow(st, vx - 5.6, H + 1.6, vz - 10.3, 1.6, [0.8, 0.6, 0.3]); }
        burst(st, f, at, vx - 5.6, H + 1.6, vz - 10.0, 1.4, 8);
        break;
      }
      case 8: { // today: the temple over the well, the akhand jyot, the Poonam bhandara
        flame(st, f, vx, H + 1.4, wz, 0.18);
        glow(st, vx, H + 2, wz, 4, [1.2, 0.7, 0.25]);
        CROWD.slice(0, 8).forEach(([n, o], i) => person(st, "b" + n, o, f, vx - 7.5 + (i % 4) * 1.4 + (i > 3 ? 11 : 0), wz + 5 + (i % 2) * 1.4, { pose: "thali", expr: "smile", sit: true }, H, small(o)));
        person(st, "boy", BOY, f, vx + 0.4, wz + 4.4, { pose: "namaste", expr: "smile_closed" }, H, 0.9);
        petals(st, f, vx, wz + 3, 12, 5, 3, H);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    void b;
    return st;
  },
});
const ON = (n: string, o: typeof DEV): [string, typeof DEV] => [n, o];
