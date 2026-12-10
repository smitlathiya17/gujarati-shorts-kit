// Part 4: "બોકડાની સવારી" — the goat, the name from Mahadev, what each weapon means, Mata-ni-pachedi.
import TL from "../tl/ep04.json";
import { makeEpisode, K, TLJson, SHRINE, PEAK, PLAIN, PACHEDI, atCloth, ease, V3 } from "../story";
const cl = (lx: number, lz: number) => atCloth(lx, lz);
const P = (lx: number, lz: number, y: number): V3 => { const [x, z] = atCloth(lx, lz); return [x, y, z]; };
void P;
import { newStage, person, deity, glow, sparks, burst, petals, flame, icon, shrineAt, DEV, WOM2, MAN2, BOY, GRANNY, GIRL } from "../kit";
import { NAV, JAGDAMBA, girl, shiva, goat, endShot, endStage, meldiDeity, meldiAbove, ITEM_CAMS } from "./common";
import { iconWeapon, iconCrown } from "../chars2";

const [px, , pz] = PEAK, [bx, , bz] = PLAIN;
const lampsAtDeri = (st: ReturnType<typeof newStage>, f: number) => { shrineAt(st, f, SHRINE, 1); glow(st, SHRINE[0], 1.2, SHRINE[2] + 0.8, 2.4, [0.5, 0.25, 0.08]); };

