// Episode 2 set pieces: diya on a lotus stand (the soul), sword, fire tongues, water strip, wind clouds, garments on a peg
import { piece, fill, cut, cutLine, ink, within, smooth, poly, lattice, coin, cloud, beadLine, beads, plum, meander, flameTongue, cutTaper, waves, DYE } from './carve.js';
import { COL } from './puppets.js';

export function buildEp2() {
  const diya = piece([-140, -230, 140, 40], g => {
    const b = q => smooth(q, [[-120, -30], [-80, 16], [0, 30], [80, 16], [120, -30], [136, -44], [70, -38], [0, -28], [-70, -38]]);
    fill(g, '#9a5a2c', b); within(g, b, () => { for (let x = -80; x <= 80; x += 32) coin(g, x, -4, 8); meander(g, -110, 18, 110, 5, 1.6); }); ink(g, 2.4, b);
    const fl = q => { q.moveTo(-22, -40); q.quadraticCurveTo(-30, -120, 0, -210); q.quadraticCurveTo(30, -120, 22, -40); q.closePath(); };
    fill(g, '#e8741c', fl); fill(g, '#f5c542', q => { q.moveTo(-11, -46); q.quadraticCurveTo(-15, -110, 0, -160); q.quadraticCurveTo(15, -110, 11, -46); q.closePath(); });
    cut(g, q => q.ellipse(0, -84, 6, 22, 0, 0, 7)); ink(g, 2, fl, '#8a4a10');
  }, { ss: 2, seed: 81 });
  const stand = piece([-220, -10, 220, 420], g => {
    // lotus pedestal
    for (const [n, r, y, col] of [[7, 200, 90, COL.lotus || '#c4405e'], [5, 140, 70, '#d8607a']]) for (let k = 0; k < n; k++) {
      const x = -r + (k + .5) * 2 * r / n, w = r / n * 1.2;
      const p = q => smooth(q, [[x - w, y + 10], [x - w * .8, y - 50], [x, y - 90], [x + w * .8, y - 50], [x + w, y + 10]]);
      fill(g, col, p); cutLine(g, 2, q => { q.moveTo(x, y - 70); q.lineTo(x, y); }); ink(g, 2, p);
    }
    const st = q => smooth(q, [[-40, 100], [40, 100], [26, 200], [30, 360], [90, 410], [-90, 410], [-30, 360], [-26, 200]]);
    fill(g, COL.gold, st); within(g, st, () => { for (let y = 140; y < 360; y += 40) coin(g, 0, y, 8); }); ink(g, 2.2, st);
  }, { ss: 1.8, seed: 82 });
  const sword = piece([-80, -70, 340, 40], g => {
    const bl = q => smooth(q, [[0, -8], [120, -18], [240, -40], [320, -60], [300, -36], [230, -14], [120, 8], [0, 10]]);
    fill(g, '#cfc6b0', bl); within(g, bl, () => { cutLine(g, 2, q => { q.moveTo(10, 0); q.quadraticCurveTo(160, -10, 300, -50); }); }); ink(g, 2.4, bl);
    const guard = q => poly(q, [[-6, -34], [8, -34], [8, 34], [-6, 34]]);
    fill(g, COL.gold, guard); ink(g, 1.6, guard);
    const hilt = q => smooth(q, [[-70, -10], [-6, -12], [-6, 12], [-70, 10], [-78, 0]]);
    fill(g, COL.red, hilt); within(g, hilt, () => beadLine(g, -64, 0, -12, 0, 2, 9)); ink(g, 1.6, hilt);
  }, { ss: 2, seed: 83 });
  const fire = [0, 1, 2].map(k => piece([-70, -230, 70, 10], g => {
    const h = 200 - k * 30, w = 90 - k * 10, d = k % 2 ? 1 : -1;
    const f = q => flameTongue(q, h, w, d);
    fill(g, COL.red, f);
    within(g, f, () => { const f2 = q => { q.save?.(); flameTongue(q, h * .72, w * .6, -d); }; g.save(); g.translate(0, -6); fill(g, '#d9541c', q => flameTongue(q, h * .78, w * .64, -d)); fill(g, '#dc9d1e', q => flameTongue(q, h * .52, w * .38, d)); g.restore(); cutTaper(g, [[0, -10], [d * 6, -h * .4], [d * 2, -h * .7]], 7); });
    ink(g, 2.2, f);
  }, { ss: 2, seed: 84 + k }));
  const water = piece([-700, -70, 700, 70], g => {
    const w = q => { const pts = []; for (let x = -700; x <= 700; x += 20) pts.push([x, -50 + 10 * Math.sin(x / 40)]); for (let x = 700; x >= -700; x -= 20) pts.push([x, 50 + 8 * Math.sin(x / 55 + 1)]); smooth(q, pts); };
    fill(g, COL.indigo, w); within(g, w, () => { waves(g, -700, -40, 700, 50, 14, 3.2); }); ink(g, 2.4, w);
  }, { ss: 1.6, seed: 87 });
  const wind = piece([-140, -80, 140, 80], g => {
    const c = q => smooth(q, [[-130, 30], [-110, -20], [-60, -60], [0, -40], [50, -70], [110, -40], [130, 20], [60, 50], [-40, 56]]);
    fill(g, '#8fb9c9', c); within(g, c, () => { cloud(g, -50, 0, 26, 0, 3, 1); cloud(g, 40, -6, 22, 2, 3, -1); }); ink(g, 2.2, c);
  }, { ss: 2, seed: 88 });
  const garment = (old) => piece([-170, -20, 170, 420], g => {
    const gm = q => smooth(q, [[-150, 10], [150, 10], [140, 120], [120, 400], [-120, 400], [-140, 120]]);
    fill(g, old ? '#b9a27a' : COL.saffron, gm);
    within(g, gm, () => {
      g.fillStyle = old ? '#8a7454' : COL.red; g.fillRect(-170, 360, 340, 40); g.fillRect(-20, 10, 40, 390);
      if (old) { cutTaper(g, [[-90, 160], [-70, 220], [-84, 280]], 16); cutTaper(g, [[60, 300], [90, 330], [80, 380]], 14); cutTaper(g, [[100, 60], [80, 110]], 10); }
      else { for (let y = 60; y < 340; y += 50) for (let x = -100; x <= 100; x += 66) plum(g, x, y, 6); meander(g, -150, 392, 150, 6, 2); for (let y = 30; y < 360; y += 26) coin(g, 0, y, 6); }
    });
    ink(g, 2.4, gm);
  }, { ss: 1.6, seed: old ? 89 : 90 });
  const pegBar = piece([-260, -30, 260, 30], g => {
    const b = q => poly(q, [[-250, -14], [250, -14], [250, 14], [-250, 14]]);
    fill(g, DYE.brown, b); within(g, b, () => meander(g, -240, 6, 240, 5, 1.6)); ink(g, 2, b);
    for (const x of [-250, 250]) { fill(g, COL.gold, q => q.arc(x, 0, 20, 0, 7)); cloud(g, x, 0, 12, 0, 1.8); ink(g, 1.6, q => q.arc(x, 0, 20, 0, 7)); }
  }, { ss: 2, seed: 91 });
  return { diya, stand, sword, fire, water, wind, oldG: garment(true), newG: garment(false), pegBar };
}
