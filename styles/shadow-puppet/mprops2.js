// Meldi Maa series, Parts 2–8: extra carved hide pieces.
import { piece, fill, cut, cutLine, ink, within, smooth, poly, lattice, coin, cloud, beadLine, beads, plum, meander, waves, scalesOpen, DYE } from './carve.js';
import { COL } from './puppets.js';
const M = { stone: '#6a6a72', bone: '#c9b48c', dark: '#24140c', wall: '#d9a35a', cow: '#cf9f5e', leaf: '#2f7a3a' };

export function buildM2() {
  const P = {};
  // Shiva linga on yoni base with bilva leaves, origin = base centre
  P.linga = piece([-200, -330, 220, 20], g => {
    const yo = q => smooth(q, [[-170, 0], [-180, -50], [-150, -80], [150, -80], [210, -70], [214, -50], [160, -40], [150, 0]]);
    fill(g, M.stone, yo); within(g, yo, () => { meander(g, -160, -20, 140, 6, 2); }); ink(g, 2.4, yo);
    const li = q => smooth(q, [[-70, -80], [-74, -220], [-50, -300], [0, -318], [50, -300], [74, -220], [70, -80]]);
    fill(g, '#4a4a52', li); within(g, li, () => { for (const y of [-240, -226, -212]) cutLine(g, 4, q => { q.moveTo(-60, y); q.lineTo(60, y); }); fill(g, COL.red, q => q.arc(0, -196, 9, 0, 7)); }); ink(g, 2.4, li);
    for (const [x, a] of [[-30, -.4], [0, 0], [30, .4]]) { const lf = q => { q.ellipse(x + Math.sin(a) * 30, -320 - Math.cos(a) * 30, 12, 30, a, 0, 7); }; fill(g, M.leaf, lf); ink(g, 1.4, lf); }
  }, { ss: 1.6, seed: 401 });
  // cow skeleton / carcass (stylised, faces right), origin = ground centre
  P.carcass = piece([-300, -220, 320, 20], g => {
    const sp = q => { q.moveTo(-240, -110); q.quadraticCurveTo(0, -170, 200, -120); }; ink(g, 14, sp, M.bone); ink(g, 2, sp);
    for (let k = 0; k < 9; k++) { const x = -170 + k * 40; const rb = q => { q.moveTo(x, -140 + Math.abs(k - 4) * 2); q.quadraticCurveTo(x + 30, -60, x + 6, 0); }; ink(g, 10, rb, M.bone); ink(g, 1.4, rb); }
    const sk = q => smooth(q, [[200, -130], [250, -170], [300, -140], [310, -90], [280, -70], [240, -90]]); fill(g, M.bone, sk); cut(g, q => q.arc(262, -132, 10, 0, 7)); cut(g, q => q.ellipse(294, -90, 5, 8, 0, 0, 7)); ink(g, 2, sk);
    for (const s of [-1, 1]) { const hn = q => { q.moveTo(246, -166); q.quadraticCurveTo(230 + s * 20, -210, 200 + s * 30, -214); }; ink(g, 8, hn, M.bone); ink(g, 1.4, hn); }
    for (const x of [-220, -180, 150, 190]) { const lg = q => { q.moveTo(x, -110); q.lineTo(x + 20, -40); q.lineTo(x + 10, 10); }; ink(g, 9, lg, M.bone); ink(g, 1.4, lg); }
    const gr = q => poly(q, [[-300, 6], [320, 6], [320, 20], [-300, 20]]); fill(g, '#5a3a20', gr);
  }, { ss: 1.6, seed: 402 });
  // crown (mukut), origin bottom centre, ~260 tall
  P.crown = piece([-170, -300, 170, 20], g => {
    const c = q => poly(q, [[-150, 0], [-160, -120], [-110, -80], [-80, -220], [-40, -110], [0, -280], [40, -110], [80, -220], [110, -80], [160, -120], [150, 0]]);
    fill(g, COL.gold, c); within(g, c, () => { g.fillStyle = COL.red; g.fillRect(-170, -50, 340, 30); beadLine(g, -150, -35, 150, -35, 4, 16); lattice(g, -150, -200, 150, -60, 16, 2.4); for (const [x, y] of [[0, -170], [-80, -140], [80, -140]]) { fill(g, COL.red, q => q.arc(x, y, 14, 0, 7)); cut(g, q => q.arc(x, y, 5, 0, 7)); } });
    ink(g, 3, c);
  }, { ss: 1.6, seed: 403 });
  // closed book (granth) and heart
  P.book = piece([-200, -150, 200, 150], g => {
    const b = q => poly(q, [[-180, -120], [180, -120], [180, 120], [-180, 120]]); fill(g, COL.maroon, b);
    within(g, b, () => { meander(g, -170, -100, 170, 6, 2); meander(g, -170, 110, 170, 6, 2); for (let k = 0; k < 8; k++) plum(g, -120 + k * 34, 0, 8); }); ink(g, 3, b);
    const pg = q => poly(q, [[-180, 120], [180, 120], [172, 136], [-172, 136]]); fill(g, COL.cream, pg); ink(g, 2, pg);
  }, { ss: 1.6, seed: 404 });
  P.heart = piece([-170, -150, 170, 160], g => {
    const h = q => { q.moveTo(0, 150); q.bezierCurveTo(-210, 10, -150, -150, 0, -60); q.bezierCurveTo(150, -150, 210, 10, 0, 150); q.closePath(); };
    fill(g, COL.red, h); within(g, h, () => { for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; cut(g, q => q.arc(Math.cos(a) * 60, -10 + Math.sin(a) * 50, 6, 0, 7)); } cut(g, q => q.arc(0, -10, 18, 0, 7)); }); ink(g, 3, h);
  }, { ss: 1.6, seed: 405 });
  // Gujarat map (rough outline: Kutch, Saurashtra, mainland), origin = centre; Khadol ≈ (150,-20)
  P.map = piece([-470, -470, 470, 470], g => {
    const m = q => smooth(q, [[-420, -230], [-300, -320], [-120, -330], [40, -300], [140, -400], [300, -420], [380, -300], [330, -150], [360, 0], [300, 120], [280, 260], [240, 420], [150, 430], [120, 300], [40, 160], [60, 60], [-30, 70], [-40, 140], [-110, 260], [-250, 260], [-380, 140], [-400, 40], [-280, -40], [-150, -60], [-60, -120], [-160, -150], [-330, -130]]);
    fill(g, '#c98a46', m); within(g, m, () => { for (let k = 0; k < 9; k++) cutLine(g, 2, q => { q.moveTo(-440 + k * 30, 460); q.lineTo(-440 + k * 30 + 500, -440); }); }); ink(g, 3.4, m);
  }, { ss: 1.2, seed: 406 });
  // dhol (side view, horizontal barrel) origin centre
  P.dhol = piece([-180, -120, 180, 120], g => {
    const d = q => smooth(q, [[-150, -90], [0, -110], [150, -90], [160, 0], [150, 90], [0, 110], [-150, 90], [-160, 0]]);
    fill(g, COL.red, d); within(g, d, () => { for (let k = 0; k < 7; k++) cutLine(g, 3, q => { const x = -130 + k * 43; q.moveTo(x, -100); q.lineTo(x + 40, 100); }); g.fillStyle = COL.yellow; g.fillRect(-170, -16, 340, 14); }); ink(g, 2.6, d);
    for (const x of [-160, 160]) { const e = q => q.ellipse(x, 0, 20, 96, 0, 0, 7); fill(g, COL.cream, e); ink(g, 2.4, e); }
  }, { ss: 1.8, seed: 407 });
  // stick for dhol
  P.stick = piece([-10, -150, 12, 10], g => { const s = q => smooth(q, [[-4, 0], [-6, -100], [0, -146], [8, -100], [6, 0]]); fill(g, DYE.brown, s); ink(g, 1.4, s); }, { ss: 2.4, seed: 408 });
  // cow (faces right) origin back middle, legs to +230
  P.cow = piece([-300, -220, 320, 250], g => {
    for (const x of [-200, -150, 130, 180]) { const lg = q => smooth(q, [[x - 20, 60], [x + 20, 60], [x + 14, 230], [x - 12, 230]]); fill(g, '#b9894a', lg); ink(g, 1.8, lg); fill(g, DYE.ink, q => q.rect(x - 14, 222, 30, 14)); }
    const b = q => smooth(q, [[-250, -10], [-180, -40], [100, -40], [190, -20], [210, 60], [160, 110], [-150, 120], [-240, 80]]);
    fill(g, M.cow, b); within(g, b, () => { fill(g, '#efe4c8', q => q.ellipse(-60, 30, 60, 40, .3, 0, 7)); fill(g, COL.red, q => poly(q, [[-70, -40], [80, -40], [70, 30], [-60, 30]])); for (let x = -50; x < 70; x += 24) plum(g, x, -6, 6); }); ink(g, 2.4, b);
    const hump = q => smooth(q, [[90, -40], [130, -80], [170, -40]]); fill(g, M.cow, hump); ink(g, 2, hump);
    const hd = q => smooth(q, [[180, -40], [240, -100], [300, -60], [310, 0], [280, 20], [240, 0], [200, 40]]); fill(g, M.cow, hd); ink(g, 2.4, hd);
    cut(g, q => q.ellipse(262, -60, 7, 5, 0, 0, 7));
    for (const s of [-1, 1]) { const hn = q => { q.moveTo(250, -96); q.quadraticCurveTo(250 + s * 30, -150, 230 + s * 50, -170); }; ink(g, 8, hn, '#b9894a'); ink(g, 1.4, hn); }
    const tl = q => { q.moveTo(-246, 0); q.quadraticCurveTo(-290, 60, -270, 150); }; ink(g, 5, tl, M.cow); ink(g, 1.4, tl);
    const bell = q => smooth(q, [[214, 30], [236, 30], [240, 70], [210, 70]]); fill(g, COL.gold, bell); ink(g, 1.4, bell);
  }, { ss: 1.6, seed: 409 });
  // thali (plate of food), top-down-ish ellipse; origin centre
  P.thali = piece([-120, -50, 120, 50], g => {
    const t = q => q.ellipse(0, 0, 110, 40, 0, 0, 7); fill(g, COL.gold, t);
    within(g, t, () => { fill(g, COL.yellow, q => q.ellipse(-40, 0, 26, 12, 0, 0, 7)); fill(g, COL.orange, q => q.ellipse(10, -6, 20, 10, 0, 0, 7)); fill(g, COL.green, q => q.ellipse(50, 6, 22, 10, 0, 0, 7)); fill(g, '#efe4c8', q => q.ellipse(0, 18, 30, 8, 0, 0, 7)); });
    ink(g, 2, t);
  }, { ss: 2, seed: 410 });
  // aarti plate with diya + flowers, origin centre
  P.aarti = piece([-120, -60, 120, 40], g => {
    const t = q => q.ellipse(0, 0, 110, 34, 0, 0, 7); fill(g, COL.gold, t); within(g, t, () => { for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; plum(g, Math.cos(a) * 80, Math.sin(a) * 22, 6); } }); ink(g, 2, t);
    fill(g, COL.red, q => q.arc(-60, -10, 12, 0, 7)); fill(g, COL.saffron, q => q.arc(60, -10, 12, 0, 7));
  }, { ss: 2, seed: 411 });
  // petal (marigold) small
  P.petal = piece([-14, -14, 14, 14], g => { const p = q => q.ellipse(0, 0, 12, 7, 0, 0, 7); fill(g, COL.saffron, p); ink(g, 1, p); }, { ss: 3, seed: 412 });
  // temple (bigger than the deri): central shikhar + two side mandaps; niche centre (0,-240); origin base centre
  P.temple = piece([-480, -900, 480, 30], g => {
    const side = (sx) => { const s = q => { q.moveTo(sx - 150, 0); q.lineTo(sx - 150, -260); q.quadraticCurveTo(sx, -400, sx + 150, -260); q.lineTo(sx + 150, 0); q.closePath(); q.moveTo(sx - 50, 0); q.lineTo(sx - 50, -150); q.quadraticCurveTo(sx, -200, sx + 50, -150); q.lineTo(sx + 50, 0); q.closePath(); };
      fill(g, M.wall, s, 'evenodd'); within(g, s, () => { lattice(g, sx - 150, -260, sx + 150, 0, 16, 2.2); }); ink(g, 2.4, s, ); };
    side(-300); side(300);
    const sh = q => { q.moveTo(-200, 0); q.lineTo(-200, -360); q.lineTo(-170, -380); q.quadraticCurveTo(-140, -640, 0, -760); q.quadraticCurveTo(140, -640, 170, -380); q.lineTo(200, -360); q.lineTo(200, 0); q.closePath();
      q.moveTo(-90, -80); q.lineTo(-90, -280); q.quadraticCurveTo(-90, -350, 0, -360); q.quadraticCurveTo(90, -350, 90, -280); q.lineTo(90, -80); q.closePath(); };
    fill(g, '#e0b066', sh, 'evenodd');
    within(g, sh, () => { for (let k = 0; k < 9; k++) cutLine(g, 2.6, q => { q.moveTo(-160 + k * 8, -400 - k * 36); q.lineTo(160 - k * 8, -400 - k * 36); }); lattice(g, -200, -360, -100, 0, 14, 2.4); lattice(g, 100, -360, 200, 0, 14, 2.4); g.fillStyle = COL.red; g.fillRect(-210, -380, 420, 24); beadLine(g, -190, -368, 190, -368, 3, 14); });
    ink(g, 2.8, sh);
    const ks = q => smooth(q, [[-20, -760], [20, -760], [28, -786], [12, -806], [-12, -806], [-28, -786]]); fill(g, COL.gold, ks); ink(g, 1.6, ks);
    ink(g, 5, q => { q.moveTo(0, -806); q.lineTo(0, -890); }, DYE.brown);
    const fl = q => { q.moveTo(0, -888); q.quadraticCurveTo(110, -874, 210, -840); q.lineTo(0, -810); q.closePath(); }; fill(g, COL.red, fl); within(g, fl, () => beadLine(g, 10, -850, 160, -846, 3, 14)); ink(g, 2, fl);
    const st = q => poly(q, [[-480, 0], [480, 0], [480, 30], [-480, 30]]); fill(g, COL.maroon, st); within(g, st, () => meander(g, -470, 22, 470, 6, 1.8)); ink(g, 2, st);
  }, { ss: 1.1, seed: 413 });
  // small dark sorcerer shadow (hunched, hooded), origin feet
  P.sorc = piece([-110, -330, 110, 10], g => {
    const s = q => smooth(q, [[-70, 0], [-80, -160], [-60, -260], [0, -320], [50, -280], [70, -200], [100, -150], [60, -140], [70, 0]]);
    fill(g, M.dark, s); within(g, s, () => { cut(g, q => q.ellipse(20, -250, 8, 4, 0, 0, 7)); }); ink(g, 2, s);
  }, { ss: 1.6, seed: 414 });
  // mist band
  P.mist = piece([-700, -120, 700, 120], g => { const m = q => { const p = []; for (let x = -700; x <= 700; x += 50) p.push([x, -80 + 30 * Math.sin(x / 70)]); for (let x = 700; x >= -700; x -= 50) p.push([x, 80 + 20 * Math.sin(x / 90)]); smooth(q, p); }; fill(g, '#9fb0b9', m); within(g, m, () => { for (let k = 0; k < 8; k++) cloud(g, -600 + k * 170, 0, 40, k, 3, k % 2 ? 1 : -1); }); ink(g, 2, m); }, { ss: 1.2, seed: 415 });
  // sky/heaven palace silhouette (Indra's city) origin base centre
  P.palace = piece([-500, -520, 500, 20], g => {
    const p = q => { q.moveTo(-480, 0); for (const [x, h] of [[-480, 220], [-380, 320], [-280, 260], [-180, 420], [-60, 360], [0, 500], [60, 360], [180, 420], [280, 260], [380, 320], [480, 220]]) { q.lineTo(x - 40, -h + 60); q.quadraticCurveTo(x, -h - 20, x + 40, -h + 60); } q.lineTo(480, 0); q.closePath(); };
    fill(g, '#c9a44a', p); within(g, p, () => { lattice(g, -480, -500, 480, 0, 22, 2.4); for (let x = -440; x < 480; x += 80) cut(g, q => { q.moveTo(x - 18, 0); q.lineTo(x - 18, -80); q.quadraticCurveTo(x, -110, x + 18, -80); q.lineTo(x + 18, 0); q.closePath(); }); }); ink(g, 2.6, p);
  }, { ss: 1, seed: 416 });
  // Mata-ni-pachedi style cloth panel (maroon field, carved borders), origin centre
  P.pachedi = piece([-470, -620, 470, 620], g => {
    const c = q => q.rect(-450, -600, 900, 1200); fill(g, '#5a1410', c);
    within(g, c, () => {
      for (const [y0, y1] of [[-600, -520], [520, 600]]) { g.fillStyle = COL.cream; g.fillRect(-450, y0, 900, y1 - y0); }
      for (const x0 of [-450, 370]) { g.fillStyle = COL.cream; g.fillRect(x0, -600, 80, 1200); }
      for (let x = -420; x < 440; x += 40) { plum(g, x, -560, 10); plum(g, x, 560, 10); }
      for (let y = -500; y < 520; y += 40) { plum(g, -410, y, 10); plum(g, 410, y, 10); }
      meander(g, -360, -500, 360, 8, 2.4); meander(g, -360, 512, 360, 8, 2.4);
    });
    ink(g, 3, c); ink(g, 2, q => q.rect(-370, -520, 740, 1040));
  }, { ss: .9, seed: 417 });
  return P;
}
