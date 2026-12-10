// Part 1: "મેલડી મા કોણ છે?" (hand-timed shots; first 3D episode)
import TL from "../tl/ep01.json";
import { makeEpisode, KF, ease, popK, TLJson, SHRINE, FIELD_SHRINE, NEEM } from "../story";
import { Stage, newStage, person, blob, glow, flame, flag, petals, sparks, deity, card, DEV, WOM2, FARMER, MAN2, GRANNY, BOY, GIRL, MELDI_W } from "../kit";
import { demon, Folk, Goddess, fxBurst } from "../chars";

const shrineLamps = (st: Stage, f: number, s = 1) => {
  flame(st, f, SHRINE[0] - 0.35, 0.55, SHRINE[2] + 0.95, 0.1); flame(st, f + 7, SHRINE[0] + 0.35, 0.55, SHRINE[2] + 0.95, 0.1);
  glow(st, SHRINE[0], 1.2, SHRINE[2] + 0.8, 1.6 * s, [0.5, 0.25, 0.08]); flag(st, f, SHRINE, 1);
};
const TOTAL = Math.round(TL.dur * 30);
export const EP1 = makeEpisode({
  tl: TL as TLJson,
  title: { a: 300, b: 478 }, flash: 297, endAt: 1838, jayAt: 1975,
  kicks: [[690, 0.05], [1640, 0.08], [1700, 0.06]],
  xfade: [[1110, 12], [1830, 18]],
  shots: [
    { at: 0, light: "golden", name: "shrine", sunAz: 145, sunEl: 11, dof: (f) => ({ cInf: f < 150 ? 6 : 11 }), cams: [KF(0, [3.5, 1.1, 9], [0, 1.6, -6], 42, 0.03), KF(170, [1.4, 1.2, 1.6], [0, 1.35, -6], 38, 0.02), KF(296, [0.4, 1.2, -1.2], [0, 1.25, -6], 36, 0)] },
    { at: 300, light: "day", name: "title", dof: 0, cams: [KF(300, [-16, 22, 26], [2, 0, -6], 44), KF(478, [6, 16, 26], [10, 0, -6], 44, -0.02)] },
    { at: 480, light: "day", name: "devotee", sunAz: 140, sunEl: 40, dof: { cInf: 12, focus: () => [-0.6, 1.5, 0.2] }, cams: [KF(480, [1.6, 1.4, -4.6], [-0.3, 1.2, 1.2], 44, -0.03), KF(689, [1.4, 1.35, -3.9], [-0.4, 1.25, 1.0], 40, -0.04)] },
    { at: 690, light: "golden", name: "meldi", sunAz: 150, sunEl: 14, dof: 9, cams: [KF(690, [0, 1.1, 4.6], [0, 2.75, -1.5], 36), KF(860, [0, 1.15, 3.6], [0, 2.85, -1.5], 34), KF(915, [0, 1.3, 6.5], [0, 1.9, -1.5], 40), KF(944, [0, 1.3, 6.2], [0, 1.9, -1.5], 40)] },
    { at: 945, light: "day", name: "vahans", sunAz: 120, dof: 8, cams: [KF(945, [-3.6, 1.5, 6.5], [-3.4, 1.6, 0], 40, 0.03), KF(985, [-3.6, 1.5, 6.4], [-3.4, 1.6, 0], 40, 0.03), KF(1005, [0, 1.5, 6.6], [0, 1.6, 0.6], 40), KF(1038, [0, 1.5, 6.5], [0, 1.6, 0.6], 40),
      KF(1058, [3.6, 1.5, 6.5], [3.4, 1.6, 0], 40, -0.03), KF(1109, [3.4, 1.5, 6.0], [3.4, 1.6, 0], 38, -0.03)] },
    { at: 1110, light: "golden", name: "grandma", sunAz: 155, sunEl: 12, dof: { cInf: 10, focus: () => [-6.0, 1.2, -8.0] }, cams: [KF(1110, [-2.6, 1.15, -2.3], [-6.0, 0.95, -7.6], 38, 0.02), KF(1339, [-3.3, 1.1, -3.4], [-6.0, 0.95, -7.6], 36, 0.03)] },
    { at: 1340, light: "day", name: "field", sunAz: 110, sunEl: 40, dof: (f) => ({ cInf: f < 1480 ? 10 : 0, focus: () => [28, 1.4, 0] }), cams: [KF(1340, [33, 1.4, 5], [27, 1.3, -1], 40, -0.02), KF(1450, [32, 1.6, 4], [27, 1.4, -1.5], 36, -0.02), KF(1579, [44, 13, 16], [20, 0, -6], 44, 0)] },
    { at: 1580, light: "night", name: "shadow", sunAz: 160, sunEl: 25, dof: { cInf: 6, focus: () => [0, 1.3, 7] }, cams: [KF(1580, [1, 1.0, 12], [0, 3.5, -10], 44, 0.04), KF(1745, [0.6, 1.1, 11], [0, 5, -18], 40, 0.05), KF(1829, [0.3, 2.0, 2.0], [0, 15.2, -30], 30, 0.02)] },
    { at: 1830, light: "golden", name: "end", sunAz: 145, sunEl: 11, dof: 7, cams: [KF(1830, [0.6, 1.2, -1.8], [0, 1.4, -6], 36), KF(TOTAL, [3.8, 1.6, 10], [0, 1.9, -6], 42, 0.02)] },
  ],
  stage: (id, { f, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // dusk: a woman lights the diya at Meldi Maa's deri, a man bows, two people pass behind
        shrineLamps(st, f);
        person(st, "dev", DEV, f, -0.95, -4.1, { pose: "diya", expr: "smile", look: 0.4 });
        person(st, "man2", MAN2, f, 1.15, -3.7, { pose: "namaste", expr: "smile_closed" });
        const w = (f / 30) * 1.1;
        person(st, "w2walk", WOM2, f, -11 + w, -12.5, { pose: "walk", phase: (f % 30) / 30, expr: "smile" });
        person(st, "boywalk", BOY, f, -12.2 + w, -12.0, { pose: "walk", phase: ((f + 15) % 26) / 26, expr: "grin" });
        glow(st, -0.95 + 0.05, 1.12, -4.0, 0.9, [1.3, 0.6, 0.18]);
        break;
      }
      case 2: { // aerial: the village by day
        flag(st, f, SHRINE, 1); flag(st, f, FIELD_SHRINE, 0.55);
        person(st, "dev", DEV, f, -0.8, -3.2, { pose: "namaste", expr: "smile_closed" });
        person(st, "w2walk", WOM2, f, -6 + f / 60, 2, { pose: "walk", phase: (f % 30) / 30 });
        person(st, "farmer", FARMER, f, 31, 1, { pose: "stand", expr: "smile" });
        person(st, "boy", BOY, f, 4, 1, { pose: "hands_up", expr: "laugh" });
        person(st, "girl", GIRL, f, 5, 2, { pose: "stand", expr: "grin" });
        break;
      }
      case 3: { // devotees pray; the prayer is heard at once (sparks + petals on "તરત સાંભળે છે")
        flag(st, f, SHRINE, 1);
        const heard = beat("L03", 0.72);
        person(st, "dev", DEV, f, -0.6, 0.2, { pose: "namaste", expr: f > heard + 6 ? "relief" : "smile_closed", blink: f > heard + 6 ? undefined : 0 });
        person(st, "w2", WOM2, f, 0.75, 1.5, { pose: "namaste", expr: "smile_closed" });
        person(st, "man2", MAN2, f, -1.9, 2.0, { pose: "namaste", expr: "smile_closed" });
        person(st, "boy", BOY, f, 0.2, 2.6, { pose: "namaste", expr: "smile_closed" });
        if (f > heard) {
          const k = ease(f, heard, heard + 14);
          sparks(st, f, -0.6, 1.0, 0.2, 14, 1.1, k);
          glow(st, -0.6, 1.5, 0.15, 2.4 * k, [0.9, 0.7, 0.3]);
          petals(st, f, -0.3, 1.0, 14, 3.4, 1.8);
        }
        break;
      }
      case 4: { // Meldi Maa: eight arms open, the weapons arrive on their words, then the goat
        shrineLamps(st, f, 1.5);
        const B = [0.27, 0.36, 0.46, 0.54].map((k) => beat("L04", k));
        const arms = 2 + 6 * ease(f, 694, 744);
        const pop = MELDI_W.map((_, i) => i < 4 ? ease(f, 700 + i * 8, 716 + i * 8) : popK(f, B[[6, 7, 4, 5].indexOf(i)] ?? 0));
        // [trishul=6, sword=7, chakra=4, gada=5] in the order spoken
        const order = [6, 7, 4, 5];
        order.forEach((wi, j) => { pop[wi] = popK(f, B[j]); });
        deity(st, "meldi", { sari: "#c0283a", blouse: "#e8a02a", vahan: "goat", arms, weapons: MELDI_W, pop, seed: 2, vahanPhase: 0 }, f, 0, -1.5, 1.55);
        const a0 = ease(f, 690, 700);
        glow(st, 0, 1.95, -1.7, 4.2 * a0, [1.3, 0.9, 0.35]);
        sparks(st, f, 0, 1.2, -1.4, 20, 2.2, a0);
        if (f < 699) st.fx.push({ key: "burst", cw: 256, ch: 256, draw: (p) => fxBurst(p), x: 0, y: 2.0, z: -1.3, w: 2.2 * ease(f, 690, 698), h: 2.2 * ease(f, 690, 698), glow: [1.6, 1.4, 1.0] });
        for (const [j, at] of B.entries()) if (f >= at - 1 && f < at + 6) {
          const wi = order[j], side = wi % 2 ? 1 : -1, k2 = Math.floor(wi / 2);
          const off = [[175, 70], [240, -40], [228, -160], [150, -262]][k2];
          const hx = side * off[0] * 0.00216 * 1.55, hy = (975 - 494 - off[1]) * 0.00216 * 1.55; // hand position on the card
          st.fx.push({ key: "burst", cw: 256, ch: 256, draw: (p) => fxBurst(p), x: hx, y: hy, z: -1.2, w: 0.9, h: 0.9, glow: [1.5, 1.3, 0.9] });
        }
        break;
      }
      case 5: { // three mothers, three rides: Khodiyar on the crocodile, Bahuchar on the rooster, Meldi on the goat
        flag(st, f, SHRINE, 1);
        const B = [0.02, 0.32, 0.7].map((k) => beat("L05", k));
        const g: [string, Goddess, number, number][] = [
          ["khodiyar", { sari: "#f1ece0", blouse: "#c0283a", vahan: "croc", arms: 4, weapons: ["abhaya", "lotus", "trishul", "sword"], seed: 12 }, -3.4, 0],
          ["bahuchar", { sari: "#d9467a", blouse: "#f4d35e", vahan: "rooster", arms: 4, weapons: ["abhaya", "lotus", "sword", "trishul"], seed: 15 }, 0, 0.6],
          ["meldi", { sari: "#c0283a", blouse: "#e8a02a", vahan: "goat", arms: 8, weapons: MELDI_W, seed: 2 }, 3.4, 0],
        ];
        g.forEach(([n, d, x, z], i) => {
          const a = popK(f, B[i]);
          if (a <= 0) return;
          deity(st, n, { ...d, vahanPhase: 0 }, f, x, z, 1.18, Math.min(1, a));
          glow(st, x, 1.6, z - 0.2, 3.2 * Math.min(1, a), [0.6, 0.45, 0.2]);
          if (f < B[i] + 5) st.fx.push({ key: "burst", cw: 256, ch: 256, draw: (p) => fxBurst(p), x, y: 1.4, z: z + 0.3, w: 1.5 * ease(f, B[i] - 2, B[i] + 4), h: 1.5 * ease(f, B[i] - 2, B[i] + 4), glow: [1.5, 1.3, 1.0] });
        });
        break;
      }
      case 6: { // dusk under the neem: granny tells the story, two kids listen
        const gx = NEEM[0] + 1.6, gz = NEEM[2] + 1.8;
        person(st, "granny", GRANNY, f, gx, gz, { pose: "tell", sit: true, expr: "smile", phase: (f % 60) / 60 }, 0.46);
        blob(st, gx, gz, 2.0);
        person(st, "boy", BOY, f, -4.75, -7.4, { pose: "listen", sit: true, expr: "grin", look: -0.7 }, 0, 0.95);
        person(st, "girl", GIRL, f, -6.6, -6.6, { pose: "listen", sit: true, expr: "smile", look: 0.7 }, 0, 0.95);
        flame(st, f, gx + 1.0, 0.05, gz + 0.6, 0.1);
        sparks(st, f, gx + 0.6, 1.6, gz + 0.4, 10, 2.4, 0.7);
        break;
      }
      case 7: { // the field: a farmer bows to the little field shrine; then the whole village from above
        flag(st, f, FIELD_SHRINE, 0.55);
        person(st, "farmer", FARMER, f, 28.2, 0.4, { pose: f < 1450 ? "namaste" : "hands_up", expr: f < 1450 ? "smile_closed" : "laugh" });
        person(st, "w2walk", WOM2, f, 25.5, 6 - (f - 1340) / 45, { pose: "walk", phase: (f % 30) / 30, expr: "smile" });
        flame(st, f, FIELD_SHRINE[0] + 0.55, 0.3, FIELD_SHRINE[2], 0.08);
        if (f > 1450) { // families gather at the main shrine for the wide
          flag(st, f, SHRINE, 1); shrineLamps(st, f);
          const fam: [string, Folk, number, number][] = [["dev", DEV, -1, -3], ["man2", MAN2, 1, -2.6], ["boy", BOY, 0, -2], ["granny", GRANNY, -2.2, -1.8], ["girl", GIRL, 2, -1.6], ["w2", WOM2, 3, -3.2]];
          for (const [n, o, x, z] of fam) person(st, n + "f", o, f, x, z, { pose: "namaste", expr: "smile_closed" });
        }
        break;
      }
      case 8: { // night: the demon rises behind the village; the villagers freeze
        const rise = ease(f, 1600, 1700);
        st.fx.push({ key: "demon" + Math.round(ease(f, 1630, 1650) * 10), cw: 1000, ch: 1000, draw: (p) => demon(p, ease(f, 1630, 1650)), x: 0, y: -10 + 20 * rise, z: -30, w: 24, h: 24 });
        if (f > 1630) for (const s of [-1, 1]) glow(st, s * 1.75, -10 + 20 * rise + 12 - 0.27 * 24, -29.6, 2.8 * ease(f, 1630, 1650), [2.4, 0.4, 0.2]);
        const sc = f > 1640, near = f < 1762;
        if (near) person(st, "w2", WOM2, f, -0.8, 7.6, { pose: sc ? "shock" : "stand", expr: sc ? "shock" : "nervous" });
        if (near) person(st, "farmer", FARMER, f, 0.85, 7.9, { pose: sc ? "shock" : "stand", expr: sc ? "shock" : "nervous" });
        if (near) person(st, "boy", BOY, f, 0.05, 8.6, { pose: sc ? "shock" : "stand", expr: sc ? "shock" : "nervous" }, 0, 0.95);
        flame(st, f, SHRINE[0], 0.55, SHRINE[2] + 0.95, 0.1 * (1 - 0.6 * ease(f, 1640, 1660)));
        break;
      }
      case 9: { // the deri at dusk again: jay Meldi Maa
        shrineLamps(st, f, 1.2);
        person(st, "dev", DEV, f, -1.0, -3.9, { pose: "namaste", expr: "smile_closed" });
        person(st, "man2", MAN2, f, 1.2, -3.6, { pose: "namaste", expr: "smile_closed" });
        person(st, "boy", BOY, f, 0.1, -3.0, { pose: "namaste", expr: "smile_closed" }, 0, 0.95);
        petals(st, f, 0, -4, 16, 4, 2.4);
        break;
      }
    }
    return st;
  },
});
void card; void blob; void flag;
