// Part 6: "લોકોની દેવી" — not in big books but in hearts: field, paadar diya, garba, shrines across Gujarat, pachedi.
import TL from "../tl/ep06.json";
import { makeEpisode, K, TLJson, SHRINE, FIELD_SHRINE, MAP, PACHEDI, atCloth, ease } from "../story";
import { newStage, person, glow, sparks, burst, petals, flame, flag, icon, shrineAt, DEV, WOM2, WOM3, WOM4, MAN2, MAN3, BOY, GRANNY, GIRL, FARMER } from "../kit";
import { endShot, endStage, meldiDeity, meldiAbove, ITEM_CAMS } from "./common";
import { iconBook, iconHeart, iconDeri } from "../chars2";
import { geo, PLACES } from "../village";

const [mx, , mz] = MAP;
/** shrine pins across Gujarat (lon, lat) */
const PINS: [number, number][] = [[72.58, 23.02], [70.8, 22.3], [69.67, 23.25], [72.83, 21.17], [73.18, 22.3], [71.9, 21.8], [70.1, 21.6], [72.1, 23.6], [73.6, 21.7],
  [71.4, 22.9], [72.6, 22.2], [69.9, 22.6], [70.9, 21.3], [72.9, 23.9], [73.4, 23.1], [71.2, 23.9]];
const NAMES = ["dev", "w2", "w3", "w4", "girl", "granny", "w2b", "dev2"];
const DANCERS = [DEV, WOM2, WOM3, WOM4, GIRL, GRANNY, WOM3, DEV];

