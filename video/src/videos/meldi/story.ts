// Shared story machinery for every Meldi Maa episode: timeline (from the shadow-puppet build's narration, so each
// episode's mix.wav lines up frame for frame), shots, camera keys with smootherstep glides + creep, kicks, DOF.
// Each episode (eps/epNN.ts) builds an Episode from its tl/epNN.json with makeEpisode().
import type { Stage } from "./kit";

export const FPS = 30;
export const D0 = 0; // ground level (build.ts helpers expect it)
export type V3 = [number, number, number];
export type Light = "day" | "golden" | "night";

// ---------------- easing ----------------
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const t = clamp01(x); return t * t * t * (t * (t * 6 - 15) + 10); };
export const ease = (f: number, a: number, b: number) => smooth((f - a) / Math.max(1, b - a));
export const L3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const popK = (f: number, at: number) => { const t = Math.max(0, Math.min(1, (f - at + 2) / 10)); return t <= 0 ? 0 : t * (1.25 - 0.25 * t); };

// ---------------- places in the world (village.ts builds them) ----------------
export const SHRINE: V3 = [0, 0, -6];
export const FIELD_SHRINE: V3 = [26, 0, -2];
export const NEEM: V3 = [-8, 0, -10];
export const PEAK: V3 = [-150, 0, -40];      // rocky hill with the Shiva linga under a banyan (tapas)
export const HEAVEN: V3 = [60, 90, 160];     // cloud island with the golden palace of the devas
export const PLAIN: V3 = [-90, 0, 120];      // open battle plain
export const CARCASS: V3 = [-70, 0, 40];     // thorny babool + the cow skeleton
export const TEMPLE: V3 = [140, 0, -170];    // Amrat Bapa Meldi Dham (front gate faces +z, on the road)
export const ROAD_Z = -140;                  // Mahudha-Dakor road runs along x at this z
export const PACHEDI: V3 = [13, 0, -2];      // Mata-ni-pachedi on its frame (set "pachedi")
export const PACHEDI_YAW = -0.5;
/** point in front of the pachedi: lx along the cloth (right +), lz out of it */
export const atCloth = (lx: number, lz: number): [number, number] => [PACHEDI[0] + lx * Math.cos(PACHEDI_YAW) + lz * Math.sin(PACHEDI_YAW), PACHEDI[2] - lx * Math.sin(PACHEDI_YAW) + lz * Math.cos(PACHEDI_YAW)];
export const MAP: V3 = [-400, 0, -400];      // painted map of Gujarat on a big table
// Season 2 sets (radius ~540 between the horizon hills)
export const VAV: V3 = [382, 0, 382];        // Jasalpur stepwell on a raised stone plinth (top at VAV_H); steps run down toward -z
export const VAV_H = 3.2;
export const PALACE: V3 = [-382, 0, 382];    // seven-storey palace at Kadi (front +z); "ruin" shares the spot
export const RAJ: V3 = [382, 0, -382];       // Rajasthan: sand, dunes, a rocky hill with a chhatri on top
export const RAJ_TOP: V3 = [382, 6.2, -394]; // chhatri floor on the hill
export const SANCTUM: V3 = [140, 0, 522];    // garbhagriha interior: niche on the back wall (-z), open front (+z)
export const SLOPE: V3 = [-140, 0, 522];     // dirt ramp: y = 2.4 at x-20 down to 0 at x+20 (Hathi Tembo)
export const slopeY = (x: number) => 2.4 * Math.max(0, Math.min(1, (SLOPE[0] + 20 - x) / 40));
export const MARIDA: V3 = [-522, 0, 140];    // Rajrajeshwari Meldi temple, Marida (front +z)

