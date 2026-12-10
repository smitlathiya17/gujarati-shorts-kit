// Crayon World for Gujarati kids' stories (gujarati-shorts-kit): a child's crayon drawing of a 3D village world, redrawn 12 times a second.
// Engine (engine/*) from Lemo-Opuscar's Crayon World 3D style by 2nd1st (MIT). This file builds one world with an area for every
// scene in the shared vocabulary (../common.js), moves the camera through the area of each shot, and writes the Gujarati text in crayon.
import * as THREE from 'three';
import { makeComp } from './engine/gl.js';
import * as C from './engine/crayon.js';
import { makeNPR, snap, shapes, silhouette, region, mesh, REG, REGM, RW, RH } from './engine/npr.js';
import { clamp, lerp, seg, eo, eio, hash } from '../lib.js';
import { loadEpisode, loadFonts, balance, fitSize, endLines } from '../common.js';

const W = 1080, H = 1920;
// The crayon box
const P = { line: '#2c2f6b', sky: '#8cc3e8', white: '#ffffff', grass: '#6cb24a', olive: '#8a8f3a', lemon: '#f2d43a', caramel: '#d9932f', earth: '#8a5a35',
  brick: '#c8452f', rose: '#ec8a9a', cream: '#f6e6c4', saffron: '#f08a24', indigo: '#3b3f8c', night: '#26306b', purple: '#8e5cb5', teal: '#2f9e8f', gold: '#e8b43a' };
const PAPER = [0.957, 0.937, 0.890];

// ───────── regions: one drawing recipe each (grp: bg = world, ch = people, drawn on top with the world knocked out behind them)
const R = {
  sky: region({ col: P.sky, p: .45, ang: .12, gap: 14, w: 14, ow: 0, cross: 1 }),
  night: region({ col: P.night, p: .92, ang: .2, gap: 9, w: 12, ow: 0, cross: 1 }),
  cloud: region({ col: P.white, p: 0, nofill: 1, ow: 7 }),
  ground: region({ col: P.grass, p: .5, ang: .08, gap: 13, w: 13, ow: 0 }),
  sand: region({ col: P.caramel, p: .42, ang: .1, gap: 12, w: 13, ow: 0 }),
  hill: region({ col: P.grass, p: .72, ang: .2, gap: 11, w: 13, ow: 8, shade: 1 }),
  far: region({ col: P.olive, p: .6, ang: .3, gap: 12, w: 13, ow: 7 }),
  path: region({ col: P.caramel, p: .55, ang: .05, gap: 11, w: 12, ow: 6 }),
  crop: region({ col: P.lemon, p: .8, ang: 1.35, gap: 9, w: 11, ow: 6, shade: 1 }),
  wall: region({ col: P.white, p: .3, ang: 1.45, gap: 11, w: 12, ow: 8, shade: 1 }),
  wallY: region({ col: P.cream, p: .6, ang: 1.45, gap: 11, w: 12, ow: 8, shade: 1 }),
  roof: region({ col: P.brick, p: .85, ang: .55, gap: 9, w: 11, ow: 8, shade: 1 }),
  door: region({ col: P.earth, p: .9, ang: 1.5, gap: 8, w: 10, ow: 7 }),
  win: region({ col: P.sky, p: .75, ang: .8, gap: 8, w: 10, ow: 7 }),
  trunk: region({ col: P.earth, p: .9, ang: 1.5, gap: 8, w: 10, ow: 8 }),
  crown: region({ col: P.olive, p: .82, ang: .9, gap: 10, w: 12, ow: 8, shade: 1 }),
  crown2: region({ col: P.grass, p: .8, ang: .7, gap: 10, w: 12, ow: 8, shade: 1 }),
  shikhara: region({ col: P.saffron, p: .85, ang: .4, gap: 8, w: 10, ow: 8, shade: 1 }),
  flag: region({ col: P.saffron, p: .95, ang: .3, gap: 6, w: 8, ow: 6 }),
  flag2: region({ col: P.brick, p: .95, ang: -.3, gap: 6, w: 8, ow: 6 }),
  pole: region({ col: P.earth, p: .9, ang: 1.5, gap: 5, w: 6, ow: 4 }),
  stone: region({ col: P.white, p: .25, ang: .3, gap: 10, w: 11, ow: 7, shade: 1 }),
  gold: region({ col: P.gold, p: .9, ang: .6, gap: 7, w: 9, ow: 7, shade: 1 }),
  halo: region({ col: P.lemon, p: .55, ang: .2, gap: 9, w: 11, ow: 6 }),
  sun: region({ col: P.lemon, p: .9, ang: .2, gap: 8, w: 10, ow: 7 }),
  moon: region({ col: P.cream, p: .9, ang: .2, gap: 8, w: 10, ow: 6 }),
  flame: region({ col: P.saffron, p: .98, ang: 1.2, gap: 4, w: 6, ow: 4 }),
  clay: region({ col: P.caramel, p: .9, ang: .5, gap: 6, w: 8, ow: 6, shade: 1 }),
  petal: region({ col: P.rose, p: .9, ang: .5, gap: 6, w: 8, ow: 6, shade: 1 }),
  water: region({ col: P.teal, p: .6, ang: .05, gap: 10, w: 12, ow: 6 }),
  dust: region({ col: P.cream, p: .5, ang: .3, gap: 9, w: 11, ow: 5 }),
  // people (ch group): skin, hair and a few cloth colours
  skin: region({ col: '#e9c08f', p: .75, ang: .5, gap: 7, w: 9, ow: 9, grp: 'ch' }),
  skin2: region({ col: '#c99464', p: .8, ang: .5, gap: 7, w: 9, ow: 9, grp: 'ch' }),
  hair: region({ col: P.line, p: .9, ang: 1.0, gap: 6, w: 8, ow: 8, grp: 'ch' }),
  white: region({ col: P.white, p: .25, ang: 1.0, gap: 7, w: 9, ow: 9, grp: 'ch', shade: 1 }),
  ...Object.fromEntries(['brick', 'rose', 'sky', 'lemon', 'grass', 'saffron', 'purple', 'teal', 'indigo', 'cream', 'gold'].map(k =>
    ['c_' + k, region({ col: P[k], p: .85, ang: .7, gap: 7, w: 9, ow: 9, grp: 'ch', shade: 1 })])),
};
const CLOTH = ['c_brick', 'c_sky', 'c_lemon', 'c_grass', 'c_rose', 'c_saffron', 'c_purple', 'c_teal'];