export const EP6 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "day", name: "items", sunAz: 140, sunEl: 40, dof: { cInf: 11, focus: () => [0, 2, 2.2] }, cams: ITEM_CAMS },
    { light: "day", name: "title", dof: 0, cams: [K(0, [20, 20, 30], [0, 0, -6], 44), K(1, [-10, 18, 30], [0, 0, -6], 44, -0.02)] },
    { light: "day", name: "field", sunAz: 110, sunEl: 40, dof: (f) => ({ cInf: 10, focus: () => (f < 465 ? [28, 1.4, 0] : [-0.9, 1.3, -4.1]) }),
      cams: [K(0, [33, 1.4, 5], [27, 1.3, -1], 40, -0.02), K(0.48, [32, 1.5, 4.2], [27, 1.3, -1.3], 37, -0.02), K(0.49, [2.2, 1.35, 1.0], [-0.5, 1.2, -4.5], 38, 0.02), K(1, [1.6, 1.3, 0], [-0.6, 1.2, -4.5], 35, 0.02)] },
    { light: "night", name: "garba", sunAz: 160, sunEl: 25, sets: ["garba"], dof: { cInf: 6, focus: () => [0, 1.2, 4] }, cams: [K(0, [0, 3.0, 15.5], [0, 1.3, 4], 40), K(1, [4, 2.6, 13.5], [0, 1.3, 4], 38, -0.02)] },
    { light: "day", name: "map", sunAz: 150, sunEl: 55, sets: ["map"], dof: 0, cams: [K(0, [mx, 9.4, mz + 6.2], [mx, 0.9, mz + 0.2], 42), K(1, [mx + 0.3, 8.6, mz + 5.4], [mx + 0.2, 0.9, mz + 0.2], 42)] },
    { light: "day", name: "cloth", sunAz: 120, sunEl: 40, sets: ["pachedi"], dof: { cInf: 8, focus: () => [PACHEDI[0], 2.2, PACHEDI[2]] }, cams: [K(0, [...atCloth(1.6, 9.5), 1.5] as never, [PACHEDI[0], 2.3, PACHEDI[2]], 42, -0.02), K(1, [...atCloth(0.6, 7), 1.6] as never, [PACHEDI[0], 2.4, PACHEDI[2]], 38, -0.02)] },
    { light: "golden", name: "offer", sunAz: 150, sunEl: 12, dof: { cInf: 10, focus: () => [-0.3, 1.3, -3.6] }, cams: [K(0, [2.6, 1.45, 0.4], [0, 1.3, -5.2], 40), K(1, [2.0, 1.4, -0.8], [0, 1.3, -5], 36)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // not in big books ... in hearts
        meldiDeity(st, f, 0, -1.5, 1.55);
        flame(st, f, SHRINE[0] - 0.35, 0.55, SHRINE[2] + 0.95, 0.1);
        const bk = beat("L01", 0.229), ht = beat("L01", 0.583);
        icon(st, "book", iconBook, f, bk, 0, 2.05, 2.2, 0.95, ht - 10);
        icon(st, "heart", iconHeart, f, ht, 0, 2.05, 2.2, 0.95);
        burst(st, f, ht, 0, 2.05, 2.15, 1.2, 9, "#ffb0b8");
        if (f > ht) sparks(st, f, 0, 1.8, 2.2, 10, 0.6, 1);
        break;
      }
      case 2: { // the village from above; people heading to the deri
        flag(st, f, SHRINE, 1); flag(st, f, FIELD_SHRINE, 0.55);
        const t = (f - a) / 30;
        for (const [i, [n, o]] of ([["w2", WOM2], ["man2", MAN2], ["boy", BOY], ["w3", WOM3]] as const).entries())
          person(st, n, o, f, -8 + i * 0.9 + t * 0.9, 6 - i * 0.6 - t * 0.9, { pose: "walk", phase: ((f + i * 7) % 30) / 30 });
        person(st, "dev", DEV, f, -0.8, -3.2, { pose: "namaste", expr: "smile_closed" });
        break;
      }
      case 3: { // the farmer before sowing; a diya at the paadar
        const cut = Math.round(a + (b - a) * 0.485);
        if (f < cut) {
          flag(st, f, FIELD_SHRINE, 0.55);
          flame(st, f, FIELD_SHRINE[0] + 0.55, 0.3, FIELD_SHRINE[2], 0.08);
          person(st, "farmer", FARMER, f, 28.2, 0.4, { pose: "namaste", expr: "smile_closed" });
        } else {
          shrineAt(st, f, SHRINE, 1);
          person(st, "dev", DEV, f, -0.95, -4.1, { pose: "diya", expr: "smile", look: 0.4 });
          person(st, "man3", MAN3, f, 1.15, -3.7, { pose: "namaste", expr: "nervous" });
          glow(st, -0.9, 1.12, -4.0, 0.9, [1.3, 0.6, 0.18]);
        }
        break;
      }
      case 4: { // Navratri garba around the mandvi
        const rot = (f - a) * 0.012;
        DANCERS.forEach((o, i) => {
          const ang = rot + (i / DANCERS.length) * Math.PI * 2;
          person(st, "g" + NAMES[i], o, f, Math.sin(ang) * 3.0, 4 + Math.cos(ang) * 3.0, { pose: i % 2 ? "clap" : "walk", phase: ((f + i * 6) % 24) / 24, expr: "laugh" }, 0, o.kind === "girl" ? 0.9 : 1);
        });
        person(st, "dhol", MAN2, f, 4.8, 7.2, { pose: "dhol", phase: (f % 12) / 12, expr: "grin" });
        flame(st, f, 0, 0.95, 4, 0.1);
        glow(st, 0, 1.6, 4, 4, [1.0, 0.6, 0.25]);
        for (let i = 0; i < 4; i++) glow(st, (i % 2 ? 1 : -1) * 1.0, 2.4, 4 + (i < 2 ? 1 : -1) * 1.0, 0.8, [1.4, 0.8, 0.3]);
        break;
      }
      case 5: { // shrines in village after village across Gujarat
        PINS.forEach(([lon, lat], i) => {
          const [x, z] = geo(lon, lat), at = a + 12 + i * 8;
          icon(st, "deri", iconDeri, f, at, mx + x, 1.3, mz + z, 0.8);
          if (f > at) glow(st, mx + x, 0.95, mz + z, 0.6, [0.8, 0.5, 0.15]);
        });
        void PLACES;
        break;
      }
      case 6: { // painters on the pachedi, singers in bhajans
        const at2 = (n: string, o: typeof DEV, lx: number, lz: number, x: object) => { const [wx, wz] = atCloth(lx, lz); person(st, n, o, f, wx, wz, x); };
        at2("painter", MAN3, -2.1, 1.0, { pose: "point", expr: "smile", look: -0.6 });
        at2("singer", FARMER, 2.4, 2.6, { pose: "dhol", phase: (f % 16) / 16, expr: "laugh" });
        at2("granny", GRANNY, 1.2, 3.6, { pose: "clap", phase: (f % 20) / 20, expr: "smile" });
        break;
      }
      case 7: { // a wish granted: the devotee returns with an offering
        shrineAt(st, f, SHRINE, 1);
        person(st, "w4", WOM4, f, 0.4, -3.8, { pose: f < beat("L07", 0.55) ? "thali" : "namaste", expr: "relief" });
        person(st, "boy", BOY, f, -1.3, -3.2, { pose: "namaste", expr: "smile_closed" }, 0, 0.92);
        petals(st, f, -0.2, -4, 12, 3.6, 1.6);
        break;
      }
      case 8: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
