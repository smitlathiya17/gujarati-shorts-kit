// Our own Gujarati village cast drawn with the toon Pen (bean heads, stick limbs, ink-dot hands, plum thick-thin ink):
// villagers (women in odhni + ghagra, men in pagdi + kediyu + dhoti, grandma, kids), the goddess on her vahan (goat,
// crocodile, rooster) with up to eight arms and weapons, and the demon silhouette. Design canvas: W x 1000 units,
// soles at y = 975 (villagers W = 600, goddesses and animals W = 1000).
import {
  Pen, INK, P2, blobPts, headBlob, thickAngle, faceFront, mul, shade, mix, SH_SKIN, SH_CLOTH, SH_FELT, curve, rad, rrect, ellPts, rotPts, Expr,
} from "./toon";

const LIGHT = rad(-120);
export const SKINS = ["#dca577", "#cf9566", "#c08552", "#e3b48a", "#b97a4c"];
const GOLD = "#e8b532", GOLD_D = "#b07d1c";

export type Pose = "stand" | "namaste" | "diya" | "tell" | "shock" | "walk" | "hands_up" | "listen" | "bow" | "bless" | "clap" | "dhol" | "thali" | "point";
/** geometry handed to the under/over hooks (design units) */
export type FolkGeo = { hc: number; crown: number; chin: number; W: number; HH: number; u: number; torsoBot: number; hands: [P2, P2] };
export type Folk = {
  kind: "man" | "woman" | "kid" | "girl" | "old";
  skin: string; top: string; bottom: string; head?: string; trim?: string;
  pose?: Pose; sit?: boolean; expr?: Expr; blink?: number; phase?: number; facing?: -1 | 0 | 1; look?: number; seed?: number;
  tilt?: number; headTilt?: number; moustache?: string;
  /** drawn before the body (staffs, halos) / after the head (crowns, jata) */
  under?: (p: Pen, g: FolkGeo) => void; over?: (p: Pen, g: FolkGeo) => void; beard?: string;
};
const A_OF = { man: 118, woman: 114, old: 114, kid: 108, girl: 108 };
const BODY_OF = { man: [1.1, 1.4, 0.82], woman: [1.05, 1.35, 0.74], old: [1.05, 1.25, 0.8], kid: [0.85, 1.0, 0.72], girl: [0.85, 1.0, 0.7] };

/** a diya: clay lamp with a flame (flame drawn here; the glow is an fx card in the world) */
export const diyaIcon = (p: Pen, x: number, y: number, s: number) => {
  p.poly([[x - 26 * s, y - 6 * s], [x + 26 * s, y - 6 * s], [x + 16 * s, y + 12 * s], [x - 16 * s, y + 12 * s]], "#c0643a", 4 * s);
  p.poly([[x - 6 * s, y - 6 * s], [x, y - 34 * s], [x + 6 * s, y - 6 * s]], "#ffcf4a", 2.5 * s);
  p.poly([[x - 2.5 * s, y - 8 * s], [x, y - 20 * s], [x + 2.5 * s, y - 8 * s]], "#fff6c8", 0);
};