let comp, N, scene, cam, LY, D, EP;
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
const sph = (r, ...a) => new THREE.SphereGeometry(r, 24, 16, ...a);
const put = (m, x, y, z, parent = scene) => { m.position.set(x, y, z); parent.add(m); return m; };
const grp = (x, y, z, parent = scene) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

// ───────── builders
function house(x, z, ry, o = {}, parent = scene) {
  const w = o.w ?? 4, d = o.d ?? 3.2, h = o.h ?? 2.4, g = grp(x, 0, z, parent); g.rotation.y = ry;
  put(mesh(box(w, h, d), o.wall ?? R.wall), 0, h / 2, 0, g);
  const roof = grp(0, h + .5, 0, g), r = put(mesh(new THREE.CylinderGeometry(1, 1, w + .5, 3, 1), o.roof ?? R.roof), 0, 0, 0, roof);
  r.rotation.z = Math.PI / 2; r.rotation.x = -Math.PI / 2; r.scale.set(1.1, 1, d / 1.6);
  put(mesh(box(.85, 1.6, .06), R.door), -w * .18, .8, d / 2 + .02, g);
  put(mesh(box(.75, .65, .06), R.win), w * .22, 1.45, d / 2 + .02, g);
  return g;
}
function tree(x, z, s = 1, reg = R.crown, parent = scene) {
  put(mesh(cyl(.16 * s, .24 * s, 2.6 * s, 10), R.trunk), x, 1.3 * s, z, parent);
  for (const [dx, dy, dz, r] of [[0, 3.1, 0, 1.25], [-.85, 2.6, .2, .9], [.9, 2.7, -.1, .95], [.1, 3.9, -.2, .9]]) put(mesh(sph(r * s), reg), x + dx * s, dy * s, z + dz * s, parent);
}
function hills(x, z) { for (const [dx, dz, r, h, reg] of [[-30, -60, 30, 12, R.far], [12, -70, 36, 16, R.far], [40, -55, 28, 10, R.far], [-8, -40, 18, 6, R.hill]]) { const m = put(mesh(sph(1), reg), x + dx, -1.5, z + dz); m.scale.set(r, h, r * .6); } }
function clouds(x) { for (const [dx, y, z, k] of [[-14, 24, -70, 5], [10, 30, -80, 6], [26, 20, -60, 4]]) { const g = grp(x + dx, y, z); (clouds.all ||= []).push([g, x + dx]); for (let i = 0; i < 4; i++) put(mesh(sph(k * (1 - .15 * (i % 2))), R.cloud), (i - 1.5) * k * 1.1, (i % 2) * k * .45, 0, g); } }
function flagOn(x, y, z, h = 2, reg = R.flag, parent = scene) {
  put(mesh(cyl(.04, .04, h, 6), R.pole), x, y + h / 2, z, parent);
  const f = grp(x, y + h - .35, z, parent), m = put(mesh(new THREE.CylinderGeometry(.42, .42, .04, 3), reg), .38, 0, 0, f); m.rotation.x = Math.PI / 2; m.rotation.y = Math.PI / 2;
  (flagOn.all ||= []).push(f); return f;
}
function diya(x, y, z, s = 1, parent = scene) {
  const b = put(mesh(sph(.16 * s, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), R.clay), x, y + .16 * s, z, parent); b.scale.set(1.3, .8, 1);
  const f = put(mesh(sph(.09 * s), R.flame), x, y + .3 * s, z, parent); f.scale.set(.7, 1.6, .7); (diya.all ||= []).push(f); return f;
}
// A bean person: body, head, arms; o.cloth / o.skin / o.hat ('turban' | 'crown' | 'odhni' | 'hair' | 'beard'), o.seated, o.s (scale)
function person(x, z, o = {}, parent = scene) {
  const s = o.s ?? 1, g = grp(x, 0, z, parent); g.rotation.y = o.ry ?? 0;
  const cloth = R[o.cloth ?? CLOTH[Math.floor(hash(x * 3.1 + z) * CLOTH.length)]], skin = R[o.skin ?? 'skin'];
  const sy = o.seated ? .55 : 1;
  const body = put(mesh(cyl(.26 * s, .38 * s, 1.1 * s * sy + .2, 16), cloth), 0, (.55 * s * sy + .1), 0, g);
  if (o.seated) { const lap = put(mesh(cyl(.45 * s, .5 * s, .25 * s, 16), cloth), 0, .12 * s, .1 * s, g); lap.scale.set(1, 1, .8); }
  const up = grp(0, (1.1 * sy + .2) * s, 0, g);
  const head = put(mesh(sph(.3 * s), skin), 0, .32 * s, 0, up);
  const hat = o.hat ?? 'hair';
  if (hat === 'turban') { const t = put(mesh(sph(.33 * s), R[o.hatCol ?? 'c_saffron']), 0, .45 * s, -.02 * s, up); t.scale.set(1.05, .6, 1.05); }
  if (hat === 'hair' || hat === 'odhni') { const h = put(mesh(sph(.315 * s, 0, Math.PI * 2, 0, Math.PI * .5), hat === 'odhni' ? cloth : R.hair), 0, .34 * s, -.02 * s, up); h.scale.set(1, .9, 1); }
  if (hat === 'crown') { put(mesh(cyl(.18 * s, .26 * s, .34 * s, 8), R.c_gold), 0, .7 * s, 0, up); }
  if (hat === 'beard') { put(mesh(sph(.315 * s, 0, Math.PI * 2, 0, Math.PI * .5), R.white), 0, .34 * s, -.02 * s, up); const b = put(mesh(sph(.13 * s), R.white), 0, -.2 * s, .2 * s, up); b.scale.set(1.2, 1.1, .6); }
  const arms = [-1, 1].map(k => { const a = grp(k * .3 * s, -.12 * s, 0, up); put(mesh(cyl(.07 * s, .08 * s, .7 * s, 8), cloth), 0, -.35 * s, 0, a); put(mesh(sph(.09 * s), skin), 0, -.72 * s, 0, a); a.rotation.z = k * .25; return a; });
  const P_ = { g, up, head, arms, s, seed: hash(x * 7.7 + z * 1.3) * 6.28, skinReg: skin };
  (person.all ||= []).push(P_); return P_;
}

