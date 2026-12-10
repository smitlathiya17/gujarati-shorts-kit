// Part 12: "રાજાની જીદ" — Malharrao Gaekwad stops at the Jasalpur vav, orders its carved stones to Kadi; the carts won't move.
import TL from "../tl/ep12.json";
import { makeEpisode, K, TLJson, ease } from "../story";
import { newStage, person, glow, sparks, burst, icon, card, blob } from "../kit";
import { endShot, endStage, meldiAbove } from "./common";
import { elephant, iconStone } from "../chars3";
import { MAN2 } from "../kit";
import { VAV, VAV_H, RAJA, WORKER, rajaOnHorse, cartAt, stoneSlab, stepY } from "./s2";
import { fxPuff } from "../toon";

const [vx, , vz] = VAV, H = VAV_H, FZ = vz + 30; // the dirt road in front of the plinth
const VAVS = ["vav"];
const puff = (st: ReturnType<typeof newStage>, f: number, x: number, y: number, z: number, s: number, i = 0) => {
  const per = 24, u = ((f + i * 7) % per) / per;
  st.fx.push({ key: "puff" + Math.floor(u * 8), cw: 256, ch: 256, draw: (p) => { p.g.scale(256 / 500, 256 / 500); fxPuff(p, Math.floor(u * 8) / 8); }, x: x - u * 0.6, y: y + u * 0.4, z, w: s * (0.5 + u), h: s * (0.5 + u), soft: true });
};
const iconEleph = (p: Parameters<typeof elephant>[0]) => { p.ell(256, 256, 220, 220, "#fff1c4", 10); p.g.save(); p.g.translate(56, 40); p.g.scale(0.4, 0.4); elephant(p, {}); p.g.restore(); };

