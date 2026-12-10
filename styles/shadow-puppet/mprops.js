// Meldi Maa series: carved hide pieces (goat vahan, crocodile, rooster, shrine, weapons, odhni, demon shadow, huts).
import { piece, fill, cut, cutLine, ink, within, smooth, poly, lattice, coin, cloud, beadLine, beads, plum, meander, flameTongue, waves, scalesOpen, DYE } from './carve.js';
import { COL } from './puppets.js';
const M = { goat: '#4a2c1c', goat2: '#6b4026', horn: '#b9894a', croc: '#2f6a3a', croc2: '#4f8a4a', rooster: '#c42a1a', comb: '#b8211a', steel: '#5a6a7a', chundadi: '#a81c1c', wall: '#d9a35a', dark: '#24140c' };

export function buildM() {
  const P = {};
  // ——— Goat (faces right). origin = middle of the back (where the rider sits), legs end at y≈+250
  P.goat = piece([-260, -230, 300, 270], g => {
    const body = q => smooth(q, [[-200, -10], [-150, -40], [-40, -46], [80, -42], [150, -60], [190, -30], [200, 40], [150, 100], [40, 120], [-90, 116], [-190, 90], [-226, 30]]);
    // legs (behind body)
    for (const [x, s] of [[-170, -1], [-120, 1], [110, -1], [160, 1]]) {
      const lg = q => smooth(q, [[x - 20, 70], [x + 18, 70], [x + 14 + s * 6, 160], [x + 10, 236], [x + 22, 250], [x - 14, 250], [x - 8, 160]]);
      fill(g, M.goat2, lg); ink(g, 2, lg);
      fill(g, DYE.ink, q => poly(q, [[x - 14, 238], [x + 22, 238], [x + 22, 252], [x - 14, 252]]));
    }
    fill(g, M.goat, body);
    within(g, body, () => {
      for (let k = 0; k < 9; k++) cutLine(g, 2, q => { const x = -180 + k * 40; q.moveTo(x, 0); q.quadraticCurveTo(x + 12, 50, x + 4, 100); });
      // saddle cloth (red with gold border)
      const sd = q => smooth(q, [[-90, -46], [70, -46], [80, 60], [-100, 60]]);
      fill(g, COL.red, sd); within(g, sd, () => { for (let x = -80; x < 70; x += 22) plum(g, x, 10, 6); meander(g, -96, 52, 76, 5, 2); });
      ink(g, 2, sd);
      g.fillStyle = COL.yellow; g.fillRect(-100, 50, 182, 12);
      beadLine(g, -96, 56, 78, 56, 2.4, 9);
    });
    ink(g, 2.6, body);
    // tail
    const tl = q => smooth(q, [[-210, 0], [-246, -40], [-236, -60], [-216, -26]]); fill(g, M.goat, tl); ink(g, 1.8, tl);
    // neck + head
    const hd = q => smooth(q, [[140, -30], [180, -110], [220, -150], [262, -130], [290, -90], [282, -70], [250, -76], [220, -40], [196, 30]]);
    fill(g, M.goat, hd);
    within(g, hd, () => { cutLine(g, 2, q => { q.moveTo(180, -40); q.quadraticCurveTo(200, -80, 230, -110); }); });
    ink(g, 2.4, hd);
    // eye, nostril
    fill(g, COL.yellow, q => q.ellipse(240, -126, 9, 6, -.3, 0, 7)); cut(g, q => q.arc(242, -126, 3, 0, 7)); ink(g, 1.4, q => q.ellipse(240, -126, 9, 6, -.3, 0, 7));
    cut(g, q => q.ellipse(280, -86, 3, 5, .4, 0, 7));
    // beard
    const bd = q => smooth(q, [[262, -76], [270, -40], [258, -20], [250, -50]]); fill(g, M.goat2, bd); ink(g, 1.4, bd);
    // ear
    const er = q => smooth(q, [[214, -138], [176, -128], [160, -112], [200, -120]]); fill(g, M.goat2, er); ink(g, 1.6, er);
    // horn: curving back
    const hn = q => { q.moveTo(222, -150); q.quadraticCurveTo(200, -210, 150, -214); q.quadraticCurveTo(120, -214, 112, -190); q.quadraticCurveTo(140, -200, 170, -190); q.quadraticCurveTo(196, -180, 206, -142); q.closePath(); };
    fill(g, M.horn, hn); within(g, hn, () => { for (let k = 0; k < 6; k++) cutLine(g, 1.6, q => { const a = -1.8 - k * .28; q.moveTo(176 + Math.cos(a) * 26, -176 + Math.sin(a) * 26); q.lineTo(176 + Math.cos(a) * 40, -176 + Math.sin(a) * 40); }); }); ink(g, 1.8, hn);
    // collar with bell
    const cl = q => poly(q, [[170, -52], [214, -70], [222, -54], [178, -36]]); fill(g, COL.yellow, cl); within(g, cl, () => beadLine(g, 178, -46, 214, -60, 2, 7)); ink(g, 1.4, cl);
    const bl = q => smooth(q, [[192, -40], [204, -42], [210, -12], [186, -10]]); fill(g, COL.gold, bl); cut(g, q => q.arc(198, -20, 3, 0, 7)); ink(g, 1.4, bl);
  }, { ss: 1.8, seed: 301 });

  // ——— Crocodile (faces right), origin = belly centre on ground
  P.croc = piece([-420, -110, 420, 60], g => {
    const b = q => smooth(q, [[-410, -6], [-300, -26], [-160, -56], [-20, -70], [120, -62], [240, -50], [330, -46], [410, -30], [412, -14], [330, -6], [240, 6], [120, 26], [-40, 30], [-200, 16], [-330, 4]]);
    for (const x of [-140, -60, 100, 180]) { const lg = q => smooth(q, [[x - 16, 10], [x + 18, 10], [x + 30, 44], [x + 40, 52], [x - 10, 52]]); fill(g, M.croc2, lg); ink(g, 1.6, lg); }
    fill(g, M.croc, b);
    within(g, b, () => { scalesOpen(g, -360, -60, 260, 20, 9); for (let x = -320; x < 240; x += 30) cut(g, q => poly(q, [[x, -46], [x + 10, -70], [x + 20, -46]])); });
    ink(g, 2.4, b);
    ink(g, 2, q => { q.moveTo(300, -24); q.lineTo(410, -22); });
    for (let x = 316; x < 404; x += 14) fill(g, COL.cream, q => poly(q, [[x, -24], [x + 5, -16], [x + 10, -24]]));
    fill(g, COL.yellow, q => q.ellipse(300, -56, 9, 6, 0, 0, 7)); cut(g, q => q.arc(302, -56, 2.6, 0, 7));
  }, { ss: 1.4, seed: 302 });

  // ——— Rooster (faces right), origin = feet
  P.rooster = piece([-200, -330, 150, 10], g => {
    const tail = q => { q.moveTo(-60, -150); for (let k = 0; k < 5; k++) { const a = -2.0 - k * .28; q.quadraticCurveTo(-120 + Math.cos(a) * 60, -200 + Math.sin(a) * 80, -100 + Math.cos(a + .14) * 150, -170 + Math.sin(a + .14) * 140); } q.quadraticCurveTo(-140, -80, -60, -110); q.closePath(); };
    fill(g, '#1f5a5a', tail); within(g, tail, () => { for (let k = 0; k < 7; k++) cutLine(g, 2, q => { q.moveTo(-70, -130); q.quadraticCurveTo(-130, -200 - k * 6, -170 + k * 14, -290 + k * 18); }); }); ink(g, 2, tail);
    const bd = q => smooth(q, [[-80, -130], [-20, -170], [40, -170], [60, -230], [80, -270], [110, -260], [116, -220], [90, -190], [80, -120], [40, -80], [-30, -76], [-70, -96]]);
    fill(g, COL.orange, bd);
    within(g, bd, () => { for (let k = 0; k < 6; k++) cutLine(g, 2, q => { const x = -50 + k * 18; q.moveTo(x, -150); q.quadraticCurveTo(x + 10, -120, x + 2, -92); }); const w = q => smooth(q, [[-40, -150], [30, -150], [40, -110], [-30, -100]]); fill(g, M.rooster, w); within(g, w, () => { for (let k = 0; k < 5; k++) cutLine(g, 1.6, q => { q.moveTo(-30 + k * 14, -140); q.lineTo(-24 + k * 14, -108); }); }); });
    ink(g, 2.2, bd);
    const cb = q => smooth(q, [[84, -268], [80, -296], [94, -286], [100, -306], [110, -288], [122, -296], [118, -266]]); fill(g, M.comb, cb); ink(g, 1.4, cb);
    fill(g, M.comb, q => q.ellipse(112, -214, 7, 14, 0, 0, 7));
    fill(g, COL.yellow, q => poly(q, [[114, -246], [140, -238], [114, -230]])); ink(g, 1.4, q => poly(q, [[114, -246], [140, -238], [114, -230]]));
    fill(g, COL.yellow, q => q.arc(98, -248, 5, 0, 7)); cut(g, q => q.arc(99, -248, 2, 0, 7));
    for (const x of [-10, 30]) { ink(g, 5, q => { q.moveTo(x, -80); q.lineTo(x + 4, 0); }, COL.gold); ink(g, 3, q => { q.moveTo(x - 16, 0); q.lineTo(x + 26, 0); }, COL.gold); }
  }, { ss: 1.8, seed: 303 });

  // ——— Village shrine (deri) with dhaja; origin = base centre; niche centre at (0,-170)
  P.shrine = piece([-200, -640, 200, 20], g => {
    const sh = q => { q.moveTo(-170, 10); q.lineTo(-170, -260); q.lineTo(-140, -280); q.quadraticCurveTo(-110, -420, 0, -470); q.quadraticCurveTo(110, -420, 140, -280); q.lineTo(170, -260); q.lineTo(170, 10); q.closePath();
      q.moveTo(-70, -60); q.lineTo(-70, -200); q.quadraticCurveTo(-70, -260, 0, -270); q.quadraticCurveTo(70, -260, 70, -200); q.lineTo(70, -60); q.closePath(); };
    fill(g, M.wall, sh, 'evenodd');
    within(g, sh, () => { lattice(g, -170, -250, -90, 0, 14, 2.4); lattice(g, 90, -250, 170, 0, 14, 2.4); for (let k = 0; k < 6; k++) cutLine(g, 2.4, q => { q.moveTo(-130 + k * 8, -290 - k * 26); q.lineTo(130 - k * 8, -290 - k * 26); }); g.fillStyle = COL.red; g.fillRect(-180, -280, 360, 20); beadLine(g, -160, -270, 160, -270, 2.6, 12); });
    ink(g, 2.6, sh, );
    // kalash + flag pole + triangular dhaja
    const ks = q => smooth(q, [[-16, -470], [16, -470], [22, -490], [10, -506], [-10, -506], [-22, -490]]); fill(g, COL.gold, ks); ink(g, 1.6, ks);
    ink(g, 4, q => { q.moveTo(0, -506); q.lineTo(0, -630); }, DYE.brown);
    const fl = q => { q.moveTo(0, -628); q.quadraticCurveTo(80, -616, 160, -590); q.lineTo(0, -560); q.closePath(); };
    fill(g, COL.red, fl); within(g, fl, () => beadLine(g, 10, -596, 120, -592, 2.4, 12)); ink(g, 1.8, fl);
    // steps
    const st = q => poly(q, [[-200, 0], [200, 0], [200, 20], [-200, 20]]); fill(g, COL.maroon, st); within(g, st, () => meander(g, -190, 14, 190, 5, 1.6)); ink(g, 1.8, st);
  }, { ss: 1.6, seed: 304 });

  // ——— Small goddess icon (murti) for the shrine niche: origin bottom centre, ~120 tall
  P.murti = piece([-60, -150, 60, 4], g => {
    const m = q => smooth(q, [[-40, 0], [-44, -60], [-30, -96], [-16, -110], [-20, -130], [0, -146], [20, -130], [16, -110], [30, -96], [44, -60], [40, 0]]);
    fill(g, M.chundadi, m); within(g, m, () => { for (let k = 0; k < 8; k++) plum(g, -24 + (k % 4) * 16, -30 - Math.floor(k / 4) * 30, 4); cut(g, q => q.arc(0, -124, 9, 0, 7)); }); ink(g, 2, m);
    fill(g, COL.yellow, q => q.arc(0, -124, 5, 0, 7));
  }, { ss: 2.4, seed: 305 });

  // ——— Odhni (veil) for the goddess, in head-local coords (neck pivot at 0,0, facing right)
  P.odhni = piece([-110, -150, 50, 180], g => {
    const o = q => smooth(q, [[30, -112], [-10, -130], [-50, -110], [-80, -40], [-96, 60], [-90, 160], [-50, 150], [-40, 60], [-30, -20], [-6, -70], [20, -96]]);
    fill(g, M.chundadi, o);
    within(g, o, () => { for (let y = -100; y < 150; y += 22) for (let x = -90; x < 20; x += 22) plum(g, x + (y % 44 ? 11 : 0), y, 3.6); });
    g.fillStyle = COL.yellow; within(g, o, () => { g.save(); g.lineWidth = 10; g.strokeStyle = COL.yellow; g.beginPath(); smooth(g, [[30, -112], [-10, -130], [-50, -110], [-80, -40], [-96, 60], [-90, 160]], false); g.stroke(); g.restore(); });
    ink(g, 2, o);
  }, { ss: 2.4, seed: 306 });

  // ——— Weapons (hand-local: grip at (1.5,13), pointing along -y = up from the fist)
  const shaft = (g, y0, y1, col = DYE.brown) => { const s = q => poly(q, [[-3, y0], [6, y0], [6, y1], [-3, y1]]); fill(g, col, s); ink(g, 1.2, s); };
  P.trishul = piece([-50, -250, 52, 120], g => {
    shaft(g, -170, 110);
    const h = q => { q.moveTo(1.5, -240); q.lineTo(10, -200); q.lineTo(6, -170); q.lineTo(30, -176); q.quadraticCurveTo(44, -200, 40, -232); q.lineTo(50, -196); q.quadraticCurveTo(48, -160, 6, -156); q.lineTo(-3, -156); q.quadraticCurveTo(-45, -160, -47, -196); q.lineTo(-37, -232); q.quadraticCurveTo(-41, -200, -27, -176); q.lineTo(-3, -170); q.lineTo(-7, -200); q.closePath(); };
    fill(g, COL.gold, h); within(g, h, () => cut(g, q => q.arc(1.5, -186, 4, 0, 7))); ink(g, 1.8, h);
    fill(g, COL.red, q => poly(q, [[-6, -152], [9, -152], [12, -140], [-9, -140]]));
  }, { ss: 2.6, seed: 307 });
  P.sword = piece([-24, -230, 28, 40], g => {
    const b = q => { q.moveTo(-6, -14); q.lineTo(-8, -170); q.quadraticCurveTo(-4, -220, 14, -226); q.quadraticCurveTo(12, -190, 10, -14); q.closePath(); };
    fill(g, M.steel, b); within(g, b, () => cutLine(g, 1.6, q => { q.moveTo(1, -20); q.lineTo(1, -180); })); ink(g, 1.6, b);
    fill(g, COL.gold, q => poly(q, [[-20, -16], [24, -16], [24, -6], [-20, -6]])); shaft(g, -6, 34, COL.gold);
  }, { ss: 2.6, seed: 308 });
  P.chakra = piece([-70, -150, 74, 20], g => {
    const c = q => { q.arc(1.5, -70, 62, 0, 7); q.moveTo(31.5, -70); q.arc(1.5, -70, 30, 0, 7, true); };
    fill(g, COL.gold, c); within(g, c, () => { for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; cut(g, q => q.arc(1.5 + Math.cos(a) * 46, -70 + Math.sin(a) * 46, 5, 0, 7)); } }); ink(g, 1.8, c);
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; fill(g, COL.orange, q => poly(q, [[1.5 + Math.cos(a - .1) * 62, -70 + Math.sin(a - .1) * 62], [1.5 + Math.cos(a) * 76, -70 + Math.sin(a) * 76], [1.5 + Math.cos(a + .1) * 62, -70 + Math.sin(a + .1) * 62]])); }
    fill(g, COL.red, q => q.arc(1.5, -70, 12, 0, 7));
  }, { ss: 2.6, seed: 309 });
  P.gada = piece([-50, -230, 54, 60], g => {
    shaft(g, -130, 50, COL.gold);
    const h = q => smooth(q, [[1.5, -226], [34, -200], [44, -160], [30, -126], [1.5, -116], [-27, -126], [-41, -160], [-31, -200]]);
    fill(g, COL.gold, h); within(g, h, () => { for (let k = 0; k < 4; k++) cutLine(g, 2, q => { q.moveTo(-30 + k * 20, -210); q.quadraticCurveTo(-36 + k * 24, -170, -30 + k * 20, -128); }); }); ink(g, 2, h);
  }, { ss: 2.6, seed: 310 });
  P.lotus = piece([-40, -70, 44, 20], g => { for (let k = 0; k < 5; k++) { const x = -26 + k * 14; const p = q => smooth(q, [[x - 10, 6], [x - 8, -30], [x + 1.5, -60 + Math.abs(k - 2) * 10], [x + 10, -30], [x + 12, 6]]); fill(g, k % 2 ? '#c4405e' : '#d8607a', p); ink(g, 1.2, p); } }, { ss: 2.6, seed: 311 });
  P.bell = piece([-30, -80, 34, 24], g => { const b = q => smooth(q, [[1.5, -70], [24, -50], [28, -10], [34, 0], [-31, 0], [-25, -10], [-21, -50]]); fill(g, COL.gold, b); within(g, b, () => beadLine(g, -20, -12, 24, -12, 2.4, 8)); ink(g, 1.6, b); }, { ss: 2.6, seed: 312 });
  P.shield = piece([-60, -110, 64, 20], g => { const s = q => q.arc(1.5, -46, 56, 0, 7); fill(g, COL.maroon, s); within(g, s, () => { for (let k = 0; k < 4; k++) { const a = k / 4 * 6.283 + .7; coin(g, 1.5 + Math.cos(a) * 30, -46 + Math.sin(a) * 30, 8); } cut(g, q => q.arc(1.5, -46, 8, 0, 7)); }); ink(g, 2, s); }, { ss: 2.4, seed: 313 });
  P.kumkum = piece([-30, -30, 34, 20], g => { const b = q => q.ellipse(1.5, -2, 28, 14, 0, 0, 7); fill(g, COL.gold, b); fill(g, COL.red, q => q.ellipse(1.5, -10, 20, 8, 0, 0, 7)); ink(g, 1.4, b); }, { ss: 2.6, seed: 314 });

  // ——— Demon shadow (huge, near-black, horned), origin = feet centre, ~1100 tall
  P.demon = piece([-520, -1180, 520, 20], g => {
    const d = q => smooth(q, [[-260, 10], [-220, -400], [-420, -620], [-470, -760], [-400, -740], [-300, -640], [-220, -720], [-200, -860], [-260, -960], [-330, -1150], [-180, -1000], [-90, -1040], [0, -1060], [90, -1040], [180, -1000], [330, -1150], [260, -960], [200, -860], [220, -720], [300, -640], [400, -740], [470, -760], [420, -620], [220, -400], [260, 10]]);
    fill(g, M.dark, d);
    within(g, d, () => { cut(g, q => { q.moveTo(-110, -880); q.lineTo(-40, -850); q.lineTo(-100, -840); q.closePath(); q.moveTo(110, -880); q.lineTo(40, -850); q.lineTo(100, -840); q.closePath(); }); cutLine(g, 4, q => { q.moveTo(-60, -760); q.quadraticCurveTo(0, -720, 60, -760); }); for (let k = 0; k < 5; k++) cut(g, q => poly(q, [[-50 + k * 22, -758 + Math.abs(k - 2) * 4], [-40 + k * 22, -736], [-30 + k * 22, -758 + Math.abs(k - 2) * 4]])); });
    ink(g, 3, d);
  }, { ss: 1, seed: 315, tex: true });

  // ——— Hut (village house) for rows, origin base centre
  P.hut = (seed, w = 260) => piece([-w / 2 - 30, -320, w / 2 + 30, 10], g => {
    const wall = q => poly(q, [[-w / 2, 0], [-w / 2, -170], [w / 2, -170], [w / 2, 0]]);
    fill(g, M.wall, wall); within(g, wall, () => { cut(g, q => { q.rect(-30, -120, 60, 120); }); cut(g, q => q.rect(w / 2 - 70, -130, 36, 36)); lattice(g, -w / 2, -170, -40, 0, 16, 2.2); }); ink(g, 2.2, wall);
    const roof = q => poly(q, [[-w / 2 - 26, -160], [0, -310], [w / 2 + 26, -160]]);
    fill(g, COL.maroon, roof); within(g, roof, () => { for (let k = 0; k < 7; k++) cutLine(g, 2, q => { q.moveTo(-w / 2 - 20 + k * 12, -170 - k * 20); q.lineTo(w / 2 + 20 - k * 12, -170 - k * 20); }); }); ink(g, 2.2, roof);
  }, { ss: 1.4, seed });
  P.huts = [P.hut(320, 240), P.hut(321, 300), P.hut(322, 220)];
  return P;
}