// ───────── areas: one per scene, 80 units apart along x
const SC = ['title', 'village', 'field', 'temple', 'deity', 'people', 'king', 'journey', 'festival', 'night', 'battle', 'sage', 'theatre'];
const AX = Object.fromEntries(SC.map((k, i) => [k, i * 80]));
const A = {};   // per-area moving things

function build() {
  scene = new THREE.Scene();
  put(mesh(sph(2000), R.sky, THREE.BackSide), 0, 0, 0);
  put(mesh(box(4000, .02, 400), R.ground), 500, -.01, -100);
  for (const k of SC) { if (k !== 'night') { hills(AX[k], 0); clouds(AX[k]); } }

  // title + theatre: a hill with a tree and the sun, the words go in the sky
  for (const k of ['title', 'theatre']) { const x = AX[k]; const h = put(mesh(sph(1), R.hill), x + 2, -2, -8); h.scale.set(9, 4.2, 6); tree(x + 4, -7, .9); put(mesh(sph(2.2), R.sun), x - 6, 13, -40); }

  // village: houses, trees, a well, two villagers
  { const x = AX.village; [[-4.5, -5, .3], [1, -8, -.1], [5.5, -4, -.4], [-1, -14, .1]].forEach(([dx, z, r], i) => house(x + dx, z, r, i % 2 ? { wall: R.wallY } : {}));
    tree(x - 7, -9, 1.1); tree(x + 8, -10, 1, R.crown2);
    put(mesh(cyl(.8, .8, .9, 20), R.stone), x + 2.2, .45, -1.5); flagOn(x + 1, 3.4, -8, 1.6, R.flag2);
    A.village = [person(x - 1.2, 0, { hat: 'turban' }), person(x + .6, .3, { hat: 'odhni', cloth: 'c_rose', s: .9 })]; }

  // field: crop rows, a farmer, a small field shrine
  { const x = AX.field; for (let i = 0; i < 7; i++) put(mesh(box(12, .7, .5), R.crop), x, .35, -2 - i * 1.6);
    put(mesh(box(.9, .9, .9), R.wall), x + 4.5, .45, .8); put(mesh(cyl(0, .6, 1, 4), R.shikhara), x + 4.5, 1.4, .8); flagOn(x + 4.5, 1.8, .8, 1, R.flag);
    A.field = [person(x - 1, 1, { hat: 'turban', hatCol: 'c_lemon', cloth: 'white', skin: 'skin2' })]; }

  // temple: plinth, sanctum, shikhara, flag, lamps, a devotee
  { const x = AX.temple, z = -6; put(mesh(box(7, .6, 6), R.stone), x, .3, z); put(mesh(box(3.6, 3, 3.6), R.wall), x, 2.1, z);
    put(mesh(cyl(0, 2.3, 4.2, 8), R.shikhara), x, 5.7, z); put(mesh(sph(.4), R.gold), x, 7.9, z); flagOn(x, 8, z, 1.6, R.flag);
    put(mesh(box(1.2, 1.9, .06), R.door), x, 1.55, z + 1.82); for (const dx of [-2.6, 2.6]) { put(mesh(cyl(.25, .25, 2.6, 10), R.wallY), x + dx, 1.9, z + 2.4); }
    A.templeDiyas = [-1.5, -.5, .5, 1.5].map(dx => diya(x + dx, .6, z + 3.2, 1.2));
    A.temple = [person(x - .6, 0, { hat: 'odhni', cloth: 'c_brick', ry: Math.PI, s: .95 }), person(x + .7, .2, { hat: 'turban', ry: Math.PI })]; }

  // deity: halo, lotus, a four-armed goddess with a crown
  { const x = AX.deity, z = -3; const halo = put(mesh(cyl(1.9, 1.9, .05, 40), R.halo), x, 3.5, z - 1.4); halo.rotation.x = Math.PI / 2; A.halo = halo;
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, p = put(mesh(sph(.6), R.petal), x + Math.cos(a) * 1.1, .5, z + Math.sin(a) * .7); p.scale.set(1, .4, .6); }
    const d = person(x, z, { hat: 'crown', cloth: 'c_brick', s: 1.5, seated: true }); A.deity = [d];
    A.extraArms = [-1, 1].map(k => { const a = grp(k * .42 * 1.5, .05, 0, d.up); put(mesh(cyl(.09, .1, 1, 8), R.c_brick), 0, -.5, 0, a); put(mesh(sph(.13), R.skin), 0, -1.02, 0, a); a.rotation.z = k * 1.9; return a; });
    diya(x - 2, 0, z + 2, 1.4); diya(x + 2, 0, z + 2, 1.4); }

  // people: elder under a big tree with two children
  { const x = AX.people; tree(x + 1.5, -3, 1.6, R.crown2); house(x - 6, -9, .4);
    A.people = [person(x - .3, -.5, { hat: 'beard', cloth: 'white', seated: true, s: 1.1 }), person(x + 1.4, .8, { s: .7, cloth: 'c_sky', ry: -.6 }), person(x - 1.8, 1, { s: .65, hat: 'odhni', cloth: 'c_lemon', ry: .6 })]; }

  // king: palace with domes and a throne
  { const x = AX.king, z = -7; put(mesh(box(12, 4.5, 3), R.wallY), x, 2.25, z); for (const dx of [-4.5, 0, 4.5]) { put(mesh(sph(1.4 + (dx ? 0 : .6), 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), R.wall), x + dx, 4.5, z); flagOn(x + dx, dx ? 5.8 : 6.4, z, 1.2, dx ? R.flag2 : R.flag); }
    for (const dx of [-3, -1, 1, 3]) put(mesh(box(.9, 1.8, .06), R.door), x + dx * 1.4, 1.2, z + 1.52);
    put(mesh(box(2.2, 1.2, 1.4), R.gold), x + 1.5, .6, -1.5);
    A.king = [person(x + 1.5, -1.5, { hat: 'crown', cloth: 'c_purple', seated: true, s: 1.2 }), person(x - 1.2, .5, { hat: 'turban', ry: .7, s: .95 }), person(x - 2.1, -.4, { hat: 'turban', hatCol: 'c_brick', ry: .7, s: .9 })];
    A.king[0].g.position.y = 1.2; }

  // journey: a road through the hills, walkers in a row
  { const x = AX.journey; const p = put(mesh(box(3, .04, 60), R.path), x, .01, -20); p.rotation.y = .25; tree(x - 5, -6, .9); tree(x + 6, -14, 1.1, R.crown2);
    A.journey = [0, 1, 2, 3].map(i => person(x, 0, { hat: i % 2 ? 'odhni' : 'turban', s: .9, ry: Math.PI * .9 })); }

  // festival: garba around a lamp pot
  { const x = AX.festival; put(mesh(cyl(.06, .06, 1.6, 6), R.pole), x, .8, -4); const pot = put(mesh(sph(.5), R.clay), x, 1.9, -4); pot.scale.set(1, .9, 1); diya(x, 2.25, -4, 1.3);
    for (const [dx, k] of [[-4, R.flag], [-2, R.flag2], [0, R.flag], [2, R.flag2], [4, R.flag]]) { const f = put(mesh(new THREE.CylinderGeometry(.4, .4, .04, 3), k), x + dx, 4.6, -7); f.rotation.x = Math.PI / 2; f.rotation.z = Math.PI; }
    A.festival = Array.from({ length: 8 }, (_, i) => person(x, -4, { hat: i % 2 ? 'odhni' : 'turban', cloth: CLOTH[i % CLOTH.length], s: .9 })); }

  // night: dark sky wall, moon, a row of lamps by a house
  { const x = AX.night; put(mesh(box(44, 70, 1), R.night), x, 30, -30); put(mesh(sph(2), R.moon), x + 4, 14, -28);
    house(x - 1, -8, .1, { wall: R.wallY }); A.nightDiyas = Array.from({ length: 9 }, (_, i) => diya(x - 4 + i, 0, -3 + (i % 2) * .4, 1.3));
    A.night = [person(x + 2.4, -1, { hat: 'odhni', cloth: 'c_saffron', s: .9 })]; }

  // battle: two sides with flags, dust between them
  { const x = AX.battle; A.battleL = [0, 1, 2].map(i => person(x - 1.5 - i * .5, -i * 1.6, { hat: 'turban', hatCol: 'c_saffron', cloth: 'c_brick', ry: 1.2 }));
    A.battleR = [0, 1, 2].map(i => person(x + 1.5 + i * .5, -i * 1.6, { hat: 'turban', hatCol: 'c_indigo', cloth: 'c_indigo', ry: -1.2 }));
    flagOn(x - 2.6, 0, -4, 3, R.flag); flagOn(x + 2.6, 0, -4, 3, R.flag2);
    A.dust = [-1, 0, 1].map(i => { const d = put(mesh(sph(.55), R.dust), x + i * .6, .45, -1.5 + i * .3); d.scale.set(1.3, .7, 1); return d; }); }

  // sage: a hill, a banyan, a seated sage with a small halo, the sun
  { const x = AX.sage; const h = put(mesh(sph(1), R.hill), x, -3, -6); h.scale.set(7, 4, 5); tree(x + 3, -8, 1.3, R.crown2); put(mesh(sph(2.4), R.sun), x - 3, 10, -40);
    const hl = put(mesh(cyl(.8, .8, .04, 30), R.halo), x, 2.55, -2.3); hl.rotation.x = Math.PI / 2;
    A.sage = [person(x, -2, { hat: 'beard', cloth: 'c_saffron', seated: true, s: 1.1 })]; A.sage[0].g.position.y = .8; }
}

