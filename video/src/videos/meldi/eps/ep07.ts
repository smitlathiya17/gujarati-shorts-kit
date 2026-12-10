// Part 7: "અમરત બાપા મેલડી ધામ" — Moti Khadol on the Mahudha-Dakor road, Amrat Bapa, Sunday gadi, pilgrims, open doors.
import TL from "../tl/ep07.json";
import { makeEpisode, K, TLJson, TEMPLE, ROAD_Z, MAP, ease, V3 } from "../story";
import { newStage, person, glow, sparks, burst, petals, flame, flag, icon, walkers, DEV, WOM2, WOM3, WOM4, MAN2, MAN3, BOY, GRANNY, GIRL, FARMER, BAPA } from "../kit";
import { endShot, endStage, meldiAbove } from "./common";
import { iconDeri, iconClock } from "../chars2";
import { geo, PLACES } from "../village";
import type { Folk } from "../chars";

const [tx, , tz] = TEMPLE, [mx, , mz] = MAP;
const [kx, kz] = geo(...PLACES.khadol);
const ON = (n: string, o: Folk): [string, Folk] => [n, o];
const CROWD: [string, Folk][] = [ON("dev", DEV), ON("man2", MAN2), ON("w3", WOM3), ON("boy", BOY), ON("farmer", FARMER), ON("w2", WOM2), ON("man3", MAN3), ON("girl", GIRL), ON("w4", WOM4), ON("granny", GRANNY)];
const FLAGS: V3[] = [[tx, 0, tz - 5.5], [tx - 5, 0, tz + 18], [tx + 5, 0, tz + 18]];
const temFlags = (st: ReturnType<typeof newStage>, f: number) => { flag(st, f, FLAGS[0], 1, 20.2); for (const q of FLAGS.slice(1)) flag(st, f, q, 0.8, 9); };