export const folk = (p: Pen, o: Folk) => {
  const a = A_OF[o.kind], [tk, lk, tw] = BODY_OF[o.kind], pose = o.pose ?? "stand", seed = o.seed ?? 3, facing = o.facing ?? 0;
  const H = headBlob(seed, a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, thick = thickAngle(LIGHT), ow = 5 * u;
  const female = o.kind === "woman" || o.kind === "girl" || o.kind === "old";
  const two = Math.PI * 2, ph = o.phase ?? 0;
  const bob = pose === "walk" ? 0.015 * (1 + tk + lk) * HH * Math.cos(2 * two * ph) : 0;
  const torsoBot = o.sit ? sole - 0.28 * HH : sole - lk * HH + bob;
  const chin = torsoBot - tk * HH, hc = chin - H.b, hipY = torsoBot - 0.12 * HH;
  const legCol = mix(o.bottom, INK, 0.2), armCol = mul(o.skin, [0.86, 0.8, 0.78]);
  // ---- legs / skirt ----
  p.rot = null;
  if (o.sit) {
    // cross-legged lap: wide bean across the hips
    const lap = blobPts(300, sole - 0.2 * HH, { a: 0.95 * W, b: 0.24 * HH, nTop: 2.4, nBot: 2.2, egg: 0, asym: 0, rot: 0, noise: 0.006, seed: seed + 5 });
    p.gradFill(lap, o.bottom, mul(o.bottom, SH_CLOTH), LIGHT);
    p.inkRing(lap, ow, thick);
    for (const s of [-1, 1]) p.ell(300 + s * 0.62 * W, sole - 0.13 * HH, 9 * u, 6 * u, mul(o.skin, [0.9, 0.85, 0.8]), 2.5 * u);
  } else {
    const L = pose === "walk" ? 40 : 0;
    for (const [side, q] of [[-1, 0], [1, 0.5]] as const) {
      const up = Math.max(0, Math.sin(two * (ph + q))) * L, sw = pose === "walk" ? Math.sin(two * (ph + q)) * 14 * u : 0;
      const hx = 300 + side * 13 * u, fx = 300 + side * 18 * u + sw, fy = sole - 4 * u - up;
      p.stroke([[hx, hipY], [(hx + fx) / 2 + side * 2 * u, (hipY + fy) / 2], [fx, fy]], 6 * u, female ? armCol : legCol);
      p.stroke([[fx - side * 2 * u, fy], [fx + side * 11 * u, fy + u]], 8 * u, INK);
    }
    if (female) {
      // ghagra: flared skirt from the waist to the shins, with a border band
      const top = torsoBot - 0.18 * HH, bot = sole - (o.kind === "girl" ? 0.42 : 0.22) * HH, wt = 0.36 * W, wb = 0.62 * W + (pose === "walk" ? 4 * u * Math.sin(two * ph) : 0);
      const sk: P2[] = [...curve([300 - wt, top], [300 - wt * 1.25, (top + bot) / 2], [300 - wb, bot]), ...curve([300 + wb, bot], [300 + wt * 1.25, (top + bot) / 2], [300 + wt, top])];
      p.gradFill(sk, o.bottom, mul(o.bottom, SH_CLOTH), LIGHT);
      p.clip(sk, () => {
        p.band([[300 - wb - 10, bot - 7 * u], [300 + wb + 10, bot - 7 * u]], o.trim ?? GOLD, 8 * u, 1.5 * u);
        for (let i = -3; i <= 3; i++) p.dot(300 + i * 0.16 * wb, bot - 7 * u, 2.2 * u, "#fff3d0");
      });
      p.poly(sk, null, ow);
    } else {
      // dhoti: white wrap to the shins
      const top = torsoBot - 0.15 * HH, bot = sole - 0.36 * HH, w = 0.33 * W;
      const dh: P2[] = [[300 - w, top], [300 + w, top], [300 + w * 1.05, bot], [300 + 4 * u, bot - 0.05 * HH], [300 - w * 1.05, bot]];
      p.gradFill(dh, o.bottom, mul(o.bottom, SH_CLOTH), LIGHT);
      p.stroke([[300, top + 6 * u], [300 + 2 * u, bot - 0.08 * HH]], 1.8 * u);
      p.poly(dh, null, ow * 0.85);
    }
  }
  // ---- upper body ----
  const A = (o.tilt ?? 0) + (pose === "bow" ? 9 : 0);
  p.rot = A ? [rad(A), 300, hipY] : null;
  const T = { a: (tw / 2) * W / 1.06, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: female ? 0.02 : -0.05, asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const sh = (s: number): P2 => [tcx + s * 0.85 * T.a, chin + 0.12 * HH];
  const chest: P2 = [tcx, chin + 0.42 * HH];
  // arm targets [elbow, hand] per side (-1 left, 1 right) and whether the hand sits in front of the torso
  const arm = (s: number): { e: P2; h: P2; front: boolean } => {
    const S = sh(s), sw = pose === "walk" ? Math.sin(two * ph) * s : 0;
    switch (pose) {
      case "namaste": case "bow": return { e: [S[0] + s * 18 * u, S[1] + 0.5 * HH], h: [chest[0] + s * 4 * u, chest[1] - 0.06 * HH], front: true };
      case "diya": return { e: [S[0] + s * 14 * u, S[1] + 0.5 * HH], h: [chest[0] + s * 16 * u, chest[1] + 0.14 * HH], front: true };
      case "shock": case "hands_up": return { e: [S[0] + s * 30 * u, S[1] - 0.1 * HH], h: [S[0] + s * 38 * u, S[1] - (pose === "shock" ? 0.42 : 0.62) * HH], front: false };
      case "tell": return s > 0 ? { e: [S[0] + 26 * u, S[1] + 0.05 * HH], h: [S[0] + 36 * u, S[1] - 0.38 * HH + 6 * u * Math.sin(ph * two)], front: false }
        : { e: [S[0] - 12 * u, S[1] + 0.45 * HH], h: [tcx - 0.2 * T.a, torsoBot - 0.05 * HH], front: true };
      case "listen": return { e: [S[0] + s * 14 * u, S[1] + 0.45 * HH], h: [tcx + s * 0.25 * T.a, torsoBot + 0.04 * HH], front: true };
      case "bless": return s > 0 ? { e: [S[0] + 30 * u, S[1] + 0.32 * HH], h: [S[0] + 36 * u, S[1] - 0.12 * HH], front: false }
        : { e: [S[0] - 12 * u, S[1] + 0.45 * HH], h: [S[0] - 20 * u, chin + 0.95 * HH], front: false };
      case "point": return s > 0 ? { e: [S[0] + 30 * u, S[1] + 0.05 * HH], h: [S[0] + 58 * u, S[1] - 0.06 * HH], front: false }
        : { e: [S[0] - 8 * u, S[1] + 0.48 * HH], h: [S[0] - 6 * u, chin + 1.02 * HH], front: false };
      case "clap": { const o2 = Math.max(0, Math.sin(two * ph)) * 12 * u; return { e: [S[0] + s * 26 * u, S[1] + 0.28 * HH], h: [tcx + s * (5 * u + o2), chin - 0.02 * HH], front: true }; }
      case "dhol": { const hit = Math.max(0, Math.sin(two * (ph + (s > 0 ? 0.5 : 0)))) * 10 * u; return { e: [S[0] + s * 26 * u, S[1] + 0.4 * HH - hit], h: [tcx + s * (0.98 * T.a + 6 * u), torsoBot - 0.12 * HH - hit], front: true }; }
      case "thali": return { e: [S[0] + s * 14 * u, S[1] + 0.5 * HH], h: [chest[0] + s * 18 * u, chest[1] + 0.14 * HH], front: true };
      default: return { e: [S[0] + s * (8 + 4 * sw) * u, S[1] + 0.48 * HH], h: [S[0] + s * (6 + 10 * sw) * u, chin + 1.02 * HH], front: false };
    }
  };
  const arms = [-1, 1].map((s) => ({ s, ...arm(s) }));
  const geo = (): FolkGeo => ({ hc, crown: hc - H.b, chin, W, HH, u, torsoBot, hands: [arms[0].h, arms[1].h] });
  if (o.under) { const r0 = p.rot; p.rot = null; o.under(p, geo()); p.rot = r0; }
  const drawArm = (q: { s: number; e: P2; h: P2 }) => {
    p.stroke(curve(sh(q.s), q.e, q.h), 5.6 * u, armCol);
    p.dot(q.h[0], q.h[1], 6 * u, INK); p.dot(q.h[0], q.h[1], 4.2 * u, armCol);
  };
  // odhni drape behind the body (women): falls from the head to the hips
  if (female && o.head) {
    const dr = blobPts(300, chin + 0.02 * HH, { a: 0.44 * W, b: 0.46 * HH, nTop: 2.0, nBot: 2.6, egg: 0.2, asym: 0, rot: 0, noise: 0.006, seed: seed + 2 });
    p.gradFill(dr, o.head, mul(o.head, SH_CLOTH), LIGHT);
    p.inkRing(dr, ow * 0.9, thick);
  }
  for (const q of arms) if (!q.front) drawArm(q);
  p.gradFill(tp, o.top, mul(o.top, SH_CLOTH), LIGHT);
  p.clip(tp, () => {
    if (!female) { // kediyu: pleats + tie strings
      for (let i = -2; i <= 2; i++) p.stroke([[tcx + i * 0.3 * T.a, torsoBot - 0.45 * HH], [tcx + i * 0.38 * T.a, torsoBot + 0.1 * HH]], 1.4 * u, mul(o.top, [0.8, 0.8, 0.85]));
      p.stroke([[tcx - 0.3 * T.a, chin + 0.3 * HH], [tcx + 0.1 * T.a, chin + 0.36 * HH]], 1.6 * u, o.trim ?? "#c0353a");
    } else {
      p.band([[tcx - 1.2 * T.a, torsoBot - 0.1 * HH], [tcx + 1.2 * T.a, torsoBot - 0.1 * HH]], o.trim ?? GOLD, 5 * u, 1.2 * u);
      for (let i = 0; i < 5; i++) p.dot(tcx - 0.6 * T.a + i * 0.3 * T.a, chin + 0.38 * HH, 2 * u, "#fff3d0");
    }
  });
  p.inkRing(tp, ow, thick);
  for (const q of arms) if (q.front) drawArm(q);
  if (pose === "dhol") { // barrel drum slung at the waist
    const dy = torsoBot - 0.1 * HH, dw = 1.0 * T.a;
    p.ell(tcx, dy, dw, 0.2 * HH, "#b8642a", ow * 0.8);
    p.clip(ellPts(tcx, dy, dw, 0.2 * HH), () => { for (let i = -3; i <= 3; i++) p.stroke([[tcx + i * dw * 0.28, dy - 0.2 * HH], [tcx + (i + 1) * dw * 0.28, dy + 0.2 * HH]], 1.6 * u, "#f4d35e"); });
    for (const s2 of [-1, 1]) p.ell(tcx + s2 * dw, dy, 0.06 * W, 0.19 * HH, "#efe2c4", 2.5 * u);
    for (const q of arms) { p.dot(q.h[0], q.h[1], 6 * u, INK); p.dot(q.h[0], q.h[1], 4.2 * u, armCol); }
  }
  if (pose === "thali") { // brass plate heaped with prasad
    const [hx, hy] = [(arms[0].h[0] + arms[1].h[0]) / 2, arms[0].h[1] - 4 * u];
    p.ell(hx, hy - 6 * u, 20 * u, 12 * u, "#f2c24a", 2.5 * u);
    p.ell(hx, hy, 36 * u, 7 * u, "#e0b040", 2.5 * u);
    for (const [dx, c] of [[-14, "#f29a1e"], [0, "#fff1c8"], [14, "#f6c22e"]] as const) p.dot(hx + dx * u, hy - 10 * u, 6 * u, c);
  }
  if (pose === "diya") {
    const [hx, hy] = [(arms[0].h[0] + arms[1].h[0]) / 2, arms[0].h[1] - 4 * u];
    p.ell(hx, hy, 30 * u, 6 * u, "#d8a030", 2.5 * u);
    diyaIcon(p, hx, hy - 6 * u, 0.9 * u);
  }
  // ---- head ----
  const Ah = A + (o.headTilt ?? 0) + (pose === "bow" ? 8 : 0);
  p.rot = Ah ? [rad(Ah), 300, chin + 0.1 * HH] : null;
  const hp = blobPts(300, hc, H);
  if (female) { // bun / hair mass behind the head
    p.ell(300 - 0.05 * W, hc - 0.05 * HH, 0.55 * W, 0.55 * HH, o.kind === "old" ? "#d9d4cc" : "#2a1c1e", ow * 0.8);
  }
  p.shadedFill(hp, o.skin, mul(o.skin, SH_SKIN), LIGHT, H.a);
  p.inkRing(hp, ow, thick);
  const crown = hc - H.b;
  if (female) {
    // centre-parted hair cap
    p.clip(hp, () => {
      const hair = o.kind === "old" ? "#e6e1da" : "#2a1c1e";
      p.ell(300, crown + 0.02 * HH, 0.62 * W, 0.3 * HH, hair, 0);
      p.stroke([[300, crown], [300 + 2 * u, crown + 0.22 * HH]], 1.8 * u, o.kind === "old" ? "#b8b0a6" : "#5a3a3a");
    });
    p.poly(hp, null, ow);
    if (o.head) { // odhni over the crown
      const od: P2[] = [...ellPts(300, crown + 0.2 * HH, 0.62 * W, 0.42 * HH, 180, 360), [300 + 0.62 * W, crown + 0.42 * HH], [300 + 0.5 * W, crown + 0.3 * HH],
        ...ellPts(300, crown + 0.3 * HH, 0.5 * W, 0.28 * HH, 0, -180).reverse().slice(1, -1), [300 - 0.5 * W, crown + 0.3 * HH], [300 - 0.62 * W, crown + 0.42 * HH]];
      p.gradFill(od, o.head, mul(o.head, SH_FELT), LIGHT);
      p.clip(od, () => { for (let i = 0; i < 9; i++) p.dot(300 - 0.5 * W + i * 0.125 * W, crown + 0.27 * HH + 0.1 * HH * Math.abs(i - 4) / 4, 2.4 * u, o.trim ?? GOLD); });
      p.poly(od, null, ow * 0.9);
    }
    p.dot(300 + 7 * u * facing, hc - 0.2 * HH, 3.4 * u, "#c0202a"); // bindi
  } else if (o.head) {
    // pagdi: wide coiled turban wrapped above the brow
    const yb = crown + 0.3 * HH, ht = 0.42 * HH, w0 = 0.56 * W;
    const tb = blobPts(300, yb - ht * 0.42, { a: w0, b: ht * 0.62, nTop: 2.2, nBot: 3.0, egg: 0, asym: 0.03, rot: rad(-3), noise: 0.01, seed: seed + 11 });
    p.shadedFill(tb, o.head, mul(o.head!, SH_FELT), LIGHT, w0, 0.35);
    p.clip(tb, () => { for (let i = 0; i < 4; i++) p.arc(300, yb + 0.15 * HH - i * 0.12 * HH, w0 * 1.05, 0.25 * HH, 200, 340, 2 * u, mul(o.head!, [0.75, 0.75, 0.8])); });
    p.poly(tb, null, ow);
  } else {
    p.clip(hp, () => p.ell(300, crown + 0.04 * HH, 0.62 * W, 0.3 * HH, "#2a1c1e", 0));
    p.poly(hp, null, ow);
  }
  if (o.kind === "old") { // round spectacles
    for (const s of [-1, 1]) p.ell(300 + 7 * u * facing + s * 13 * u, hc, 10 * u, 9 * u, null, 2 * u);
  }
  if (o.beard) { // long white beard (sadhu / bapa)
    const bd: P2[] = [[300 - 0.36 * W, hc + 0.1 * HH], [300 + 0.36 * W, hc + 0.1 * HH], [300 + 0.22 * W, hc + 0.55 * HH], [300, hc + 0.78 * HH], [300 - 0.22 * W, hc + 0.55 * HH]];
    p.poly(bd, o.beard, ow * 0.8);
  }
  faceFront(p, 300, hc, W, o.expr ?? "neutral", facing, o.look ?? 0, o.blink ?? 0, false, o.skin, o.moustache, false);
  p.rot = null;
  if (o.over) o.over(p, geo());
};

// ---------------- goddess + vahans (W = 1000) ----------------
export type Weapon = "trishul" | "sword" | "chakra" | "gada" | "lotus" | "bell" | "shield" | "abhaya" | "khadag";
export type Goddess = {
  sari: string; blouse?: string; vahan: "goat" | "croc" | "rooster" | "lion" | "lotus" | "none"; arms: number; weapons: Weapon[]; pop?: number[];
  expr?: Expr; blink?: number; seed?: number; skin?: string; vahanPhase?: number;
};
export const weapon = (p: Pen, w: Weapon, x: number, y: number, ang: number, s: number) => {
  const R = (pts: P2[]) => rotPts(pts, ang, x, y);
  switch (w) {
    case "trishul": {
      p.band(R([[x, y + 110 * s], [x, y - 120 * s]]), "#8a5a34", 7 * s, 2 * s, "round");
      p.poly(R([[x - 30 * s, y - 120 * s], [x + 30 * s, y - 120 * s], [x + 30 * s, y - 165 * s], [x + 20 * s, y - 135 * s], [x + 6 * s, y - 135 * s], [x, y - 185 * s],
        [x - 6 * s, y - 135 * s], [x - 20 * s, y - 135 * s], [x - 30 * s, y - 165 * s]]), "#c9ccd2", 3.5 * s);
      break;
    }
    case "sword": case "khadag":
      p.poly(R([[x - 6 * s, y - 14 * s], [x + 6 * s, y - 14 * s], [x + 10 * s, y - 140 * s], [x, y - 170 * s], [x - 8 * s, y - 140 * s]]), "#dfe3ea", 3.5 * s);
      p.band(R([[x - 22 * s, y - 14 * s], [x + 22 * s, y - 14 * s]]), GOLD, 7 * s, 2 * s, "round");
      p.band(R([[x, y - 12 * s], [x, y + 18 * s]]), "#7a3a2a", 6 * s, 2 * s, "round");
      break;
    case "chakra": {
      const cx = x, cy = y - 40 * s;
      p.ell(cx, cy, 40 * s, 40 * s, GOLD, 4 * s);
      p.ell(cx, cy, 24 * s, 24 * s, "#fff0b0", 3 * s);
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + ang; p.stroke([[cx + 24 * s * Math.cos(a), cy + 24 * s * Math.sin(a)], [cx + 40 * s * Math.cos(a), cy + 40 * s * Math.sin(a)]], 3 * s); }
      p.dot(cx, cy, 6 * s);
      break;
    }
    case "gada":
      p.band(R([[x, y + 40 * s], [x, y - 90 * s]]), GOLD_D, 8 * s, 2 * s, "round");
      { const [hx, hy] = R([[x, y - 120 * s]])[0]; p.ell(hx, hy, 34 * s, 38 * s, GOLD, 4 * s); p.arc(hx, hy, 34 * s, 10 * s, 0, 180, 2.5 * s); p.dot(hx, hy - 42 * s, 7 * s, GOLD_D); }
      break;
    case "lotus":
      for (const k of [-2, -1, 0, 1, 2]) p.ell(x + k * 12 * s, y - 36 * s - (2 - Math.abs(k)) * 6 * s, 11 * s, 26 * s, "#f28cb0", 2.5 * s, 0, 360, k * 22);
      p.band([[x, y - 18 * s], [x, y + 30 * s]], "#4f8a3c", 5 * s, 1.5 * s);
      break;
    case "bell":
      p.poly([[x - 26 * s, y - 10 * s], [x - 18 * s, y - 52 * s], [x, y - 62 * s], [x + 18 * s, y - 52 * s], [x + 26 * s, y - 10 * s]], GOLD, 3.5 * s);
      p.dot(x, y - 4 * s, 7 * s, GOLD_D); p.band([[x, y - 62 * s], [x, y - 84 * s]], GOLD_D, 6 * s, 2 * s, "round");
      break;
    case "shield":
      p.ell(x, y - 20 * s, 46 * s, 46 * s, "#8a3a2a", 4 * s);
      for (const [dx, dy] of [[-16, -32], [16, -32], [0, -4], [0, -20]]) p.dot(x + dx * s, y + dy * s, 6 * s, GOLD);
      break;
    case "abhaya": break; // open palm: drawn by the hand itself
  }
};

export const goatBody = (p: Pen, ph = 0) => {
  const fur = "#2c2630", furL = "#4a4150";
  // legs
  for (const [x, k] of [[330, 0], [400, 0.5], [610, 0.25], [680, 0.75]] as const) {
    const sw = 6 * Math.sin((ph + k) * Math.PI * 2);
    p.band([[x, 770], [x + sw, 900], [x + sw * 0.5, 962]], fur, 26, 5, "round");
    p.poly(rrect(x - 16 + sw * 0.5, 950, x + 18 + sw * 0.5, 975, 6), "#1a161c", 4);
  }
  const body = blobPts(510, 740, { a: 250, b: 112, nTop: 2.2, nBot: 2.4, egg: 0, asym: 0.04, rot: rad(-3), noise: 0.01, seed: 4 });
  p.gradFill(body, furL, fur, LIGHT, 0.3);
  p.inkRing(body, 12, thickAngle(LIGHT));
  p.poly([[268, 700], [222, 668], [248, 728]], fur, 8); // tail
  // neck + head to screen right
  p.poly([[690, 700], [760, 560], [830, 580], [770, 760]], fur, 10);
  const head = blobPts(830, 560, { a: 70, b: 52, nTop: 2.2, nBot: 2.0, egg: -0.1, asym: 0.1, rot: rad(28), noise: 0.01, seed: 9 });
  p.gradFill(head, furL, fur, LIGHT, 0.3); p.inkRing(head, 10, thickAngle(LIGHT));
  p.poly([[870, 600], [905, 650], [880, 655], [858, 612]], "#ece6dc", 6); // beard
  p.poly([[790, 520], [740, 470], [700, 470], [760, 500], [800, 540]], "#d9c7a4", 7); // horns
  p.poly([[815, 512], [790, 455], [760, 445], [795, 492], [828, 530]], "#d9c7a4", 7);
  p.poly([[770, 560], [712, 572], [760, 590]], "#3e3442", 7); // ear
  p.ell(842, 548, 9, 11, "#f4d35e", 3); p.dot(844, 550, 4.5, INK); // eye
  // red saddle cloth under the rider
  const cl: P2[] = [[390, 660], [640, 660], [660, 800], [370, 800]];
  p.gradFill(cl, "#c0283a", "#86182a", LIGHT); p.clip(cl, () => p.band([[360, 788], [670, 788]], GOLD, 14, 3)); p.poly(cl, null, 8);
};
const crocBody = (p: Pen, ph = 0) => {
  const g = "#4f8a4a", gd = "#36663a";
  for (const [x, k] of [[300, 0], [380, 0.5], [640, 0.3], [720, 0.8]] as const) {
    const sw = 8 * Math.sin((ph + k) * Math.PI * 2);
    p.band([[x, 860], [x - 20 + sw, 920], [x - 34 + sw, 962]], g, 30, 5, "round");
    p.ell(x - 38 + sw, 962, 22, 10, gd, 4);
  }
  const body: P2[] = [[40, 870], [180, 830], [360, 780], [600, 772], [800, 790], [905, 820], [985, 842], [985, 872], [880, 885], [760, 900], [520, 915], [300, 905], [160, 890]];
  p.gradFill(body, "#62a05a", gd, LIGHT, 0.3); p.poly(body, null, 10);
  for (let i = 0; i < 12; i++) p.poly([[200 + i * 55, 800 - (i > 3 && i < 9 ? 12 : 0)], [222 + i * 55, 770 - (i > 3 && i < 9 ? 12 : 0)], [244 + i * 55, 798 - (i > 3 && i < 9 ? 12 : 0)]], gd, 5);
  p.ell(805, 784, 16, 13, "#f4d35e", 4); p.dot(808, 786, 6, INK);
  for (let i = 0; i < 7; i++) p.poly([[860 + i * 18, 858], [868 + i * 18, 872], [876 + i * 18, 858]], "#fffbe8", 2.5);
  p.stroke([[830, 862], [985, 860]], 4);
  const cl: P2[] = [[420, 720], [640, 720], [650, 800], [410, 800]];
  p.gradFill(cl, "#2a6fc0", "#1c4c86", LIGHT); p.clip(cl, () => p.band([[400, 790], [660, 790]], GOLD, 14, 3)); p.poly(cl, null, 8);
};
const lionBody = (p: Pen, ph = 0) => {
  const fur = "#e2a640", furD = "#b0762a", mane = "#a8521e";
  for (const [x, k] of [[320, 0], [400, 0.5], [620, 0.25], [700, 0.75]] as const) {
    const sw = 6 * Math.sin((ph + k) * Math.PI * 2);
    p.band([[x, 770], [x + sw, 900], [x + sw * 0.5, 960]], fur, 34, 5, "round");
    p.ell(x + sw * 0.5, 962, 26, 13, furD, 4);
  }
  p.band([[250, 720], [170, 640], [150, 560]], fur, 14, 4, "round"); p.ell(150, 552, 18, 24, mane, 4); // tail
  const body = blobPts(500, 730, { a: 260, b: 118, nTop: 2.2, nBot: 2.4, egg: 0, asym: 0.04, rot: rad(-2), noise: 0.01, seed: 5 });
  p.gradFill(body, fur, furD, LIGHT, 0.3); p.inkRing(body, 12, thickAngle(LIGHT));
  const mn = blobPts(790, 600, { a: 140, b: 150, nTop: 2.0, nBot: 2.0, egg: 0, asym: 0, rot: 0, noise: 0.05, seed: 13 });
  p.gradFill(mn, mane, mul(mane, [0.7, 0.7, 0.75]), LIGHT, 0.3); p.inkRing(mn, 12, thickAngle(LIGHT));
  const head = blobPts(805, 610, { a: 84, b: 80, nTop: 2.2, nBot: 2.0, egg: -0.1, asym: 0, rot: 0, noise: 0.01, seed: 7 });
  p.gradFill(head, fur, furD, LIGHT, 0.3); p.inkRing(head, 10, thickAngle(LIGHT));
  for (const s2 of [-1, 1]) { p.ell(805 + s2 * 34, 590, 12, 9, "#fff3c0", 3); p.dot(805 + s2 * 34, 591, 5, INK); }
  p.ell(805, 632, 20, 13, "#5a2a2a", 3); p.arc(805, 652, 26, 12, 20, 160, 4);
  const cl: P2[] = [[390, 660], [640, 660], [660, 800], [370, 800]];
  p.gradFill(cl, "#c0283a", "#86182a", LIGHT); p.clip(cl, () => p.band([[360, 788], [670, 788]], GOLD, 14, 3)); p.poly(cl, null, 8);
};
const lotusSeat = (p: Pen) => {
  for (const [k, c] of [[-3, "#e8789e"], [3, "#e8789e"], [-2, "#f28cb0"], [2, "#f28cb0"], [-1, "#f7a8c4"], [1, "#f7a8c4"], [0, "#fbc4d8"]] as const)
    p.ell(510 + k * 58, 830 - (3 - Math.abs(k)) * 14, 52, 120, c, 6, 0, 360, k * 14);
  p.ell(510, 900, 300, 44, "#4f8a3c", 6);
};
const roosterBody = (p: Pen, ph = 0) => {
  // tail fan behind (screen left), body, legs, neck + head right
  const tail = ["#2f6a43", "#1f4a8a", "#c0353a", "#e29a2e"];
  tail.forEach((c, i) => p.poly([[330, 700], [130 + i * 30, 380 + i * 40], [180 + i * 34, 360 + i * 44], [360, 660]], c, 8));
  for (const [x, k] of [[440, 0], [560, 0.5]] as const) {
    const sw = 5 * Math.sin((ph + k) * Math.PI * 2);
    p.band([[x, 820], [x + sw, 930]], "#e2a22e", 18, 4, "round");
    p.stroke([[x - 30 + sw, 966], [x + sw, 930], [x + 34 + sw, 966]], 12, "#e2a22e");
  }
  const body = blobPts(510, 730, { a: 220, b: 128, nTop: 2.0, nBot: 2.3, egg: 0.1, asym: 0.05, rot: rad(-6), noise: 0.01, seed: 6 });
  p.gradFill(body, "#f7efe2", "#cdbfae", LIGHT, 0.3); p.inkRing(body, 12, thickAngle(LIGHT));
  p.poly([[640, 680], [700, 520], [780, 500], [760, 720]], "#f7efe2", 10);
  const head = blobPts(760, 470, { a: 62, b: 58, nTop: 2.2, nBot: 2.2, egg: 0, asym: 0.05, rot: 0, noise: 0.01, seed: 8 });
  p.gradFill(head, "#f7efe2", "#d8cbbb", LIGHT, 0.3); p.inkRing(head, 10, thickAngle(LIGHT));
  for (const [x, y, r] of [[730, 412, 22], [758, 400, 26], [788, 410, 22]]) p.ell(x, y, r, r, "#d9283a", 6);
  p.poly([[818, 470], [866, 486], [818, 500]], "#f0b030", 6);
  p.ell(808, 518, 14, 22, "#d9283a", 5); // wattle
  p.ell(782, 462, 9, 11, "#f4d35e", 3); p.dot(784, 464, 4.5, INK);
  const cl: P2[] = [[400, 640], [620, 640], [630, 760], [390, 760]];
  p.gradFill(cl, "#d2602a", "#9a3e18", LIGHT); p.clip(cl, () => p.band([[380, 750], [640, 750]], GOLD, 14, 3)); p.poly(cl, null, 8);
};

/** goddess seated on her vahan, facing the viewer; `pop` per weapon 0..1 (scale-in), arms 0..8 */
export const goddess = (p: Pen, o: Goddess) => {
  const skin = o.skin ?? "#e9b98e", seed = o.seed ?? 2, thick = thickAngle(LIGHT);
  if (o.vahan === "goat") goatBody(p, o.vahanPhase); else if (o.vahan === "croc") crocBody(p, o.vahanPhase); else if (o.vahan === "rooster") roosterBody(p, o.vahanPhase);
  else if (o.vahan === "lion") lionBody(p, o.vahanPhase); else if (o.vahan === "lotus") lotusSeat(p);
  const seatY = o.vahan === "croc" ? 740 : o.vahan === "rooster" ? 660 : o.vahan === "lotus" ? 760 : 680, cx = 510;
  const H = headBlob(seed, 92, 0), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const hipY = seatY - 10, chin = hipY - 1.05 * HH, hc = chin - H.b;
  // halo behind
  p.ell(cx, hc - 10, 150, 150, "#ffd25e", 0);
  p.ell(cx, hc - 10, 150, 150, null, 6);
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; p.stroke([[cx + 160 * Math.cos(a), hc - 10 + 160 * Math.sin(a)], [cx + 190 * Math.cos(a), hc - 10 + 190 * Math.sin(a)]], 7, "#f0b830"); }
  p.ell(cx, hc - 10, 118, 118, "#ffe9a0", 0);
  // hair falling behind the shoulders
  p.poly([[cx - 1.05 * H.a, hc - 0.2 * HH], [cx + 1.05 * H.a, hc - 0.2 * HH], [cx + 1.3 * H.a, chin + 0.7 * HH], [cx - 1.3 * H.a, chin + 0.7 * HH]], "#1e1418", 8);
  // arms: shoulders, fanned hands; order: back pairs first
  const S: [P2, P2] = [[cx - 0.75 * H.a, chin + 0.16 * HH], [cx + 0.75 * H.a, chin + 0.16 * HH]];
  // eight hands fanned around the chest: pair 0 lowest (front) .. pair 3 highest; i even = screen left
  const OFF: P2[] = [[175, 70], [240, -40], [228, -160], [150, -262]];
  const fan = Array.from({ length: 8 }, (_, i) => ({ s: i % 2 ? 1 : -1, k: Math.floor(i / 2), w: (o.weapons[i] ?? "abhaya") as Weapon }));
  const n = Math.max(0, Math.min(8, o.arms));
  const order = [6, 7, 4, 5, 2, 3, 0, 1].filter((i) => i < n);
  const handOf = (q: (typeof fan)[number]): P2 => [cx + q.s * OFF[q.k][0], chin + 0.3 * HH + OFF[q.k][1]];
  const armCol = mul(skin, [0.9, 0.84, 0.82]);
  for (const i of order) {
    const q = fan[i], sh0 = S[q.s > 0 ? 1 : 0], hd = handOf(q), pop = o.pop?.[i] ?? 1;
    const el: P2 = [(sh0[0] + hd[0]) / 2 + q.s * 26, (sh0[1] + hd[1]) / 2 + 30];
    p.stroke(curve(sh0, el, hd), 15, INK); p.stroke(curve(sh0, el, hd), 9, armCol);
    for (const k of [0.62, 0.7]) { const bx = sh0[0] + (hd[0] - sh0[0]) * k * 1.0, by = curve(sh0, el, hd)[Math.round(k * 10)][1]; p.dot(bx, by, 5, GOLD); }
    if (pop > 0.02) { const ang = q.s * rad(10 + 10 * q.k); weapon(p, q.w, hd[0], hd[1], ang, 0.85 * Math.min(1.15, pop * (1.15 - 0.15 * pop))); }
    p.dot(hd[0], hd[1], 12, INK); p.dot(hd[0], hd[1], 8.5, armCol);
  }
  // skirt (ghagra) draped over the vahan + torso
  const sk: P2[] = [[cx - 90, hipY - 40], [cx + 90, hipY - 40], [cx + 175, hipY + 120], [cx + 120, hipY + 150], [cx - 120, hipY + 150], [cx - 175, hipY + 120]];
  p.gradFill(sk, o.sari, mul(o.sari, SH_CLOTH), LIGHT); p.clip(sk, () => { p.band([[cx - 200, hipY + 130], [cx + 200, hipY + 130]], GOLD, 22, 3); for (let i = -4; i <= 4; i++) p.dot(cx + i * 36, hipY + 60, 6, GOLD); }); p.poly(sk, null, 10);
  const T = { a: 0.42 * W, b: 0.5 * (hipY - (chin - 0.2 * HH)), nTop: 2.2, nBot: 2.6, egg: 0.02, asym: 0, rot: 0, noise: 0.006, seed: seed + 7 };
  const tp = blobPts(cx, hipY - T.b, T);
  p.gradFill(tp, o.blouse ?? o.sari, mul(o.blouse ?? o.sari, SH_CLOTH), LIGHT);
  p.clip(tp, () => { // sari pallu across the chest + necklace
    p.band([[cx - 1.2 * T.a, chin + 0.1 * HH], [cx + 1.3 * T.a, hipY - 0.1 * HH]], o.sari, 0.38 * HH, 2);
    p.band([[cx - 1.2 * T.a, chin + 0.1 * HH - 0.2 * HH], [cx + 1.3 * T.a, hipY - 0.3 * HH]], GOLD, 5, 1.5);
  });
  p.inkRing(tp, 10, thick);
  p.arc(cx, chin + 0.06 * HH, 0.32 * W, 0.2 * HH, 20, 160, 7, GOLD); p.dot(cx, chin + 0.26 * HH, 9, "#c0202a");
  // head, crown, face
  const hp = blobPts(cx, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), LIGHT, H.a); p.inkRing(hp, 10, thick);
  const crown = hc - H.b;
  p.clip(hp, () => p.ell(cx, crown + 0.06 * HH, 0.62 * W, 0.3 * HH, "#1e1418", 0)); p.poly(hp, null, 10);
  const mk: P2[] = [[cx - 0.5 * W, crown + 0.2 * HH], [cx - 0.42 * W, crown - 0.32 * HH], [cx - 0.2 * W, crown - 0.22 * HH], [cx, crown - 0.62 * HH], [cx + 0.2 * W, crown - 0.22 * HH],
    [cx + 0.42 * W, crown - 0.32 * HH], [cx + 0.5 * W, crown + 0.2 * HH]];
  p.gradFill(mk, GOLD, GOLD_D, LIGHT); p.poly(mk, null, 8);
  p.dot(cx, crown - 0.1 * HH, 12, "#c0202a"); for (const s of [-1, 1]) p.dot(cx + s * 0.3 * W, crown - 0.02 * HH, 8, "#2f8a5a");
  for (const s of [-1, 1]) { p.dot(cx + s * 1.0 * H.a, hc + 0.22 * HH, 9, GOLD); } // earrings
  faceFront(p, cx, hc + 4 * u, W, o.expr ?? "smile_closed", 0, 0, o.blink ?? 0, false, skin);
  p.ell(cx, hc - 0.24 * HH, 4.5 * u, 6 * u, "#c0202a", 0); // tilak
};