// ───────── poses (from the time only, so frames can render in any order)
function pose(t, s) {
  for (const [g, x0] of clouds.all) g.position.x = x0 + Math.sin(t * .05 + x0) * 3;
  for (const f of flagOn.all) f.rotation.y = .25 * Math.sin(t * 2.2 + f.position.x);
  for (const f of diya.all) { const k = 1 + .18 * Math.sin(t * 13 + f.position.x * 3); f.scale.set(.7 * k, 1.6 * (2 - k), .7 * k); }
  for (const p of person.all) { p.up.position.y = p.up.position.y; p.head.rotation.z = .06 * Math.sin(t * 1.3 + p.seed); p.arms.forEach((a, i) => { a.rotation.x = .1 * Math.sin(t * 1.6 + p.seed + i); }); }
  const u = seg(t, s.t0, s.t1), beats = D.beatsOf(s), hit = beats.some(b => t >= b && t < b + .6);
  if (s.scene === 'village' || s.scene === 'people' || s.scene === 'temple') { const L = A[s.scene] || []; L.forEach((p, i) => { p.arms[1].rotation.z = .25 + (i === 0 ? .6 + .3 * Math.sin(t * 2.4) : 0); }); }
  if (s.scene === 'temple') A.temple.forEach(p => { p.arms.forEach((a, k) => { a.rotation.z = (k ? -1 : 1) * -.5; a.rotation.x = -1.1; }); });
  if (s.scene === 'field') { const p = A.field[0]; p.g.position.x = AX.field - 3 + u * 4; p.g.rotation.y = Math.PI / 2; p.arms.forEach((a, k) => a.rotation.x = .6 * Math.sin(t * 5 + k * 3)); }
  if (s.scene === 'deity') { const up = hit ? 1 : 0; A.extraArms.forEach((a, k) => a.rotation.z = (k ? 1 : -1) * (1.9 + .2 * Math.sin(t * 1.2 + k)) ); A.deity[0].arms.forEach((a, k) => { a.rotation.z = (k ? -1 : 1) * (.9 + .5 * up); }); }
  if (s.scene === 'king') { const k0 = A.king[0]; k0.arms[1].rotation.z = -.3 - (hit ? 1.6 : 0); A.king.slice(1).forEach(p => { p.up.rotation.x = .35 + .1 * Math.sin(t * 2); }); }
  if (s.scene === 'journey') A.journey.forEach((p, i) => { const z = 2 - i * 1.6 - u * 9, x = AX.journey + Math.sin(z * .25) * .6 * 0 + (z - 2) * -.25; p.g.position.set(x, 0, z); p.g.rotation.y = Math.PI + .25; p.up.position.y = (1.3) * p.s + .05 * Math.abs(Math.sin(t * 6 + i)); p.arms.forEach((a, k) => a.rotation.x = .5 * Math.sin(t * 6 + i + k * 3)); });
  if (s.scene === 'festival') A.festival.forEach((p, i) => { const a = i / 8 * Math.PI * 2 + t * .6; p.g.position.set(AX.festival + Math.cos(a) * 3, 0, -4 + Math.sin(a) * 2.2); p.g.rotation.y = -a; p.arms.forEach((m, k) => { m.rotation.z = (k ? -1 : 1) * (1.2 + .5 * Math.sin(t * 5 + i)); }); p.up.position.y = 1.3 * p.s + .1 * Math.abs(Math.sin(t * 5 + i)); });
  if (s.scene === 'night') A.nightDiyas.forEach((f, i) => { const on = clamp((t - s.t0 - .3 - i * .25) / .3); f.visible = on > 0; });
  else if (A.nightDiyas) A.nightDiyas.forEach(f => f.visible = true);
  if (s.scene === 'battle') { const k = .6 * Math.sin(t * 2); A.battleL.forEach((p, i) => { p.g.position.x = AX.battle - 1.5 - i * .5 + k * .3; p.arms[1].rotation.z = -1.2 - .5 * Math.sin(t * 6 + i); }); A.battleR.forEach((p, i) => { p.g.position.x = AX.battle + 1.5 + i * .5 - k * .3; p.arms[0].rotation.z = 1.2 + .5 * Math.sin(t * 6 + i); }); A.dust.forEach((d, i) => { const q = 1 + .25 * Math.sin(t * 3 + i * 2); d.scale.set(1.3 * q, .7 * q, q); }); }
  if (s.scene === 'sage') { const p = A.sage[0]; p.arms.forEach((a, k) => { a.rotation.z = (k ? -1 : 1) * .7; a.rotation.x = -.9; }); p.up.rotation.x = .04 * Math.sin(t * .8); }
}