export const EP7 = makeEpisode({
  tl: TL as TLJson,
  shots: [
    { light: "day", name: "map", sunAz: 150, sunEl: 55, sets: ["map"], dof: 0, cams: [K(0, [mx, 10.5, mz + 6.5], [mx, 0.9, mz + 0.2], 42), K(0.3, [mx + 0.5, 9, mz + 5.5], [mx + 0.5, 0.9, mz], 42), K(1, [mx + kx, 3.2, mz + kz + 2.6], [mx + kx, 0.9, mz + kz], 40)] },
    { light: "day", name: "title", sunAz: 120, sunEl: 40, sets: ["road"], dof: 0, cams: [K(0, [86, 1.7, ROAD_Z + 13], [100, 2.6, ROAD_Z + 5], 42), K(1, [114, 1.8, ROAD_Z + 13], [129.5, 2.0, ROAD_Z + 6], 40)] },
    { light: "day", name: "temple", sunAz: 130, sunEl: 40, sets: ["road", "temple"], dof: 0, cams: [K(0, [tx, 1.6, tz + 42], [tx, 6, tz + 5], 44), K(1, [tx, 1.8, tz + 30], [tx, 7, tz], 44)] },
    { light: "golden", name: "bapa", sunAz: 150, sunEl: 12, sets: ["temple"], dof: { cInf: 10, focus: () => [tx, 2.2, tz + 5.4] }, cams: [K(0, [tx + 1.2, 2.0, tz + 13.5], [tx, 2.1, tz + 3], 40), K(1, [tx + 0.5, 2.0, tz + 11], [tx, 2.2, tz + 3.5], 36)] },
    { light: "night", name: "glow", sunAz: 160, sunEl: 25, sets: ["temple"], dof: 0, cams: [K(0, [tx + 2.5, 1.3, tz + 16.5], [tx, 6, tz - 2], 44, 0.02), K(1, [tx + 1.6, 1.5, tz + 14], [tx, 8, tz - 3], 40, 0.03)] },
    { light: "day", name: "sunday", sunAz: 130, sunEl: 45, sets: ["temple", "road"], dof: 0, cams: [K(0, [tx + 7, 3.4, tz + 16.5], [tx, 1.6, tz + 6], 42), K(1, [tx + 5.5, 3.0, tz + 14.5], [tx, 1.8, tz + 6], 40)] },
    { light: "day", name: "pilgrims", sunAz: 150, sunEl: 55, sets: ["map"], dof: 0, cams: [K(0, [mx, 10, mz + 6], [mx, 0.9, mz + 0.2], 42), K(1, [mx + 0.6, 8.6, mz + 5.2], [mx + 0.5, 0.9, mz + 0.1], 40)] },
    { light: "golden", name: "open", sunAz: 170, sunEl: 12, sets: ["temple", "road"], dof: 5, cams: [K(0, [tx, 2.2, tz + 32], [tx, 3, tz + 10], 42), K(1, [tx, 2.0, tz + 27], [tx, 3.5, tz + 4], 40)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // the map: Kheda district, Mahudha-Dakor road, a pin at Moti Khadol
        const at = beat("L01", 0.42);
        icon(st, "deri", iconDeri, f, at, mx + kx, 1.25, mz + kz, 0.7);
        burst(st, f, at, mx + kx, 1.3, mz + kz + 0.05, 0.9, 9);
        if (f > at) glow(st, mx + kx, 1.0, mz + kz, 1.2, [0.9, 0.6, 0.2]);
        break;
      }
      case 2: { // the road: signboards, pilgrims on foot
        walkers(st, f, CROWD.slice(0, 5), 92, ROAD_Z + 5.4, 1, 0, 1.3);
        break;
      }
      case 3: { // the dham: gate, temple, flags
        temFlags(st, f);
        walkers(st, f, CROWD.slice(3, 8), tx - 2, tz + 34, 0, -1, 1.1, 1.6);
        break;
      }
      case 4: { // Amrat Bapa: simple life, firm faith, a life of seva
        temFlags(st, f);
        const k = beat("L04", 0.55);
        person(st, "bapa", BAPA, f, tx, tz + 5.4, { pose: f < k ? "namaste" : "diya", expr: "smile_closed" }, 1.0, 1.0);
        if (f >= k) glow(st, tx, 2.15, tz + 5.6, 0.9, [1.3, 0.6, 0.18]);
        flame(st, f, tx - 1.2, 1.05, tz - 1.6, 0.09); flame(st, f + 7, tx + 1.2, 1.05, tz - 1.6, 0.09);
        glow(st, tx, 3, tz - 1.8, 3, [0.6, 0.3, 0.1]);
        break;
      }
      case 5: { // night: the place glows with the strength of his tapas
        temFlags(st, f);
        person(st, "bapaS", BAPA, f, tx, tz + 10.5, { pose: "namaste", sit: true, expr: "smile_closed", blink: 1 }, 0, 1.0);
        const k = ease(f, a, a + 60);
        glow(st, tx, 10, tz - 5.5, 14 * k, [0.9, 0.6, 0.25]);
        glow(st, tx, 3, tz - 1.6, 4, [1.0, 0.55, 0.2]);
        sparks(st, f, tx, 6, tz - 3, 26, 6, k);
        for (const s of [-1, 1]) flame(st, f + s * 5, tx + s * 1.2, 1.05, tz - 1.6, 0.09);
        break;
      }
      case 6: { // every Sunday, 10 to 5: the gadi
        temFlags(st, f);
        const h = 10 + 7 * ease(f, beat("L06", 0.3), beat("L06", 0.85));
        icon(st, "clock" + h.toFixed(1), (p) => iconClock(p, h), f, a + 10, tx + 3.0, 3.1, tz + 9.5, 1.5);
        CROWD.forEach(([n, o], i) => {
          const row = Math.floor(i / 2), side = i % 2 ? 0.7 : -0.7;
          const z = tz + 16 - row * 2.2 - ((f - a) / 30) * 0.5;
          person(st, "q" + n, o, f, tx + side, z, { pose: "walk", phase: ((f + i * 5) % 30) / 30, expr: "smile" }, 0, o.kind === "kid" || o.kind === "girl" ? 0.92 : 1);
        });
        break;
      }
      case 7: { // from Surat to Kutch: pilgrims converge on Khadol
        icon(st, "deri", iconDeri, f, a, mx + kx, 1.25, mz + kz, 0.7);
        glow(st, mx + kx, 1.0, mz + kz, 1.2, [0.9, 0.6, 0.2]);
        const from: [number, number][] = [PLACES.surat, PLACES.kutch, PLACES.rajkot, PLACES.ahmedabad, PLACES.vadodara, [70.2, 21.4], [72.1, 23.9]];
        from.forEach(([lon, lat], i) => {
          const [sx, sz] = geo(lon, lat);
          for (let j = 0; j < 3; j++) {
            const u = Math.min(1, Math.max(0, ((f - a - i * 6 - j * 14) / 150)));
            if (u <= 0 || u >= 1) continue;
            const x = mx + sx + (kx - sx) * u, z = mz + sz + (kz - sz) * u;
            person(st, `m${i}_${j}`, CROWD[(i * 3 + j) % CROWD.length][1], f, x, z, { pose: "walk", phase: ((f + j * 9) % 24) / 24, expr: "smile" }, 0.91, 0.28);
          }
          icon(st, "pin" + i, iconDeri, f, a + 4 + i * 5, mx + sx, 1.1, mz + sz, 0.32);
        });
        break;
      }
      case 8: { // no caste, no difference: the doors are open to all
        temFlags(st, f);
        CROWD.forEach(([n, o], i) => {
          const t = (f - a) / 30;
          person(st, "o" + n, o, f, tx - 2.6 + (i % 4) * 1.7, tz + 22 - Math.floor(i / 4) * 2 - t * 0.9, { pose: "walk", phase: ((f + i * 7) % 30) / 30, expr: "smile" }, 0, o.kind === "kid" || o.kind === "girl" ? 0.92 : 1);
        });
        person(st, "bapaG", BAPA, f, tx + 1.8, tz + 17.5, { pose: "bless", expr: "smile" });
        petals(st, f, tx, tz + 18, 14, 4.5, 3);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    void b; void sparks;
    return st;
  },
});