export const EP4 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "golden", name: "glory", sunAz: 150, sunEl: 14, dof: 9, cams: [K(0, [0, 1.2, 7.5], [0, 2.2, -1.5], 40), K(1, [0, 1.15, 4.4], [0, 2.7, -1.5], 35)] },
    { light: "day", name: "title", dof: 0, sets: ["plain"], cams: [K(0, [bx + 8, 8, bz + 15], [bx, 0.8, bz - 1], 44), K(1, [bx - 7, 7, bz + 15], [bx, 0.8, bz - 1], 44, -0.02)] },
    { light: "golden", name: "goat", sunAz: 160, sunEl: 12, sets: ["plain"], dof: { cInf: 9, focus: () => [bx, 1, bz + 2] }, cams: [K(0, [bx + 1.5, 1.5, bz + 11], [bx, 1.8, bz - 1], 40), K(1, [bx + 0.4, 1.15, bz + 8.8], [bx, 0.95, bz + 2], 36)] },
    { light: "golden", name: "name", sunAz: 150, sunEl: 10, sets: ["peak"], dof: { cInf: 9, focus: () => [px, 1.4, pz + 1] }, cams: [K(0, [px + 4.5, 2.2, pz + 10], [px, 1.9, pz - 0.8], 40), K(1, [px + 2.8, 2.1, pz + 7.5], [px - 0.2, 2.1, pz - 0.8], 36)] },
    { light: "day", name: "items", sunAz: 140, sunEl: 40, dof: { cInf: 11, focus: () => [0, 2, 2.2] }, cams: ITEM_CAMS },
    { light: "day", name: "cloth", sunAz: 120, sunEl: 40, sets: ["pachedi"], dof: { cInf: 8, focus: () => [PACHEDI[0], 2.6, PACHEDI[2]] }, cams: [K(0, [...cl(-1.2, 9.5), 1.6] as never, [PACHEDI[0], 2.4, PACHEDI[2]], 42), K(1, [...cl(0.3, 6.6), 1.8] as never, [PACHEDI[0], 2.6, PACHEDI[2]], 38)] },
    { light: "night", name: "dim", sunAz: 160, sunEl: 25, dof: 6, cams: [K(0, [0, 1.6, 3.5], [0, 2.6, -6], 40), K(1, [0, 1.7, 1.6], [0, 2.9, -6], 36)] },
    endShot(),
  ],
  stage: (id, { f, a, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // Meldi on her goat, lamps at dusk
        lampsAtDeri(st, f);
        meldiDeity(st, f);
        glow(st, 0, 1.95, -1.7, 4.2, [1.1, 0.8, 0.3]);
        sparks(st, f, 0, 1.2, -1.4, 16, 2.2, 0.8);
        break;
      }
      case 2: { // the plain after the victory: girl Meldi and Navadurga, petals
        girl(st, f, bx, bz + 2, { trishul: true, expr: "grin" });
        NAV.forEach((g, i) => deity(st, "nav" + i, { ...g, vahanPhase: 0, expr: "smile" }, f, bx - 6 + i * 3, bz - 3 + Math.abs(i - 2) * 0.6, 1.15));
        petals(st, f, bx, bz, 30, 5, 6);
        break;
      }
      case 3: { // Mataji gives her the goat
        const at = beat("L03", 0.484);
        deity(st, "jag", { ...JAGDAMBA, vahanPhase: 0, expr: "smile" }, f, bx, bz - 3, 2.0);
        girl(st, f, bx - 0.6, bz + 2, { expr: f > at + 6 ? "laugh" : "smile", pose: f > at + 6 ? "hands_up" : "stand" });
        burst(st, f, at, bx + 0.75, 0.8, bz + 2.3, 2.2, 10);
        goat(st, f, bx + 0.75, bz + 2.1, 0.8, ease(f, at - 1, at + 8));
        if (f > at) sparks(st, f, bx, 1.0, bz + 2, 14, 1.6, 1 - ease(f, at + 30, at + 90));
        break;
      }
      case 4: { // Mahadev names her Meldi
        shiva(st, f, px, pz - 2.2, 0.35, 1.3);
        glow(st, px, 2.4, pz - 3.0, 4.5, [0.5, 0.5, 0.65]);
        girl(st, f, px - 0.3, pz + 2.6, { pose: "namaste", expr: "smile_closed" });
        sparks(st, f, px - 0.2, 1.2, pz + 1.2, 14, 1.2, ease(f, a + 40, a + 70));
        flame(st, f, px + 1.0, 0.36, pz + 1.0, 0.09); flame(st, f + 9, px - 1.0, 0.36, pz + 1.0, 0.09);
        break;
      }
      case 5: { // the weapons and their meaning
        meldiDeity(st, f, 0, -1.5, 1.55);
        flame(st, f, SHRINE[0] - 0.35, 0.55, SHRINE[2] + 0.95, 0.1);
        const [t, s] = [beat("L05", 0.02), beat("L05", 0.477)], [c, g] = [beat("L06", 0.02), beat("L06", 0.583)];
        icon(st, "trishul", (p) => iconWeapon(p, "trishul"), f, t, -0.42, 2.45, 2.2, 0.72);
        icon(st, "sword", (p) => iconWeapon(p, "sword"), f, s, 0.42, 2.45, 2.2, 0.72);
        icon(st, "chakra", (p) => iconWeapon(p, "chakra"), f, c, -0.42, 1.62, 2.2, 0.72);
        icon(st, "gada", (p) => iconWeapon(p, "gada"), f, g, 0.42, 1.62, 2.2, 0.72);
        for (const [at, x, y] of [[t, -0.42, 2.45], [s, 0.42, 2.45], [c, -0.42, 1.62], [g, 0.42, 1.62]] as const) burst(st, f, at, x, y, 2.15, 0.9, 8);
        break;
      }
      case 6: { // Mata-ni-pachedi: villagers admire the painted cloth
        const at2 = (n: string, o: typeof DEV, lx: number, lz: number, x: object, s = 1) => { const [wx, wz] = atCloth(lx, lz); person(st, n, o, f, wx, wz, x, 0, s); };
        at2("dev", DEV, -1.9, 2.4, { pose: "namaste", expr: "smile_closed" });
        at2("granny", GRANNY, 1.9, 2.2, { pose: "stand", expr: "smile" });
        at2("boy", BOY, -1.0, 3.4, { pose: "hands_up", expr: "grin" }, 0.92);
        at2("man2", MAN2, 2.6, 3.0, { pose: "namaste", expr: "smile_closed" });
        at2("w2", WOM2, -2.8, 3.2, { pose: "stand", expr: "smile" });
        at2("girl", GIRL, 1.2, 3.6, { pose: "stand", expr: "grin", look: -0.4 }, 0.9);
        break;
      }
      case 7: { // night: her true identity is still to come (a dim crown)
        const at = beat("L08", 0.25);
        flame(st, f, SHRINE[0] - 0.35, 0.55, SHRINE[2] + 0.95, 0.1); flame(st, f + 7, SHRINE[0] + 0.35, 0.55, SHRINE[2] + 0.95, 0.1);
        icon(st, "crown", iconCrown, f, at, 0, 3.4, -3, 1.3);
        if (f > at) glow(st, 0, 3.4, -3.1, 3.5 * ease(f, at, at + 20), [0.9, 0.7, 0.3]);
        break;
      }
      case 8: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