// ───────── cameras: [position, look] at the start and the end of the shot, relative to the area's centre
const CAMS = {
  title: [[0, 3, 13], [0, 7, -10], [0, 3.3, 11.5], [0, 7.4, -10], 50],
  theatre: [[0, 3, 12], [0, 6, -10], [0, 3.2, 10.5], [0, 6.4, -10], 50],
  village: [[1.5, 2.2, 10], [0, 1.6, -4], [-.5, 2.0, 7.5], [0, 1.5, -4], 50],
  field: [[-3, 2.2, 9], [0, 1.0, -2], [1, 2.0, 7.5], [0, 1.0, -2], 50],
  temple: [[0, 2.0, 9], [0, 3.6, -6], [0, 1.8, 6.5], [0, 3.8, -6], 52],
  deity: [[0, 2.6, 9], [0, 2.6, -3], [0, 2.6, 7.2], [0, 2.8, -3], 48],
  people: [[.6, 1.9, 8.5], [0, 1.2, 0], [-.2, 1.7, 7], [0, 1.2, 0], 50],
  king: [[-1, 2.2, 9], [0, 2.2, -3], [.5, 2.0, 7.4], [.5, 2.2, -3], 52],
  journey: [[1.5, 2.6, 8], [0, 1.4, -6], [1, 2.4, 6.5], [0, 1.2, -10], 50],
  festival: [[0, 3.0, 8], [0, 1.4, -4], [1, 2.6, 6.8], [0, 1.5, -4], 52],
  night: [[0, 2.2, 8], [0, 2.8, -6], [.4, 2.0, 6.5], [0, 2.9, -6], 52],
  battle: [[0, 2.2, 10], [0, 1.3, -2], [0, 2.0, 8.4], [0, 1.3, -2], 54],
  sage: [[0, 2.4, 8.5], [0, 2.4, -3], [0, 2.4, 6.6], [0, 2.6, -3], 50],
};
function camAt(t, s) {
  const c = CAMS[s.scene] || CAMS.village, ax = AX[s.scene] ?? AX.village, u = eio(seg(t, s.t0, s.t1));
  const pos = [0, 1, 2].map(i => lerp(c[0][i], c[2][i], u)), look = [0, 1, 2].map(i => lerp(c[1][i], c[3][i], u));
  cam.fov = c[4]; cam.updateProjectionMatrix(); cam.position.set(ax + pos[0], pos[1], pos[2]); cam.lookAt(ax + look[0], look[1], look[2]);
}