/** point on a circle around c (deg 0 = +z side), at height y */
export const around = (c: V3, r: number, y: number, deg: number): V3 => [c[0] + r * Math.sin((deg * Math.PI) / 180), y, c[2] + r * Math.cos((deg * Math.PI) / 180)];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ---------------- types ----------------
export type CamKey = { f: number; pos: V3; look: V3; fov: number; roll?: number };
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
/** camera key at fraction u of the shot (0 = first frame, 1 = last frame) */
export type UKey = { u?: number; f?: number; pos: V3; look: V3; fov: number; roll?: number };
export const K = (u: number, pos: V3, look: V3, fov = 40, roll = 0): UKey => ({ u, pos, look, fov, roll });
/** key at an absolute frame */
export const KF = (f: number, pos: V3, look: V3, fov = 40, roll = 0): UKey => ({ f, pos, look, fov, roll });
export type Dof = { cInf: number; focus?: (f: number) => V3 };
export type ShotDef = { id: number; a: number; b: number; light: Light; name: string; sunAz?: number; sunEl?: number; sets?: string[] };
export type ShotSpec = { light: Light; name: string; sunAz?: number; sunEl?: number; cams: UKey[]; dof?: number | Dof | ((f: number) => Dof); sets?: string[];
  /** override the start frame (default: from the shadow timeline) */ at?: number };
export type Line = { id: string; s: string; v: string; a: number; b: number; text: string; beats: number[]; verse: boolean };
export type TLJson = { n: number; title: string; next: string | null; plaque: string[]; dur: number;
  lines: { id: string; s: string; v: string; t: number; d: number; text: string; beats: number[]; verse: boolean }[];
  shots: { t: number; d: number; s: string; v: string }[] };
export type Ctx = { f: number; a: number; b: number; u: number; line: (id: string) => Line; beat: (id: string, k: number) => number };

export type Episode = {
  n: number; total: number; lines: Line[]; shots: ShotDef[]; xfade: [number, number][]; flash: number;
  title: { a: number; b: number; top: string; rows: string[] };
  end: { a: number; rows: string[]; sub?: string; jay: string; jayAt: number };
  camAt: (id: number, f: number) => Cam; dofAt: (f: number) => Dof; stage: (id: number, f: number) => Stage;
  layersAt: (f: number) => { id: number; alpha: number }[]; shotAt: (f: number) => ShotDef; subsSkip: string[]; audio: string;
  sets: string[];
};

const GU = ["૦", "૧", "૨", "૩", "૪", "૫", "૬", "૭", "૮", "૯"];
export const guNum = (n: number) => String(n).split("").map((d) => GU[+d]).join("");
/** split a title into 1-2 balanced rows at a space */
export const rows2 = (t: string) => {
  const w = t.split(" ");
  if (w.length < 2 || t.length < 12) return [t];
  let best = 1, bd = 1e9;
  for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(" ").length - w.slice(i).join(" ").length); if (d < bd) { bd = d; best = i; } }
  return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
};

export type EpSpec = {
  tl: TLJson;
  /** one spec per shadow shot (same order), or fewer if `at` is given everywhere */
  shots: ShotSpec[];
  kicks?: [number, number][];
  stage: (id: number, c: Ctx) => Stage;
  /** extra crossfades [start frame, length]; light changes get 12 f automatically */
  xfade?: [number, number][];
  endRows?: string[]; endSub?: string; jay?: string;
  title?: { a: number; b: number }; endAt?: number; jayAt?: number; flash?: number;
};

