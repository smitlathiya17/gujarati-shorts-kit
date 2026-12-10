// Symbol set pieces for the Gita series (carved, dyed hide). Origins noted per piece.
import { piece, fill, cut, cutLine, ink, within, smooth, poly, lattice, coin, cloud, beadLine, beads, plum, meander, flameTongue, cutTaper, waves, strata, scalesOpen, DYE } from './carve.js';
import { COL } from './puppets.js';
const C3 = { lotus: '#c4405e', pink: '#d8607a', leaf: '#2f7a3a', leaf2: '#3f9a4a', copper: '#b0582a', snow: '#efe4c8', sky: '#8fb9c9', chili: '#c42a1a', stale: '#6a5a3a', thread: '#7a1c18' };

export function buildP3() {
  const P = {};
  // diya bowl only (flame drawn separately so it can sway). origin = bowl centre
  P.bowl = piece([-140, -60, 140, 40], g => {
    const b = q => smooth(q, [[-120, -30], [-80, 16], [0, 30], [80, 16], [120, -30], [136, -44], [70, -38], [0, -28], [-70, -38]]);
    fill(g, '#9a5a2c', b); within(g, b, () => { for (let x = -80; x <= 80; x += 32) coin(g, x, -4, 8); meander(g, -110, 18, 110, 5, 1.6); }); ink(g, 2.4, b);
  }, { ss: 2, seed: 101 });
  // flame: base at (0,0), tip at (0,-170)
  P.flame = piece([-40, -180, 40, 6], g => {
    const fl = q => { q.moveTo(-22, 0); q.quadraticCurveTo(-30, -80, 0, -170); q.quadraticCurveTo(30, -80, 22, 0); q.closePath(); };
    fill(g, '#e8741c', fl); fill(g, '#f5c542', q => { q.moveTo(-11, -6); q.quadraticCurveTo(-15, -70, 0, -120); q.quadraticCurveTo(15, -70, 11, -6); q.closePath(); });
    cut(g, q => q.ellipse(0, -44, 6, 22, 0, 0, 7)); ink(g, 2, fl, '#8a4a10');
  }, { ss: 2, seed: 102 });
  // mandala ring (lotus petals cut out), r ≈ 440
  P.mandala = piece([-470, -470, 470, 470], g => {
    const disc = q => { q.arc(0, 0, 440, 0, 7); q.moveTo(300, 0); q.arc(0, 0, 300, 0, 7, true); };
    fill(g, COL.saffron, disc);
    within(g, disc, () => { for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283, c = Math.cos(a), s = Math.sin(a); cut(g, q => { q.moveTo(c * 318, s * 318); q.quadraticCurveTo(c * 370 - s * 24, s * 370 + c * 24, c * 420, s * 420); q.quadraticCurveTo(c * 370 + s * 24, s * 370 - c * 24, c * 318, s * 318); }); }
      const p = []; for (let k = 0; k < 48; k++) { const a = k / 48 * 6.283; p.push([Math.cos(a) * 308, Math.sin(a) * 308]); } beads(g, p, 3.2); });
    ink(g, 3, q => q.arc(0, 0, 440, 0, 7)); ink(g, 2.4, q => q.arc(0, 0, 300, 0, 7));
  }, { ss: 1.3, seed: 103 });
  // flame halo: ring of flame tongues (for the cosmic form), r ≈ 520
  P.halo = piece([-640, -640, 640, 640], g => {
    for (let k = 0; k < 28; k++) { const a = k / 28 * 6.283; g.save(); g.translate(Math.cos(a) * 470, Math.sin(a) * 470); g.rotate(a + Math.PI / 2); fill(g, k % 2 ? COL.red : '#d9541c', q => flameTongue(q, 150, 70, k % 2 ? 1 : -1)); ink(g, 1.8, q => flameTongue(q, 150, 70, k % 2 ? 1 : -1)); g.restore(); }
    const r = q => { q.arc(0, 0, 480, 0, 7); q.moveTo(430, 0); q.arc(0, 0, 430, 0, 7, true); }; fill(g, COL.gold, r); within(g, r, () => { const p = []; for (let k = 0; k < 64; k++) { const a = k / 64 * 6.283; p.push([Math.cos(a) * 455, Math.sin(a) * 455]); } beads(g, p, 4); }); ink(g, 2, r);
  }, { ss: 1.1, seed: 104 });
  // world wheel (chakra), r = 360
  P.wheel = piece([-380, -380, 380, 380], g => {
    const rim = q => { q.arc(0, 0, 360, 0, 7); q.moveTo(320, 0); q.arc(0, 0, 320, 0, 7, true); };
    fill(g, COL.maroon, rim); within(g, rim, () => { const p = []; for (let k = 0; k < 48; k++) { const a = k / 48 * 6.283; p.push([Math.cos(a) * 340, Math.sin(a) * 340]); } beads(g, p, 5); }); ink(g, 2.6, rim);
    for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; g.save(); g.rotate(a); const sp = q => poly(q, [[60, -10], [322, -16], [322, 16], [60, 10]]); fill(g, k % 2 ? COL.gold : COL.red, sp); within(g, sp, () => beadLine(g, 80, 0, 300, 0, 3, 22)); ink(g, 1.6, sp); g.restore(); }
    const hub = q => q.arc(0, 0, 80, 0, 7); fill(g, COL.gold, hub);
    within(g, hub, () => { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; cut(g, q => q.ellipse(Math.cos(a) * 46, Math.sin(a) * 46, 16, 7, a, 0, 7)); } cut(g, q => q.arc(0, 0, 14, 0, 7)); }); ink(g, 2.2, hub);
  }, { ss: 1.4, seed: 105 });
  // water strip (wide), lotus leaf, lotus flower, water drop
  P.water = piece([-900, -80, 900, 80], g => {
    const w = q => { const pts = []; for (let x = -900; x <= 900; x += 20) pts.push([x, -60 + 10 * Math.sin(x / 40)]); for (let x = 900; x >= -900; x -= 20) pts.push([x, 60 + 8 * Math.sin(x / 55 + 1)]); smooth(q, pts); };
    fill(g, COL.indigo, w); within(g, w, () => waves(g, -900, -50, 900, 60, 14, 3.2)); ink(g, 2.4, w);
  }, { ss: 1.3, seed: 106 });
  P.leaf = piece([-300, -90, 300, 90], g => {
    const l = q => q.ellipse(0, 0, 290, 70, 0, 0, 7);
    fill(g, C3.leaf, l); within(g, l, () => { for (let k = -6; k <= 6; k++) cutLine(g, 3, q => { q.moveTo(0, 0); q.quadraticCurveTo(k * 22, -30, k * 46, -62 * Math.cos(k / 8)); }); for (let k = -6; k <= 6; k++) cutLine(g, 2, q => { q.moveTo(0, 0); q.quadraticCurveTo(k * 22, 30, k * 46, 62 * Math.cos(k / 8)); }); cut(g, q => q.arc(0, 0, 14, 0, 7)); });
    ink(g, 3, l);
  }, { ss: 1.6, seed: 107 });
  P.lotusF = piece([-160, -200, 160, 20], g => {
    for (const [n, r, col, h] of [[5, 150, C3.lotus, 180], [3, 90, C3.pink, 200]]) for (let k = 0; k < n; k++) { const x = -r + (k + .5) * 2 * r / n, w = r / n * 1.2; const p = q => smooth(q, [[x - w, 10], [x - w * .8, -h * .5], [x, -h], [x + w * .8, -h * .5], [x + w, 10]]); fill(g, col, p); cutLine(g, 2.2, q => { q.moveTo(x, -h * .8); q.lineTo(x, 0); }); ink(g, 2, p); }
  }, { ss: 1.8, seed: 108 });
  P.drop = piece([-16, -26, 16, 16], g => { const d = q => { q.moveTo(0, -24); q.quadraticCurveTo(14, -4, 12, 4); q.arc(0, 4, 12, 0, Math.PI); q.quadraticCurveTo(-14, -4, 0, -24); q.closePath(); }; fill(g, '#5f86c9', d); cut(g, q => q.arc(-3, 0, 3.4, 0, 7)); ink(g, 1.6, d); }, { ss: 2.5, seed: 109 });
  // wind cloud
  P.cloud = piece([-160, -90, 160, 90], g => { const c = q => smooth(q, [[-150, 36], [-126, -24], [-70, -70], [0, -48], [56, -80], [126, -46], [150, 24], [70, 58], [-46, 64]]); fill(g, C3.sky, c); within(g, c, () => { cloud(g, -56, 0, 28, 0, 3, 1); cloud(g, 44, -6, 24, 2, 3, -1); }); ink(g, 2.2, c); }, { ss: 2, seed: 110 });
  P.rainCloud = piece([-200, -110, 200, 220], g => { const c = q => smooth(q, [[-190, 40], [-160, -30], [-90, -90], [0, -60], [70, -100], [160, -56], [190, 30], [90, 70], [-60, 76]]); fill(g, '#4a5a6a', c); within(g, c, () => { cloud(g, -60, 0, 30, 0, 3, 1); cloud(g, 60, -10, 26, 2, 3, -1); }); ink(g, 2.4, c); for (let k = 0; k < 9; k++) ink(g, 3, q => { q.moveTo(-150 + k * 36, 90); q.lineTo(-166 + k * 36, 200); }, '#3a4a6a'); }, { ss: 1.8, seed: 111 });
  // pearl
  P.pearl = piece([-22, -22, 22, 22], g => { const p = q => q.arc(0, 0, 18, 0, 7); fill(g, '#f0e6cc', p); cut(g, q => q.arc(-5, -5, 5, 0, 7)); ink(g, 2, p); }, { ss: 3, seed: 112 });
  // sun disc, moon
  P.sun = piece([-330, -330, 330, 330], g => {
    for (let k = 0; k < 20; k++) { const a = k / 20 * 6.283; g.save(); g.translate(Math.cos(a) * 200, Math.sin(a) * 200); g.rotate(a + Math.PI / 2); fill(g, k % 2 ? '#d9541c' : COL.red, q => flameTongue(q, 110, 60, k % 2 ? 1 : -1)); ink(g, 1.6, q => flameTongue(q, 110, 60, k % 2 ? 1 : -1)); g.restore(); }
    const d = q => q.arc(0, 0, 200, 0, 7); fill(g, COL.saffron, d);
    within(g, d, () => { const p = []; for (let k = 0; k < 36; k++) { const a = k / 36 * 6.283; p.push([Math.cos(a) * 180, Math.sin(a) * 180]); } beads(g, p, 4); cloud(g, 0, 0, 70, 0, 5, 1); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; cut(g, q => q.ellipse(Math.cos(a) * 125, Math.sin(a) * 125, 22, 9, a, 0, 7)); } });
    ink(g, 3, d);
  }, { ss: 1.3, seed: 113 });
  P.moon = piece([-170, -170, 170, 170], g => { const m = q => { q.arc(0, 0, 150, 0, 7); q.moveTo(160, -60); q.arc(60, -40, 130, 0, 7, true); }; fill(g, C3.snow, m, 'evenodd'); within(g, m, () => { for (let k = 0; k < 6; k++) cut(g, q => q.arc(-90 + k * 14, 40 - k * 22, 6, 0, 7)); }); ink(g, 2.6, m); }, { ss: 1.6, seed: 114 });
  // Himalaya, peepal tree, Ganga, roots
  P.mountain = piece([-600, -620, 600, 20], g => {
    const pk = [[-600, 0], [-470, -300], [-380, -220], [-220, -560], [-80, -360], [40, -600], [180, -380], [300, -470], [440, -260], [600, 0]];
    const m = q => smooth(q, pk.concat([[600, 10], [-600, 10]]));
    fill(g, '#5a6a7a', m);
    within(g, m, () => { strata(g, -600, 600, x => -500 + 40 * Math.sin(x / 70), 14, 34, 5); for (const [x, y] of [[-220, -560], [40, -600], [300, -470]]) fill(g, C3.snow, q => smooth(q, [[x - 90, y + 150], [x - 30, y + 20], [x, y - 10], [x + 30, y + 20], [x + 90, y + 150], [x + 30, y + 110], [x, y + 150], [x - 40, y + 110]])); });
    ink(g, 3, m);
  }, { ss: 1.2, seed: 115 });
  P.tree = piece([-420, -820, 420, 20], g => {
    const tr = q => smooth(q, [[-60, 0], [-40, -200], [-50, -330], [-20, -380], [20, -380], [50, -330], [40, -200], [60, 0]]);
    fill(g, DYE.brown, tr); within(g, tr, () => { for (let y = -40; y > -360; y -= 40) cutLine(g, 2.4, q => { q.moveTo(-40, y); q.quadraticCurveTo(0, y - 12, 40, y); }); }); ink(g, 2.4, tr);
    const cp = q => smooth(q, [[-400, -420], [-360, -600], [-220, -760], [0, -810], [220, -760], [360, -600], [400, -420], [240, -330], [0, -360], [-240, -330]]);
    fill(g, C3.leaf, cp);
    within(g, cp, () => { for (let k = 0; k < 70; k++) { const a = k * 2.399, r = Math.sqrt(k / 70) * 340, x = Math.cos(a) * r, y = -560 + Math.sin(a) * r * .62; const s = 16; cut(g, q => { q.moveTo(x, y - s); q.quadraticCurveTo(x + s, y - s * 1.2, x + s * .6, y); q.lineTo(x, y + s * 1.4); q.lineTo(x - s * .6, y); q.quadraticCurveTo(x - s, y - s * 1.2, x, y - s); }); } });
    ink(g, 3, cp);
  }, { ss: 1.2, seed: 116 });
  P.roots = piece([-460, -360, 460, 20], g => { for (let k = 0; k < 13; k++) { const x1 = -440 + k * 73, y1 = -340 + Math.abs(k - 6) * 30; ink(g, 12 - Math.abs(k - 6), q => { q.moveTo(0, 0); q.bezierCurveTo(x1 * .2, -80, x1 * .7, y1 * .5, x1, y1); }, '#5a3418'); } }, { ss: 1.3, seed: 117 });
  P.river = piece([-260, -900, 260, 900], g => {
    const r = q => { const L = [], R = []; for (let y = -900; y <= 900; y += 30) { const x = 70 * Math.sin(y / 260); L.push([x - 110 - 30 * Math.sin(y / 120), y]); R.push([x + 110 + 20 * Math.sin(y / 90), y]); } poly(q, L.concat(R.reverse())); };
    fill(g, COL.indigo, r); within(g, r, () => waves(g, -260, -900, 260, 900, 16, 3.4)); ink(g, 2.6, r);
  }, { ss: 1.1, seed: 118 });
  P.axe = piece([-60, -40, 340, 120], g => { ink(g, 14, q => { q.moveTo(0, 0); q.lineTo(320, 20); }, DYE.brown); const b = q => smooth(q, [[260, -30], [330, -36], [340, 60], [300, 110], [270, 40]]); fill(g, '#9a9a90', b); within(g, b, () => cutLine(g, 2, q => { q.moveTo(300, -20); q.lineTo(310, 80); })); ink(g, 2.4, b); }, { ss: 2, seed: 119 });
  // offerings
  P.oLeaf = piece([-90, -150, 90, 30], g => { const l = q => smooth(q, [[0, 20], [-70, -40], [-80, -100], [-40, -140], [0, -150], [40, -140], [80, -100], [70, -40]]); fill(g, C3.leaf2, l); within(g, l, () => { cutLine(g, 3, q => { q.moveTo(0, 10); q.lineTo(0, -140); }); for (let k = 1; k < 6; k++) { cutLine(g, 2, q => { q.moveTo(0, -k * 24); q.lineTo(-50, -k * 24 - 26); }); cutLine(g, 2, q => { q.moveTo(0, -k * 24); q.lineTo(50, -k * 24 - 26); }); } }); ink(g, 2.4, l); }, { ss: 2, seed: 120 });
  P.oFlower = piece([-110, -120, 110, 40], g => { for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.save(); g.translate(0, -40); g.rotate(a); const p = q => q.ellipse(0, -48, 22, 46, 0, 0, 7); fill(g, k % 2 ? C3.lotus : C3.pink, p); cutLine(g, 2, q => { q.moveTo(0, -12); q.lineTo(0, -80); }); ink(g, 1.8, p); g.restore(); } fill(g, COL.yellow, q => q.arc(0, -40, 22, 0, 7)); beads(g, [[0, -40], [10, -46], [-10, -34], [8, -30], [-8, -50]], 3); ink(g, 1.8, q => q.arc(0, -40, 22, 0, 7)); }, { ss: 2, seed: 121 });
  P.oFruit = piece([-90, -150, 90, 30], g => { const f = q => smooth(q, [[0, 20], [-60, 0], [-80, -60], [-60, -120], [-10, -130], [40, -110], [70, -60], [60, 0]]); fill(g, COL.saffron, f); within(g, f, () => { cutLine(g, 2.4, q => { q.moveTo(-40, -100); q.quadraticCurveTo(-60, -40, -20, 0); }); coin(g, 20, -60, 9); }); ink(g, 2.4, f); fill(g, C3.leaf, q => smooth(q, [[-10, -128], [20, -160], [60, -150], [20, -130]])); }, { ss: 2, seed: 122 });
  P.oKalash = piece([-90, -170, 90, 30], g => { const k = q => smooth(q, [[-30, -120], [-26, -100], [-80, -40], [-70, 10], [0, 24], [70, 10], [80, -40], [26, -100], [30, -120]]); fill(g, C3.copper, k); within(g, k, () => { beadLine(g, -70, -40, 70, -40, 3, 14); for (let x = -50; x <= 50; x += 25) coin(g, x, -8, 7); }); ink(g, 2.4, k); fill(g, '#5f86c9', q => q.ellipse(0, -122, 34, 8, 0, 0, 7)); ink(g, 1.6, q => q.ellipse(0, -122, 34, 8, 0, 0, 7)); for (let i = 0; i < 3; i++) fill(g, '#5f86c9', q => q.arc(-8 + i * 8, -140 - i * 8, 5, 0, 7)); }, { ss: 2, seed: 123 });
  P.altar = piece([-460, -20, 460, 120], g => { const a = q => poly(q, [[-450, 0], [450, 0], [420, 110], [-420, 110]]); fill(g, COL.maroon, a); within(g, a, () => { meander(g, -430, 30, 430, 7, 2); for (let x = -400; x <= 400; x += 50) coin(g, x, 74, 9); }); ink(g, 2.4, a); }, { ss: 1.5, seed: 124 });
  // plates of food
  const plate = (kind, seed) => piece([-300, -170, 300, 50], g => {
    const pl = q => q.ellipse(0, 0, 290, 44, 0, 0, 7); fill(g, kind === 'tamas' ? '#5a4a3a' : COL.gold, pl); within(g, pl, () => beadLine(g, -260, 10, 260, 10, 3, 16)); ink(g, 2.4, pl);
    if (kind === 'sattva') { for (const [x, c] of [[-160, COL.saffron], [-60, C3.leaf2], [50, COL.yellow], [150, C3.lotus]]) { fill(g, c, q => q.arc(x, -50, 46, 0, 7)); cut(g, q => q.arc(x - 12, -62, 9, 0, 7)); ink(g, 2, q => q.arc(x, -50, 46, 0, 7)); } }
    if (kind === 'rajas') { for (let k = 0; k < 7; k++) { const x = -210 + k * 70; const c = q => smooth(q, [[x - 10, -10], [x + 10, -10], [x + 18, -90], [x + 2, -150], [x - 14, -90]]); fill(g, C3.chili, c); cutLine(g, 1.6, q => { q.moveTo(x, -20); q.lineTo(x + 2, -120); }); ink(g, 1.8, c); fill(g, C3.leaf, q => q.arc(x + 2, -152, 8, 0, 7)); } }
    if (kind === 'tamas') { const h = q => smooth(q, [[-220, -10], [-160, -80], [-40, -100], [80, -70], [200, -90], [240, -10]]); fill(g, C3.stale, h); within(g, h, () => { for (let k = 0; k < 9; k++) cutTaper(g, [[-180 + k * 44, -20], [-170 + k * 44, -50], [-176 + k * 44, -80]], 6); }); ink(g, 2, h); for (let k = 0; k < 3; k++) ink(g, 2.4, q => { q.moveTo(-80 + k * 80, -110); q.bezierCurveTo(-60 + k * 80, -150, -100 + k * 80, -170, -80 + k * 80, -210); }, '#4a4030'); }
  }, { ss: 1.6, seed });
  P.pSattva = plate('sattva', 125); P.pRajas = plate('rajas', 126); P.pTamas = plate('tamas', 127);
  // three gates with cut-out labels
  P.gate = (label, col, seed) => piece([-170, -520, 170, 20], g => {
    const gt = q => { q.rect(-160, -500, 320, 510); q.moveTo(-100, 10); q.lineTo(-100, -260); q.quadraticCurveTo(-100, -360, 0, -380); q.quadraticCurveTo(100, -360, 100, -260); q.lineTo(100, 10); q.closePath(); };
    fill(g, col, gt, 'evenodd'); within(g, gt, () => { lattice(g, -160, -380, -100, 10, 12, 2.4); lattice(g, 100, -380, 160, 10, 12, 2.4); });
    ink(g, 2.6, gt);
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.font = '400 78px "Kumar One"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 0, -438); g.restore();
  }, { ss: 1.6, seed });
  // praise garland, thorny branch
  P.garland = piece([-260, -60, 260, 200], g => { for (let k = 0; k <= 16; k++) { const u = k / 16, x = -240 + u * 480, y = 170 * Math.sin(u * Math.PI); fill(g, k % 2 ? COL.saffron : COL.yellow, q => q.arc(x, y, 18, 0, 7)); plum(g, x, y, 6); ink(g, 1.4, q => q.arc(x, y, 18, 0, 7)); } }, { ss: 2, seed: 128 });
  P.thorns = piece([-280, -80, 280, 80], g => { ink(g, 8, q => { q.moveTo(-270, 30); q.quadraticCurveTo(0, -40, 270, 10); }, '#4a3020'); for (let k = 0; k < 14; k++) { const x = -240 + k * 36, y = 30 - 70 * Math.sin((k + .5) / 14 * Math.PI) * .45; fill(g, '#4a3020', q => { q.moveTo(x - 5, y); q.lineTo(x + (k % 2 ? 18 : -18), y + (k % 2 ? -40 : 40)); q.lineTo(x + 5, y); q.closePath(); }); } }, { ss: 2, seed: 129 });
  // crops strip (field)
  P.crops = piece([-900, -220, 900, 40], g => { for (let x = -890; x < 900; x += 30) { const h = 150 + 40 * Math.sin(x / 37); ink(g, 3, q => { q.moveTo(x, 0); q.quadraticCurveTo(x + 6, -h * .5, x + 10, -h); }, C3.leaf); const ear = q => q.ellipse(x + 12, -h - 18, 9, 26, .2, 0, 7); fill(g, COL.yellow, ear); within(g, ear, () => { for (let y = -h - 36; y < -h; y += 8) cutLine(g, 1.2, q => { q.moveTo(x + 6, y); q.lineTo(x + 18, y + 3); }); }); ink(g, 1.2, ear); } }, { ss: 1.2, seed: 130 });
  return P;
}