// ───────── faces: eyes, cheeks and a smile drawn on every visible head
function faces(L, S) {
  for (const p of person.all) {
    const head = p.head, pr = v => { const q = v.clone().applyMatrix4(head.matrixWorld).project(cam); return [(q.x * .5 + .5) * W, (.5 - q.y * .5) * H, q.z]; };
    const c = pr(new THREE.Vector3(0, 0, 0)), top = pr(new THREE.Vector3(0, .3 * p.s, 0)); if (c[2] > 1 || c[0] < -50 || c[0] > W + 50 || c[1] < -50 || c[1] > H + 50) continue;
    const r = Math.hypot(top[0] - c[0], top[1] - c[1]); if (r < 6) continue;
    const front = new THREE.Vector3(0, 0, 1).applyQuaternion(head.getWorldQuaternion(new THREE.Quaternion())), toCam = cam.position.clone().sub(head.getWorldPosition(new THREE.Vector3())).normalize();
    if (front.dot(toCam) < .25) continue;
    const e = (dx, dy) => pr(new THREE.Vector3(dx * p.s, dy * p.s, .27 * p.s));
    const seen = ([x, y]) => { const i = Math.floor(y / 2) * RW + Math.floor(x / 2); return x >= 0 && y >= 0 && x < W && y < H && S.id[i] === p.skinReg; };
    for (const k of [-1, 1]) {
      const ep = e(k * .1, .03); if (!seen(ep)) continue;
      C.dab(L, ep[0], ep[1], r * .09, { col: P.line, p: .97, seed: 31 + k, gap: 3, w: 4 });
      const ch = e(k * .15, -.07); C.dab(L, ch[0], ch[1], r * .1, { col: P.rose, p: .5, seed: 51 + k, sq: .7 });
    }
    const m = e(0, -.1); if (seen(m)) C.line(L, C.ellipse(m[0], m[1] - r * .03, r * .12, r * .06, 12, .4, Math.PI - .4), { col: P.line, w: Math.max(3, r * .035), p: .9, seed: 61 });
  }
}