/** demon silhouette (W = 1000): horned head and hunched shoulders, glowing eyes, unlit fx card */
export const demon = (p: Pen, eyes = 1) => {
  const c = "#14101e", e = "#ff3a2a";
  const body: P2[] = [[20, 1000], [80, 640], [230, 520], [330, 470], [360, 330], [300, 170], [250, 60], [340, 150], [420, 120], [500, 110], [580, 120], [660, 150],
    [750, 60], [700, 170], [640, 330], [670, 470], [770, 520], [920, 640], [980, 1000]];
  p.poly(body, c, 0);
  p.g.save(); p.g.globalAlpha = 0.5; p.poly(body, null, 18); p.g.restore();
  // eyes and a jagged mouth
  for (const s of [-1, 1]) {
    p.poly([[500 + s * 40, 280], [500 + s * 115, 250], [500 + s * 100, 300]], mix(c, e, eyes), 0);
    p.poly([[500 + s * 60, 282], [500 + s * 100, 266], [500 + s * 92, 290]], mix(c, "#ffd08a", eyes), 0);
  }
  p.poly([[420, 380], [445, 400], [470, 382], [500, 404], [530, 382], [555, 400], [580, 380], [560, 420], [440, 420]], mix(c, "#8a1a1a", eyes * 0.8), 0);
};

