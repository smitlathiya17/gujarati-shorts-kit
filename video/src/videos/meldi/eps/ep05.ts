// Part 5: "કળિયુગની રાજા મેલડી" — Chamunda's blessing and crown, the sorcerers at Kamakhya, "Raja Meldi".
import TL from "../tl/ep05.json";
import { makeEpisode, K, TLJson, SHRINE, HEAVEN, PLAIN, ease } from "../story";
import { newStage, person, deity, glow, sparks, burst, petals, flame, icon, shrineAt, DEV, WOM2, WOM3, MAN2, MAN3, BOY, GRANNY, GIRL, FARMER, TANTRIK } from "../kit";
import { CHAMUNDA, girl, endShot, endStage, meldiDeity, meldiAbove } from "./common";
import { iconCrown, fxSmoke } from "../chars2";

const [hx, hy, hz] = HEAVEN, [bx, , bz] = PLAIN;

export const EP5 = makeEpisode({
  tl: TL as TLJson,
  kicks: [[746, 0.07]],
  shots: [
    { light: "golden", name: "hook", sunAz: 150, sunEl: 14, dof: 6, cams: [K(0, [0, 1.6, 6.5], [0, 2.6, -1.5], 40), K(1, [0, 1.7, 5.0], [0, 3.0, -1.5], 37)] },
    { light: "day", name: "title", dof: 0, cams: [K(0, [32.4, 2.0, 8.2], [32.4, 1.0, 2], 42), K(1, [37.6, 1.9, 8.2], [37.6, 1.0, 2], 40)] },
    { light: "golden", name: "chamunda", sunAz: 170, sunEl: 12, sets: ["heaven"], dof: { cInf: 9, focus: () => [hx, hy + 2.4, hz - 2] }, cams: [K(0, [hx + 1.2, hy + 1.4, hz + 11.5], [hx, hy + 2.3, hz - 1], 40), K(1, [hx + 0.8, hy + 1.4, hz + 10], [hx, hy + 2.4, hz - 1.5], 37)] },
    { light: "golden", name: "give", sunAz: 170, sunEl: 12, sets: ["heaven"], dof: { cInf: 12, focus: () => [hx, hy + 1.3, hz + 3] }, cams: [K(0, [hx + 1.2, hy + 1.25, hz + 7.6], [hx, hy + 1.4, hz + 3], 38), K(1, [hx + 0.6, hy + 1.2, hz + 6.4], [hx, hy + 1.45, hz + 3], 34)] },
    { light: "night", name: "sorcery", sunAz: 160, sunEl: 25, sets: ["plain"], dof: { cInf: 7, focus: () => [bx, 1.2, bz + 2] }, cams: [K(0, [bx + 2.5, 1.5, bz + 11], [bx, 1.3, bz + 0.5], 40), K(1, [bx + 1.8, 1.4, bz + 9.2], [bx, 1.3, bz + 0.5], 37)] },
    { light: "golden", name: "raja", sunAz: 140, sunEl: 12, dof: 7, cams: [K(0, [1.6, 1.6, 8], [0, 2.1, -1.5], 42), K(1, [1.0, 1.5, 6.4], [0, 2.3, -1.5], 38)] },
    { light: "night", name: "diyas", sunAz: 160, sunEl: 25, dof: { cInf: 9, focus: () => [0, 0.6, -3] }, cams: [K(0, [0.3, 1.5, 3.2], [0, 1.0, -4.8], 40), K(1, [0.2, 1.5, 1.8], [0, 1.2, -5], 37)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // why "Raja" Meldi? a crown above her
        shrineAt(st, f, SHRINE, 1);
        meldiDeity(st, f);
        const at = beat("L01", 0.306);
        icon(st, "crown", iconCrown, f, at, 0, 3.65, -0.9, 0.95);
        if (f > at) glow(st, 0, 3.65, -1.0, 3 * ease(f, at, at + 12), [1.2, 0.9, 0.4]);
        burst(st, f, at, 0, 3.65, -0.85, 1.6, 9);
        break;
      }
      case 2: { // girl Meldi walks along the cart track toward Chamunda's abode
        const t = (f - a) / 30;
        void t;
        girl(st, f, 32.4 + 5.2 * ease(f, a, b - 1), 2, { pose: "walk", phase: (f % 26) / 26, expr: "smile", trishul: false });
        break;
      }
      case 3: { // Chamunda Ma, pleased with her courage
        deity(st, "cham", { ...CHAMUNDA, vahanPhase: 0, expr: "smile" }, f, hx, hz - 1.5, 2.1, 1, hy);
        glow(st, hx, hy + 3, hz - 1.6, 7, [1.0, 0.7, 0.5]);
        girl(st, f, hx, hz + 3, { pose: "namaste", expr: "smile_closed", y: hy });
        sparks(st, f, hx, hy + 2, hz, 14, 2.5, 0.7);
        break;
      }
      case 4: { // the blessing: protect the devotees in Kaliyug; the crown arrives
        const at = beat("L04", 0.074) + 4;
        girl(st, f, hx, hz + 3, { pose: f > at + 8 ? "bless" : "namaste", expr: f > at + 6 ? "grin" : "smile_closed", crown: f >= at ? 1 : 0, y: hy, trishul: f > at + 8 });
        burst(st, f, at, hx, hy + 2.05, hz + 3.1, 1.4, 9);
        if (f >= at) sparks(st, f, hx, hy + 1.6, hz + 3, 12, 0.9, 1 - ease(f, at + 40, b));
        deity(st, "cham", { ...CHAMUNDA, vahanPhase: 0, expr: "smile" }, f, hx, hz - 1.5, 2.1, 1, hy);
        break;
      }
      case 5: { // Kamakhya: sorcerers of black magic, defeated
        const at = beat("L05", 0.911), won = f >= at;
        for (const [n, x, z] of [["t1", -2.4, 0], ["t2", 0, -1.0], ["t3", 2.4, 0.2]] as const) {
          person(st, n, TANTRIK, f, bx + x, bz + z, { pose: won ? "shock" : "point", expr: won ? "shock" : "stern", seed: 33 + x }, 0, 1.0);
          if (!won || f < at + 20) {
            const k = Math.floor(f / 4) % 6;
            st.fx.push({ key: "smoke" + k, cw: 256, ch: 256, draw: (p) => fxSmoke(p, k), x: bx + x * 0.7, y: 1.6, z: bz + z + 1.2, w: 2.2 * (won ? 1 - ease(f, at, at + 20) : 1), h: 2.2 * (won ? 1 - ease(f, at, at + 20) : 1), soft: true });
          }
        }
        girl(st, f, bx, bz + 3.2, { trishul: true, crown: 1, expr: won ? "grin" : "stern" });
        burst(st, f, at, bx, 1.4, bz + 3.4, 4, 12);
        if (won) { glow(st, bx, 1.4, bz + 3.2, 7 * (1 - 0.6 * ease(f, at + 6, at + 30)), [1.8, 1.5, 0.9]); sparks(st, f, bx, 1, bz + 2, 20, 3, 1); }
        else glow(st, bx, 1.4, bz + 3.2, 1.6, [0.8, 0.6, 0.3]);
        break;
      }
      case 6: { // "Raja Meldi, Meldi Sarkar": devotees cheer at the deri
        shrineAt(st, f, SHRINE, 1);
        meldiDeity(st, f, 0, -2.2, 1.45);
        glow(st, 0, 1.9, -2.4, 4.5, [1.1, 0.8, 0.3]);
        const cast = [["dev", DEV, -2.3, 0.6], ["man2", MAN2, 2.4, 0.2], ["boy", BOY, -1.5, 2.2], ["w3", WOM3, 1.8, 2.0], ["farmer", FARMER, 3.4, -1.2], ["granny", GRANNY, -3.3, -0.8]] as const;
        for (const [n, o, x, z] of cast) person(st, n, o, f, x, z, { pose: n === "granny" ? "namaste" : "hands_up", expr: n === "granny" ? "smile_closed" : "laugh" }, 0, n === "boy" ? 0.95 : 1);
        petals(st, f, 0, -0.5, 18, 4, 3);
        break;
      }
      case 7: { // a field of diyas: a true prayer is heard
        for (let r = 0; r < 3; r++) for (let i = 0; i < 7; i++) flame(st, f + i * 7 + r * 3, -1.8 + i * 0.6, 0.05, -2.2 - r * 0.6, 0.07);
        flame(st, f, SHRINE[0] - 0.35, 0.55, SHRINE[2] + 0.95, 0.1); flame(st, f + 7, SHRINE[0] + 0.35, 0.55, SHRINE[2] + 0.95, 0.1);
        glow(st, 0, 1.2, -5.2, 2.4, [0.7, 0.35, 0.1]);
        person(st, "w2", WOM2, f, -1.4, -4.1, { pose: "namaste", expr: "smile_closed" });
        person(st, "man3", MAN3, f, 1.5, -4.2, { pose: "namaste", expr: "smile_closed" });
        person(st, "girl", GIRL, f, -0.5, -3.9, { pose: "namaste", expr: "smile_closed" }, 0, 0.88);
        break;
      }
      case 8: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