// ───────── words: title, verse, end card and subtitles, written in crayon (Baloo Bhai 2), word by word
const FONT = 'Baloo Bhai 2';
let mg;   // a canvas for measuring
function block(L, lines, y, o) {
  mg.font = `${o.weight ?? 700} {px}px "${o.font ?? FONT}"`.replace('{px}', 10);
  const px = fitSize(mg, `${o.weight ?? 700} {px}px "${o.font ?? FONT}"`, lines, o.maxW ?? 920, o.size ?? 90, 30);
  if (o.patch) { const h = lines.length * px * 1.3 + px * .7, w = Math.min(W - 60, Math.max(...lines.map(l => { mg.font = `${o.weight ?? 700} ${px}px "${o.font ?? FONT}"`; return mg.measureText(l).width; })) + px * 1.4);
    C.fill(L, [C.smooth([[W / 2 - w / 2, y - px * 1.05], [W / 2 + w / 2, y - px * 1.1], [W / 2 + w / 2 + 6, y + h - px * 1.05], [W / 2 - w / 2 - 4, y + h - px], ], 6)], { col: o.patch, p: o.patchP ?? .9, ang: .1, gap: 7, w: 10, over: 4, seed: o.seed ?? 3 }); }
  lines.forEach((l, i) => C.text(L, l, W / 2, y + i * px * 1.3, { font: o.font ?? FONT, weight: o.weight ?? 700, size: px, col: o.col ?? P.line, reveal: o.reveal ?? 1, seed: (o.seed ?? 5) + i, words: true, boil: .3, p: 1 }));
  return y + lines.length * px * 1.3;
}
function words(L, t, s) {
  let any = false;
  const sub = qs.get('nosub') === '1' ? null : D.subs.find(x => t >= x.t0 && t < x.t1);
  if (s.scene === 'title' && t > s.t0 + .3) {
    const k = clamp((t - s.t0 - .3) / 1.0);
    let y = block(L, [EP.series], 420, { size: 96, weight: 800, col: P.brick, reveal: k, seed: 11 });
    y = block(L, [`${EP.partWord} ${EP.n}`], y + 30, { size: 64, col: P.line, reveal: clamp(k * 2 - .5), seed: 21 });
    block(L, [EP.title], y + 20, { size: 84, weight: 800, col: P.indigo, reveal: clamp(k * 2 - 1), seed: 31 });
    if (EP.tag) block(L, [`( ${EP.tag} )`], y + 150, { size: 44, col: P.earth, reveal: clamp(k * 2 - 1), seed: 41 });
    any = true;
  }
  if (s.verse && s.scene !== 'title' && s.scene !== 'theatre' && t > s.verse.t - .25) {
    const k = clamp((t - s.verse.t + .25) / .8), pl = EP.plaque.length ? EP.plaque : [EP.title];
    block(L, pl, 330, { size: 92, weight: 800, col: P.brick, reveal: k, patch: P.cream, patchP: .85 * k, seed: 51 }); any = true;
  }
  if (s.scene === 'theatre' && t > s.t0 + .5) {
    const k = clamp((t - s.t0 - .5) / 1.2), [a, b, c] = endLines(EP);
    let y = block(L, [a], 420, { size: 80, weight: 800, col: P.line, reveal: k, seed: 61 });
    y = block(L, [b], y + 20, { size: 92, weight: 800, col: P.brick, reveal: clamp(k * 1.5 - .3), seed: 71 });
    block(L, [c], y + 30, { size: 60, col: P.indigo, reveal: clamp(k * 2 - 1), seed: 81 }); any = true;
  }
  if (sub) {
    mg.font = `700 56px "${FONT}"`; const ls = balance(mg, sub.text, 940);
    block(L, ls, 1580 - (ls.length - 1) * 30, { size: 56, maxW: 940, col: P.line, patch: P.white, patchP: .95, seed: 91 + sub.id.length }); any = true;
  }
  return any;
}