export const EP12 = makeEpisode({
  tl: TL as TLJson,
  kicks: [],
  shots: [
    { light: "golden", name: "hook", sunAz: 150, sunEl: 14, sets: VAVS, dof: { cInf: 8, focus: () => [vx - 4, 1.6, FZ] }, cams: [K(0, [vx + 2, 2.2, FZ + 11], [vx - 3, 2.6, FZ - 4], 42), K(1, [vx + 1, 2.0, FZ + 8.5], [vx - 3, 2.6, FZ - 4], 38)] },
    { light: "day", name: "title", sunAz: 120, sunEl: 40, sets: VAVS, dof: 0, cams: [K(0, [vx - 20, 2.3, FZ + 10], [vx - 20, 2.0, FZ], 42), K(1, [vx, 2.3, FZ + 10], [vx, 2.0, FZ], 42)] },
    { light: "day", name: "drink", sunAz: 150, sunEl: 50, sets: VAVS, dof: { cInf: 8, focus: () => [vx, 1.2, vz - 5] }, cams: [K(0, [vx + 2.2, 3.2, vz + 3], [vx, 1.0, vz - 5.5], 40), K(1, [vx + 1.6, 2.8, vz + 1.5], [vx, 1.0, vz - 5.5], 36)] },
    { light: "day", name: "stones", sunAz: 150, sunEl: 50, sets: VAVS, dof: 0, cams: [K(0, [vx - 1.2, 3.0, vz + 6], [vx + 1.0, 1.8, vz - 2], 42), K(1, [vx - 0.8, 2.8, vz + 4.6], [vx + 1.0, 1.8, vz - 2], 38)] },
    { light: "day", name: "order", sunAz: 130, sunEl: 45, sets: VAVS, dof: 0, cams: [K(0, [vx + 2, H + 2.6, vz + 25], [vx - 0.6, H + 0.4, vz + 11], 44), K(1, [vx + 1.2, H + 2.4, vz + 22.5], [vx - 0.6, H + 0.5, vz + 11], 42)] },
    { light: "day", name: "carts", sunAz: 140, sunEl: 40, sets: VAVS, dof: { cInf: 7, focus: () => [vx, 1.4, FZ] }, cams: [K(0, [vx + 3, 1.8, FZ + 10], [vx + 0.5, 1.6, FZ], 40), K(1, [vx + 2, 1.7, FZ + 8.4], [vx + 0.5, 1.6, FZ], 37)] },
    { light: "day", name: "push", sunAz: 140, sunEl: 40, sets: VAVS, dof: { cInf: 7, focus: () => [vx - 1, 1.4, FZ] }, cams: [K(0, [vx - 5, 1.6, FZ + 8], [vx - 0.5, 1.4, FZ], 40), K(1, [vx - 4, 1.6, FZ + 6.8], [vx - 0.5, 1.4, FZ], 37)] },
    { light: "golden", name: "angry", sunAz: 150, sunEl: 12, sets: VAVS, dof: { cInf: 8, focus: () => [vx - 3, 2, FZ + 2] }, cams: [K(0, [vx - 1, 1.8, FZ + 10], [vx - 3, 2.4, FZ + 2], 40), K(1, [vx - 1.6, 1.8, FZ + 8.2], [vx - 3, 2.5, FZ + 2], 36)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // a king on horseback, eyes on the stepwell's stones
        rajaOnHorse(st, f, vx - 4, FZ - 2, { pose: "point", expr: "grin" });
        icon(st, "stone", iconStone, f, a + 30, vx - 1.5, 3.7, FZ - 3, 1.0);
        break;
      }
      case 2: rajaOnHorse(st, f, vx - 20.5 + 20.5 * ease(f, a, b - 1), FZ, { walk: true }); break; // ~150 years ago: Malharrao rides by
      case 3: { // thirsty, he stops at the vav to drink
        person(st, "rajaD", RAJA, f, vx + 0.4, vz - 5.4, { pose: "bow", expr: "smile_closed" }, stepY(vz - 5.4));
        person(st, "servant", WORKER, f, vx - 1.6, vz - 3.6, { pose: "stand", expr: "smile" }, stepY(vz - 3.6));
        break;
      }
      case 4: { // the carved stones: "these belong in my palace!"
        const at = beat("L04", 0.27);
        person(st, "rajaS", RAJA, f, vx - 0.6, vz - 1.0, { pose: f > at ? "point" : "shock", expr: f > at ? "grin" : "shock" }, stepY(vz - 1.0));
        stoneSlab(st, "w", vx + 2.6, vz - 2.2, 0.9, 1, stepY(vz - 2.2));
        burst(st, f, at, vx - 0.6, 3.4, vz - 0.9, 1.2, 8);
        break;
      }
      case 5: { // the order: take the stones to Kadi
        const at = beat("L05", 0.15);
        person(st, "rajaO", RAJA, f, vx - 2.4, vz + 15.5, { pose: "point", expr: "stern" }, H);
        for (const [i, x] of [-0.6, 0.8, 2.2].entries()) person(st, "wk" + i, { ...WORKER, seed: 47 + i * 3 }, f, vx + x, vz + 9 - i * 1.6, { pose: f > at + 10 ? "hands_up" : "listen", expr: "neutral" }, stepY(vz + 9 - i * 1.6));
        if (f > at + 10) for (const [i, x] of [-0.6, 0.8, 2.2].entries()) stoneSlab(st, "h" + i, vx + x, vz + 9 - i * 1.6 + 0.05, 0.38, i, stepY(vz + 9 - i * 1.6) + 2.15);
        burst(st, f, at, vx - 2.2, H + 2.4, vz + 14.1, 1.4, 8);
        break;
      }
      case 6: { // carts loaded ... and not one step forward
        const at = beat("L06", 0.55);
        cartAt(st, f, "c1", vx + 0.5, FZ, { strain: f > at ? 0.6 + 0.4 * Math.sin(f * 0.3) : 0, roll: f < at - 20 });
        person(st, "driver", MAN2, f, vx + 3.4, FZ + 0.6, { pose: f > at ? "shock" : "point", expr: f > at ? "shock" : "smile" });
        if (f > at) for (let i = 0; i < 3; i++) puff(st, f, vx - 1.4 + i * 0.8, 0.3, FZ + 0.4, 0.8, i);
        break;
      }
      case 7: { // oxen strain, men push; the wheels seem stuck to the earth
        cartAt(st, f, "c1", vx + 0.5, FZ, { strain: 0.7 + 0.3 * Math.sin(f * 0.35) });
        for (const [i, x] of [-1.3, -0.6].entries()) person(st, "pu" + i, { ...WORKER, seed: 51 + i * 4 }, f, vx + x, FZ - 0.25 + i * 0.5, { pose: "hands_up", expr: "pained" });
        person(st, "driver", MAN2, f, vx + 3.4, FZ + 0.6, { pose: "point", expr: "pained" });
        for (let i = 0; i < 4; i++) puff(st, f, vx - 1 + i * 0.9, 0.25, FZ + 0.5, 0.9, i);
        void blob;
        break;
      }
      case 8: { // but the king would not give up: "bring the elephants!"
        const at = beat("L08", 0.72);
        rajaOnHorse(st, f, vx - 3, FZ + 2, { pose: "point", expr: "stern" });
        icon(st, "eleph", iconEleph, f, at, vx - 2.2, 4.0, FZ + 2.4, 1.1);
        burst(st, f, at, vx - 2.2, 4.0, FZ + 2.5, 2, 9);
        if (f > at) glow(st, vx - 2.2, 4.0, FZ + 2.4, 2, [0.6, 0.5, 0.3]);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    void card; void sparks;
    return st;
  },
});