// ---------------- fx ----------------
/** soft glow disc (white core -> transparent), tinted by the material colour (HDR > 1 for bloom) */
export const fxGlow = (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.55)"); gr.addColorStop(0.6, "rgba(255,255,255,.14)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
};
/** flame (cut-out) on 128 x 192 */
export const fxFlame = (p: Pen, k = 0) => {
  const w = 1 + 0.12 * Math.sin(k * 7.1), lean = 6 * Math.sin(k * 4.3);
  p.poly([[44, 170], [64 + lean, 40 / w], [84, 170], [64, 186]], "#ffb43a", 6);
  p.poly([[54, 168], [64 + lean * 0.7, 90], [74, 168], [64, 178]], "#fff3b0", 0);
};
/** burst star (cut-out) on 256 x 256 */
export const fxBurst = (p: Pen, col = "#ffe28a") => {
  const pts: P2[] = [];
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 54 : 118; pts.push([128 + r * Math.cos(a), 128 + r * Math.sin(a)]); }
  p.poly(pts, col, 7);
  p.ell(128, 128, 40, 40, "#ffffff", 0);
};
/** marigold petal (cut-out) on 64 x 64 */
export const fxPetal = (p: Pen, c = "#f29a1e") => p.ell(32, 32, 18, 11, c, 4, 0, 360, 30);
/** firefly / sparkle dot on 64 x 64 */
export const fxSpark = (p: Pen) => { p.poly([[32, 4], [38, 26], [60, 32], [38, 38], [32, 60], [26, 38], [4, 32], [26, 26]], "#fff2b0", 3); };
/** temple flag (cut-out) on 256 x 160, waving */
export const fxFlag = (p: Pen, k: number) => {
  const pts: P2[] = [];
  for (let i = 0; i <= 12; i++) pts.push([10 + i * 19, 20 + i * 4.6 + 8 * Math.sin(k * 5 - i * 0.6) * (i / 12)]);
  for (let i = 12; i >= 0; i--) pts.push([10 + i * 19, 140 - i * 4.6 + 8 * Math.sin(k * 5 - i * 0.6) * (i / 12)]);
  p.poly(pts, "#d9283a", 6);
};
/** ground contact blob (multiply) on 128 x 128 */
export const fxBlob = (p: Pen, col = "#8c7f8a") => {
  const g = p.g, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.5, 0.06], [0.7, 0.35], [0.88, 0.8], [1, 1]] as const) gr.addColorStop(r, mix(col, "#ffffff", k));
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 128); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};
export { shade };