// ───────── the page
const qs = new URLSearchParams(location.search);
const _v = new THREE.Vector3();
function anc(r) { const m = REGM[r]?.[0]; if (!m) return undefined; m.getWorldPosition(_v).project(cam); return [(_v.x * .5 + .5) * W, (.5 - _v.y * .5) * H]; }
function openLines(rings) {   // no outline along the frame edge
  const out = [];
  for (const r of rings) {
    let cur = []; const on = ([x, y]) => x > 3 && x < W - 3 && y > 3 && y < H - 3;
    for (const p of r) { if (on(p)) cur.push(p); else { if (cur.length > 3) out.push(cur); cur = []; } }
    if (cur.length > 3) out.push(cur);
    if (out.length && r.every(on)) { out.pop(); out.push([...r, r[0]]); }
  }
  return out;
}

export async function init() {
  D = await loadEpisode(k => SC.includes(k)); EP = D.ep;
  await loadFonts([`700 60px "${FONT}"`, `800 60px "${FONT}"`]);
  mg = document.createElement('canvas').getContext('2d');
  comp = makeComp(document.getElementById('gl'), W, H);
  N = makeNPR();
  cam = new THREE.PerspectiveCamera(50, W / H, .1, 3000);
  build();
  const L = () => C.layer();
  LY = { bg: [L(), L()], ch: [L(), L()], tx: L(), sil: document.createElement('canvas'), knock: L() };
  LY.sil.width = RW; LY.sil.height = RH;
  return D.DUR;
}

export function frame(t) {
  const step = Math.floor(t * 12 + 1e-6), tq = step / 12;   // 12 drawings a second
  C.BOIL.step = step; C.BOIL.amp = .8;
  const s = D.shotAt(t);
  pose(tq, s); camAt(tq, s);
  scene.updateMatrixWorld(true);
  const S = snap(N, scene, cam), SH = shapes(S);
  for (const k of ['bg', 'ch']) LY[k].forEach(C.clear); C.clear(LY.tx);
  const order = Object.keys(SH).map(Number).sort((a, b) => SH[b].n - SH[a].n);
  for (const r of order) {
    const g = REG[r], sh = SH[r]; if (!g || !sh.rings.length) continue;
    const [F, Ln] = LY[g.grp] || LY.bg, p = g.p * (1.05 - .25 * sh.shade), anchor = anc(r);
    if (!g.nofill) C.fill(F, sh.rings, { col: g.col, p, ang: g.ang, gap: g.gap, w: g.w, over: g.over, seed: r * 7.3, anchor, hand: 1, cross: g.cross, crossP: .55 });
    if (sh.dark.length) C.fill(F, sh.dark, { col: g.col, p: Math.min(1, g.p + .15), ang: g.ang + 1.1, gap: g.gap * .8, w: g.w * .9, over: 3, seed: r * 7.3 + 50, anchor });
    if (g.ow) openLines(sh.rings).forEach((l, i) => C.line(Ln, l, { col: g.col === P.night ? P.indigo : P.line, w: g.ow, p: .92, seed: r * 13 + i, closed: false, taper: .08 }));
  }
  faces(LY.ch[1], S);
  if (s.scene === 'night') for (let i = 0; i < 26; i++) { const x = hash(i * 3.1) * W, y = 80 + hash(i * 7.7) * 700; C.dab(LY.bg[1], x, y, 5 + 4 * hash(i), { col: P.lemon, p: .9, seed: i }); }
  comp.paperCam(0, 0, 1);
  comp.begin(PAPER, [0, 0]);
  const knock = regs => { const g = LY.knock.g; C.clear(LY.knock); g.imageSmoothingEnabled = true; g.drawImage(silhouette(S, regs, LY.sil), 0, 0, W, H); comp.knock(LY.knock.c, PAPER, [0, 0]); };
  comp.crayon(LY.bg[0].c, { goff: [0, 0] }); comp.crayon(LY.bg[1].c, { goff: [0, 0] });
  knock(new Set(REG.filter(g => g && g.grp === 'ch').map(g => g.id))); comp.crayon(LY.ch[0].c, { goff: [0, 0] }); comp.crayon(LY.ch[1].c, { goff: [0, 0] });
  if (words(LY.tx, tq, s)) comp.crayon(LY.tx.c, { goff: [0, 0] });
  const fade = Math.max(t < .3 ? 1 - t / .3 : 0, t > D.DUR - .8 ? (t - D.DUR + .8) / .8 : 0);
  comp.finish({ vig: .28 + .5 * fade, emb: .55, poff: [0, 0] });
}
