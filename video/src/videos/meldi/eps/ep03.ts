// Part 3: "મેલડીનું પ્રાગટ્ય" — Amaruva hides in a cow skeleton; Mataji shapes a girl from her own mel; Meldi ends him.
import TL from "../tl/ep03.json";
import { makeEpisode, K, TLJson, PLAIN, CARCASS, ease } from "../story";
import { newStage, card, deity, glow, sparks, burst, petals, blob, person, DEVA, DEVA2 } from "../kit";
import { NAV, JAGDAMBA, girl, amaruva, endShot, endStage, meldiAbove } from "./common";
import { skeleton, crownOver } from "../chars2";

const [bx, , bz] = PLAIN, [cx, , cz] = CARCASS;
const skel = (st: ReturnType<typeof newStage>, f: number, eyes: number, x = cx, z = cz) => {
  card(st, "skel" + Math.round(eyes * 8), (p) => skeleton(p, eyes), x, z, 1.6, 1000, 0, {}, 0);
  blob(st, x, z, 3.5);
  if (eyes > 0.05) for (const s of [-1, 1]) glow(st, x + s * 0.12 - 0.1, 0.55, z + 0.05, 0.5 * eyes, [2.2, 0.4, 0.2]);
};

export const EP3 = makeEpisode({
  tl: TL as TLJson,
  kicks: [[1146, 0.07]],
  shots: [
    { light: "golden", name: "hook", sunAz: 150, sunEl: 10, sets: ["plain"], dof: { cInf: 10, focus: () => [bx, 1.2, bz + 4] }, cams: [K(0, [bx, 1.0, bz + 13], [bx, 1.4, bz + 2], 40), K(1, [bx, 0.95, bz + 8.6], [bx, 1.1, bz + 3.5], 34)] },
    { light: "day", name: "title", dof: 0, sets: ["carcass"], cams: [K(0, [cx + 12, 14, cz + 15], [cx, 0, cz], 44), K(1, [cx + 8, 10, cz + 12], [cx, 0, cz], 44, -0.02)] },
    { light: "golden", name: "carcass", sunAz: 150, sunEl: 9, sets: ["carcass"], dof: { cInf: 9, focus: () => [cx, 0.6, cz] },
      cams: [K(0, [cx + 2, 0.9, cz + 7], [cx - 0.5, 1.1, cz - 4], 40), K(1, [cx + 1.4, 0.8, cz + 5.6], [cx - 0.5, 1.2, cz - 5], 36)] },
    { light: "golden", name: "halt", sunAz: 160, sunEl: 9, sets: ["carcass"], dof: { cInf: 10, focus: () => [cx, 2, cz - 9] },
      cams: [K(0, [cx + 0.5, 1.8, cz + 1.5], [cx, 2.0, cz - 9], 38), K(1, [cx + 0.4, 1.8, cz - 0.2], [cx, 2.1, cz - 9], 35)] },
    { light: "golden", name: "form", sunAz: 165, sunEl: 12, sets: ["plain"], dof: (f) => ({ cInf: f < 700 ? 8 : 11, focus: () => (f < 700 ? [bx, 3, bz - 4] : [bx, 1.2, bz + 1.5]) }),
      cams: [K(0, [bx, 3.4, bz + 4.5], [bx, 3.6, bz - 4], 38), K(0.35, [bx, 2.8, bz + 6], [bx, 2.4, bz - 3], 40), K(1, [bx + 0.6, 1.3, bz + 6.5], [bx, 1.3, bz + 1], 36, 0.02)] },
    { light: "golden", name: "walk", sunAz: 120, sunEl: 10, sets: ["carcass"], dof: { cInf: 9, focus: () => [cx, 1, cz + 7] },
      cams: [K(0, [cx + 1.8, 1.3, cz + 15], [cx, 0.9, cz + 5], 40), K(1, [cx + 1.6, 1.2, cz + 10.5], [cx, 0.9, cz + 1], 38)] },
    { light: "golden", name: "strike", sunAz: 150, sunEl: 8, sets: ["carcass"], dof: { cInf: 8, focus: () => [cx, 0.7, cz] },
      cams: [K(0, [cx + 3, 1.0, cz + 6], [cx, 0.9, cz], 38), K(1, [cx + 3.5, 1.5, cz + 7.5], [cx, 1.3, cz], 40)] },
    { light: "day", name: "flowers", sunAz: 130, sunEl: 35, sets: ["plain"], dof: { cInf: 9, focus: () => [bx, 1.2, bz + 4] }, cams: [K(0, [bx + 2.5, 1.3, bz + 9.5], [bx, 1.4, bz + 2.5], 40), K(1, [bx - 2.5, 1.35, bz + 9.5], [bx, 1.4, bz + 2.5], 38)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // hook: a little girl with a trishul, Navadurga behind her
        girl(st, f, bx, bz + 4, { trishul: true, expr: "grin" });
        NAV.slice(0, 3).forEach((g, i) => deity(st, "nav" + i, { ...g, vahanPhase: 0 }, f, bx - 3 + i * 3, bz - 2 + Math.abs(i - 1) * 0.6, 1.3));
        sparks(st, f, bx, 1, bz + 4, 10, 1.0, 0.7);
        break;
      }
      case 2: { // the asura shrinks into the skeleton
        const k = ease(f, a + 30, a + 100);
        if (k < 0.98) amaruva(st, f, cx - 3 + 3 * k, cz + 0.5, 1.6 * (1 - k) + 0.05, { mood: "sly", arm: 0.3 });
        skel(st, f, ease(f, a + 90, a + 120));
        if (k > 0.1 && k < 0.98) burst(st, f, a + 100, cx, 0.6, cz + 0.3, 1.5, 10, "#d8c0ff");
        break;
      }
      case 3: { // eyes in the bones; two goddesses stop short
        skel(st, f, 1);
        deity(st, "nav1", { ...NAV[1], vahanPhase: 0 }, f, cx - 1.8, cz - 9, 1.25);
        deity(st, "nav2", { ...NAV[2], vahanPhase: 0 }, f, cx + 1.4, cz - 9.6, 1.25);
        break;
      }
      case 4: { // the goddesses, puzzled
        deity(st, "nav1h", { ...NAV[1], vahanPhase: 0, expr: "nervous" }, f, cx - 1.0, cz - 9, 1.25);
        deity(st, "nav2h", { ...NAV[2], vahanPhase: 0, expr: "dazed" }, f, cx + 1.1, cz - 9.6, 1.25);
        break;
      }
      case 5: { // Mataji shapes a girl from her mel; she is named Meldi
        const at = beat("L05", 0.821);
        deity(st, "jag", { ...JAGDAMBA, vahanPhase: 0, expr: f > at ? "smile" : "smile_closed" }, f, bx, bz - 4, 2.1);
        const k0 = ease(f, a + 30, at);
        glow(st, bx, 1.6 + 1.2 * (1 - k0), bz - 1.5 + 2.5 * k0, (0.6 + 2.2 * k0) * (f < at + 8 ? 1 : 0.6), [1.6, 1.2, 0.6]);
        if (f < at) sparks(st, f, bx, 1.5, bz - 1 + 2 * k0, 10, 0.8, k0);
        burst(st, f, at, bx, 1.2, bz + 1.6, 3, 10);
        if (f >= at) girl(st, f, bx, bz + 1.5, { expr: f > beat("L06", 0.4) ? "grin" : "smile_closed", scale: 0.95 * (0.6 + 0.4 * ease(f, at, at + 8)) });
        if (f > beat("L06", 0.4)) petals(st, f, bx, bz + 1.5, 12, 3.2, 1.8);
        break;
      }
      case 6: { // the girl walks to the skeleton, unafraid
        const k = ease(f, a, b + 20);
        girl(st, f, cx, cz + 9 - 5 * k, { pose: "walk", phase: (f % 26) / 26, expr: "stern" });
        skel(st, f, 1);
        break;
      }
      case 7: { // she enters ... and ends him
        const at = beat("L08", 0.818), inn = beat("L08", 0.45);
        const k = ease(f, a, inn);
        if (f < inn + 4) girl(st, f, cx, cz + 3.5 - 3.3 * k, { pose: f < inn - 10 ? "walk" : "bless", trishul: f >= inn - 10, phase: (f % 26) / 26, expr: "stern", scale: 0.95 * (1 - 0.5 * ease(f, inn - 6, inn + 4)) });
        skel(st, f, f < at ? 1 : 1 - ease(f, at, at + 6));
        if (f > inn) glow(st, cx, 0.6, cz + 0.2, 1.2 + 2.0 * ease(f, inn, at), [1.4, 1.1, 0.6]);
        burst(st, f, at, cx, 1.2, cz + 0.4, 5, 14);
        if (f >= at) {
          glow(st, cx, 1.2, cz + 0.4, 9 * (1 - 0.7 * ease(f, at + 8, at + 40)), [2.0, 1.7, 1.0]);
          sparks(st, f, cx, 1, cz + 0.5, 22, 3, 1 - ease(f, at + 20, b));
          girl(st, f, cx, cz + 1.8, { trishul: true, expr: "grin", scale: 0.95 * ease(f, at + 4, at + 14) + 0.01, key: "girl2" });
        }
        break;
      }
      case 8: { // flowers rain: what nobody could do, Meldi did
        girl(st, f, bx, bz + 4, { trishul: true, expr: "laugh" });
        NAV.forEach((g, i) => deity(st, "nav" + i, { ...g, vahanPhase: 0, expr: "smile" }, f, bx - 6 + i * 3, bz - 2.5 + Math.abs(i - 2) * 0.6, 1.15));
        person(st, "deva1", DEVA, f, bx - 2.6, bz + 2.8, { pose: "hands_up", expr: "laugh", over: crownOver() }, 0, 1.0);
        person(st, "deva2", DEVA2, f, bx + 2.6, bz + 2.6, { pose: "namaste", expr: "smile_closed", over: crownOver() }, 0, 1.0);
        petals(st, f, bx, bz + 3.5, 26, 4, 3.5);
        break;
      }
      case 9: endStage(st, f, (s) => meldiAbove(s, f, ease(f, a + 20, a + 40))); break;
    }
    return st;
  },
});