export const makeEpisode = (S: EpSpec): Episode => {
  const tl = S.tl, total = Math.round(tl.dur * FPS);
  const lines: Line[] = tl.lines.map((l) => ({ id: l.id, s: l.s, v: l.v, a: Math.round(l.t * FPS), b: Math.round((l.t + l.d) * FPS), text: l.text, beats: l.beats, verse: l.verse }));
  const line = (id: string) => lines.find((l) => l.id === id)!;
  const beat = (id: string, k: number) => { const l = line(id); return Math.round(l.a + (l.b - l.a) * k); };
  const starts = S.shots.map((s, i) => s.at ?? Math.round(tl.shots[i].t * FPS));
  starts[0] = 0;
  const shots: ShotDef[] = S.shots.map((s, i) => ({ id: i + 1, a: starts[i], b: i + 1 < starts.length ? starts[i + 1] : total, light: s.light, name: s.name, sunAz: s.sunAz, sunEl: s.sunEl, sets: s.sets }));
  const cams: Record<number, CamKey[]> = {};
  S.shots.forEach((s, i) => { const sh = shots[i], len = sh.b - 1 - sh.a; cams[i + 1] = s.cams.map((k) => ({ f: k.f ?? sh.a + Math.round((k.u ?? 0) * len), pos: k.pos, look: k.look, fov: k.fov, roll: k.roll })); });
  const kicks = S.kicks ?? [];
  const xfade: [number, number][] = [...(S.xfade ?? [])];
  for (let i = 1; i < shots.length; i++) if (shots[i].light !== shots[i - 1].light && !xfade.some(([c]) => c === shots[i].a)) xfade.push([shots[i].a, 12]);
  const shotAt = (f: number) => shots.find((s) => f >= s.a && f < s.b) ?? shots[shots.length - 1];
  const camAt = (id: number, f: number): Cam => {
    const ks = cams[id];
    let i = 0;
    while (i < ks.length - 1 && f >= ks[i + 1].f) i++;
    const a = ks[i], b = ks[Math.min(i + 1, ks.length - 1)];
    const k = b === a ? 0 : smooth((f - a.f) / Math.max(1, b.f - a.f));
    let pos = L3(a.pos, b.pos, k);
    const look = L3(a.look, b.look, k);
    const fov = a.fov + (b.fov - a.fov) * k;
    for (const [kf, s] of kicks) if (f >= kf && f < kf + 7) {
      const d = s * (1 - (f - kf) / 7) * ((f - kf) % 2 ? -1 : 1);
      pos = [pos[0] + d, pos[1] + d * 0.6, pos[2]];
    }
    return { pos, look, fov, roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * k };
  };
  const dofAt = (f: number): Dof => {
    const s = shotAt(f), d = S.shots[s.id - 1].dof;
    return d === undefined ? { cInf: 8 } : typeof d === "number" ? { cInf: d } : typeof d === "function" ? d(f) : d;
  };
  const layersAt = (f: number) => {
    const s = shotAt(f);
    for (const [c, n] of xfade) if (f >= c && f < c + n) {
      const prev = shots.find((x) => x.b === c)!;
      return [{ id: prev.id, alpha: 1 }, { id: s.id, alpha: (f - c + 1) / (n + 1) }];
    }
    return [{ id: s.id, alpha: 1 }];
  };
  const tsh = shots.find((s) => s.name === "title") ?? shots[1];
  const last = lines[lines.length - 1];
  const endA = S.endAt ?? shots[shots.length - 1].a + 8;
  const sets = [...new Set(S.shots.flatMap((s) => s.sets ?? []))];
  return {
    n: tl.n, total, lines, shots, xfade, flash: S.flash ?? tsh.a - 3,
    title: { a: S.title?.a ?? tsh.a, b: S.title?.b ?? tsh.b - 2, top: `મેલડી મા ની કથા · ભાગ ${guNum(tl.n)}`, rows: rows2(tl.title) },
    end: { a: endA, rows: S.endRows ?? (tl.next ? rows2(tl.next) : []), sub: S.endSub ?? (tl.next ? `ભાગ ${guNum(tl.n + 1)}` : undefined), jay: S.jay ?? "જય મા મેલડી", jayAt: S.jayAt ?? Math.max(endA + 20, Math.round(last.a + (last.b - last.a) * 0.62)) },
    camAt, dofAt, layersAt, shotAt, subsSkip: [last.id], audio: `meldi/ep${String(tl.n).padStart(2, "0")}/mix.wav`, sets,
    stage: (id, f) => { const sh = shots[id - 1]; return S.stage(id, { f, a: sh.a, b: sh.b, u: (f - sh.a) / Math.max(1, sh.b - sh.a - 1), line, beat }); },
  };
};
