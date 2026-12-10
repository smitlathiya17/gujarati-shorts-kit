// Part 2: "અમરુવાનો આતંક" — Amaruva's penance, the boon, the attack on heaven, the devas pray, Navadurga fight, he flees.
import TL from "../tl/ep02.json";
import { makeEpisode, K, TLJson, SHRINE, PEAK, HEAVEN, PLAIN, CARCASS, ease } from "../story";
import { newStage, person, card, deity, glow, flame, sparks, burst, petals, DEVA, DEVA2, WOM2, FARMER, BOY, GRANNY, GIRL, SADHU, blob } from "../kit";
import { NAV, JAGDAMBA, girl, shiva, amaruva, endShot, endStage } from "./common";
import { crownOver, sadhuOver, skeleton } from "../chars2";

const [px, , pz] = PEAK, [hx, hy, hz] = HEAVEN, [bx, , bz] = PLAIN, [cx, , cz] = CARCASS;
const devaCrown = { over: crownOver() };

export const EP2 = makeEpisode({
  tl: TL as TLJson,
  kicks: [[883, 0.06], [1300, 0.05], [1345, 0.06], [1392, 0.05], [1640, 0.03]],
  shots: [
    { light: "night", name: "rise", sunAz: 160, sunEl: 25, dof: { cInf: 6, focus: () => [0, 1.3, 8] }, cams: [K(0, [1, 1.0, 12], [0, 4, -10], 44, 0.04), K(1, [0.5, 1.3, 9.5], [0, 8, -20], 38, 0.05)] },
    { light: "day", name: "title", dof: 0, sets: ["plain"], cams: [K(0, [bx + 30, 30, bz + 40], [bx, 0, bz], 44), K(1, [bx - 10, 22, bz + 42], [bx, 2, bz - 2], 44, -0.02)] },
    { light: "golden", name: "tapas", sunAz: 150, sunEl: 10, sets: ["peak"], dof: { cInf: 10, focus: () => [px - 0.6, 0.8, pz + 2.8] },
      cams: [K(0, [px + 5, 1.6, pz + 10], [px, 1.2, pz + 2], 40, 0.02), K(1, [px + 2.4, 1.1, pz + 6.5], [px - 0.4, 0.9, pz + 2.5], 34, 0.03)] },
    { light: "golden", name: "boon", sunAz: 160, sunEl: 9, sets: ["peak"], dof: 6,
      cams: [K(0, [px + 6, 2.4, pz + 11], [px, 1.8, pz - 1], 42), K(0.35, [px + 5, 2.4, pz + 9.5], [px, 2.3, pz - 1.5], 40), K(1, [px + 3.2, 2.3, pz + 7], [px - 0.3, 2.5, pz - 1.6], 36, 0.02)] },
    { light: "day", name: "heaven", sunAz: 120, sunEl: 40, sets: ["heaven"], dof: 7, cams: [K(0, [hx + 0.5, hy + 1.7, hz + 15], [hx, hy + 2.4, hz + 2], 42), K(1, [hx + 1.2, hy + 1.6, hz + 13.2], [hx + 0.8, hy + 2.6, hz + 3], 40, -0.02)] },
    { light: "night", name: "fear", sunAz: 160, sunEl: 25, dof: { cInf: 8, focus: () => [0, 1.2, -1] }, cams: [K(0, [-4, 1.3, 6], [1, 2.5, -8], 40, -0.03), K(1, [-3.3, 1.2, 4.5], [0.6, 2.8, -8], 36, -0.04)] },
    { light: "golden", name: "pray", sunAz: 170, sunEl: 12, sets: ["heaven"], dof: { cInf: 9, focus: () => [hx, hy + 2.2, hz - 3] }, cams: [K(0, [hx + 4, hy + 1.7, hz + 13], [hx - 0.5, hy + 2.6, hz - 1], 40), K(1, [hx + 3.2, hy + 1.6, hz + 11.5], [hx - 0.3, hy + 2.9, hz - 1.5], 36, 0.02)] },
    { light: "golden", name: "battle", sunAz: 150, sunEl: 10, sets: ["plain"], dof: 5, cams: [K(0, [bx + 12, 1.6, bz + 10], [bx, 3, bz - 6], 44, 0.04), K(1, [bx + 10, 2.0, bz + 12], [bx, 3.5, bz - 7], 40, 0.03)] },
    { light: "golden", name: "flee", sunAz: 150, sunEl: 8, sets: ["plain", "carcass"], dof: (f) => ({ cInf: f < 1560 ? 5 : 11, focus: () => (f < 1560 ? [bx, 2, bz - 6] : [cx, 0.6, cz]) }),
      cams: [K(0, [bx + 10, 2.0, bz + 12], [bx, 3.5, bz - 7], 40), K(0.48, [bx + 6, 2.5, bz + 14], [bx + 12, 3, bz - 22], 44), K(0.49, [cx + 4.5, 1.1, cz + 7], [cx, 0.8, cz], 38), K(1, [cx + 3.2, 1.0, cz + 5], [cx, 0.75, cz], 34)] },
    endShot(),
  ],
  stage: (id, { f, a, b, beat }) => {
    const st = newStage();
    switch (id) {
      case 1: { // night: Amaruva rises behind the village, villagers freeze
        const rise = ease(f, 10, 110);
        amaruva(st, f, 0, -34, 8, { mood: f < 70 ? "sly" : "roar", arm: ease(f, 90, 130), glow: 1 }, -14 + 14 * rise);
        for (const s of [-1, 1]) glow(st, s * 0.95, -14 + 14 * rise + 12.7, -33.6, 3 * ease(f, 40, 70), [2.4, 0.4, 0.2]);
        const sc = f > 60;
        person(st, "w2", WOM2, f, -0.8, 7.6, { pose: sc ? "shock" : "stand", expr: sc ? "shock" : "nervous" });
        person(st, "farmer", FARMER, f, 0.85, 7.9, { pose: sc ? "shock" : "stand", expr: sc ? "shock" : "nervous" });
        person(st, "boy", BOY, f, 0.05, 8.6, { pose: sc ? "shock" : "stand", expr: sc ? "shock" : "nervous" }, 0, 0.95);
        flame(st, f, SHRINE[0], 0.55, SHRINE[2] + 0.95, 0.1 * (1 - 0.6 * ease(f, 60, 80)));
        break;
      }
      case 2: { // day: the asura stomps across the plain
        const bob = Math.abs(Math.sin(f * 0.12)) * 0.3;
        amaruva(st, f, bx - 6 + (f - a) * 0.03, bz, 3.5, { mood: "roar", arm: 0.4 + 0.3 * Math.sin(f * 0.06) }, bob);
        break;
      }
      case 3: { // the peak: Amaruva turns into a sadhu and starts his penance before the linga
        const turn = beat("L03", 0.33);
        if (f < turn) amaruva(st, f, px - 0.6, pz + 2.8, 1.1, { mood: "sly", arm: 0 });
        else person(st, "sadhu", SADHU, f, px - 0.6, pz + 2.8, { pose: "namaste", sit: true, expr: "smile_closed", blink: 1, over: sadhuOver });
        burst(st, f, turn, px - 0.6, 1.2, pz + 3.0, 2.2, 10, "#e0d0ff");
        if (f >= turn) sparks(st, f, px - 0.6, 0.6, pz + 2.8, 6, 0.8, 0.5);
        flame(st, f, px + 1.0, 0.36, pz + 1.0, 0.09); flame(st, f + 9, px - 1.0, 0.36, pz + 1.0, 0.09);
        break;
      }
      case 4: { // years pass; Shiva appears and grants the boons
        const at = beat("L04", 0.382), give = beat("L04", 0.75);
        person(st, "sadhu2", SADHU, f, px - 0.6, pz + 2.8, { pose: "namaste", sit: true, expr: f > at + 4 ? "grin" : "smile_closed", blink: f > at + 4 ? undefined : 1, over: sadhuOver, look: f > at ? 0.3 : 0 });
        if (f >= at - 1) {
          const k = ease(f, at - 1, at + 10);
          shiva(st, f, px, pz - 2.2, 0.35, 1.3 * (0.6 + 0.4 * k));
          glow(st, px, 2.4, pz - 3.0, 5 * k, [0.55, 0.55, 0.7]);
          sparks(st, f, px, 1.4, pz - 1.0, 16, 2.0, k);
        }
        burst(st, f, at, px, 2.2, pz - 2.0, 3.0, 9, "#e6f0ff");
        if (f > give) { const k = ease(f, give, give + 12); sparks(st, f, px - 0.4, 1.3, pz + 1.6, 10, 1.0, k); glow(st, px - 0.6, 0.9, pz + 2.9, 1.6 * k, [1.1, 0.9, 0.4]); }
        flame(st, f, px + 1.0, 0.36, pz + 1.0, 0.09); flame(st, f + 9, px - 1.0, 0.36, pz + 1.0, 0.09);
        break;
      }
      case 5: { // heaven: the devas at ease, the asura's pride wakes, he attacks
        const ego = beat("L05", 0.42), hit = beat("L05", 0.812);
        const hurt = f > hit;
        person(st, "deva1", DEVA, f, hx - 2.2, hz + 6, { pose: hurt ? "shock" : "namaste", expr: hurt ? "shock" : "smile_closed", ...devaCrown }, hy, 1.05);
        person(st, "deva2", DEVA2, f, hx + 0.6, hz + 7, { pose: hurt ? "shock" : "stand", expr: hurt ? "shock" : "smile", ...devaCrown }, hy, 1.05);
        person(st, "deva3", DEVA, f, hx + 3.2, hz + 5.5, { pose: hurt ? "shock" : "stand", expr: hurt ? "shock" : "grin", ...devaCrown, seed: 22 }, hy, 1.0);
        if (f >= ego) {
          const jump = ease(f, hit - 14, hit);
          amaruva(st, f, hx + 5.5 - 3 * jump, hz + 1 + 2 * jump, 3.0 * ease(f, ego, ego + 10), { mood: f > hit - 16 ? "roar" : "grin", arm: jump, glow: 0.8 }, hy + 1.6 * Math.sin(jump * Math.PI));
        }
        burst(st, f, hit, hx + 1.5, hy + 2.2, hz + 5.5, 3.5, 10, "#ffb08a");
        if (hurt) sparks(st, f, hx - 2, hy + 1.5, hz + 7, 12, 3, 1 - ease(f, hit + 20, hit + 60));
        break;
      }
      case 6: { // night: fear on earth
        amaruva(st, f, 8, -42, 9, { mood: "grin", arm: 0.2, glow: 1 }, -2);
        glow(st, 8 - 1.07, 12.3, -41.5, 2.4, [2.0, 0.3, 0.2]); glow(st, 8 + 1.07, 12.3, -41.5, 2.4, [2.0, 0.3, 0.2]);
        person(st, "granny", GRANNY, f, -1, -0.5, { pose: "shock", expr: "shock" });
        person(st, "farmer", FARMER, f, 1.1, -1.4, { pose: "shock", expr: "nervous" });
        person(st, "girl", GIRL, f, -0.2, 0.2, { pose: "listen", expr: "nervous" }, 0, 0.9);
        person(st, "w2", WOM2, f, 0.4, -2.6, { pose: "stand", expr: "nervous" });
        flame(st, f, SHRINE[0], 0.55, SHRINE[2] + 0.95, 0.05);
        break;
      }
      case 7: { // the devas pray; Jagdamba appears at the palace steps
        const come = beat("L07", 0.28);
        for (const [n, o, x, z, sd] of [["d1", DEVA, -0.6, 6.6, 22], ["d2", DEVA2, 1.4, 7.6, 23], ["d3", DEVA, 3.2, 6.8, 24]] as const)
          person(st, n, o, f, hx + x, hz + z, { pose: "namaste", expr: f > come + 10 ? "relief" : "nervous", seed: sd, ...devaCrown }, hy, 1.0);
        if (f >= come - 1) {
          const k = ease(f, come - 1, come + 12);
          deity(st, "jag", { ...JAGDAMBA, vahanPhase: 0 }, f, hx, hz - 1.5, 2.1, 0.5 + 0.5 * k, hy);
          glow(st, hx, hy + 3, hz - 1.6, 9 * k, [1.2, 0.9, 0.5]);
          sparks(st, f, hx, hy + 1.5, hz - 1, 20, 3, k);
        }
        burst(st, f, come, hx, hy + 2.8, hz - 1, 5, 10);
        break;
      }
      case 8: { // Navadurga against the asura on the plain
        const hits = [1300, 1345, 1392];
        amaruva(st, f, bx, bz - 9, 4.8, { mood: "roar", arm: 0.5 + 0.5 * Math.sin(f * 0.15), glow: 0.8 });
        NAV.forEach((g, i) => {
          const x = bx - 6 + i * 3, z = bz - 1.5 + Math.abs(i - 2) * 0.8;
          deity(st, "nav" + i, { ...g, vahanPhase: 0 }, f, x, z, i === 0 ? 1.35 : 1.15);
        });
        for (const [j, h] of hits.entries()) { burst(st, f, h, bx - 2 + j * 2, 3 + j * 0.6, bz - 7.5, 3.5, 10); burst(st, f, h + 4, bx + 1 - j, 5, bz - 8, 2.4, 8, "#ffb08a"); }
        sparks(st, f, bx, 3, bz - 5, 18, 5, 0.8);
        break;
      }
      case 9: { // he flees ... and hides in the one place no goddess will step: a dead cow's skeleton
        const cut = Math.round(a + (b - a) * 0.485);
        if (f < cut) {
          const run = ease(f, a + 20, cut);
          amaruva(st, f, bx + 18 * run, bz - 9 - 18 * run, 4.8 * (1 - 0.5 * run), { mood: "scared", arm: 0.9 });
          NAV.forEach((g, i) => deity(st, "nav" + i, { ...g, vahanPhase: 0 }, f, bx - 6 + i * 3, bz - 1.5 + Math.abs(i - 2) * 0.8, i === 0 ? 1.35 : 1.15));
        } else {
          card(st, "skel" + Math.round(ease(f, cut + 30, cut + 60) * 8), (p) => skeleton(p, ease(f, cut + 30, cut + 60)), cx, cz, 1.6, 1000, 0, {}, 0);
          blob(st, cx, cz, 3.5);
          if (f > cut + 30) for (const s of [-1, 1]) glow(st, cx + s * 0.12 - 0.1, 0.55, cz + 0.05, 0.5 * ease(f, cut + 30, cut + 60), [2.2, 0.4, 0.2]);
        }
        break;
      }
      case 10: endStage(st, f, (s) => { if (f > b - 120) girl(s, f, 0, -2.2, { expr: "smile_closed" }); }); break;
    }
    void deity; void petals; void card;
    return st;
  },
});
