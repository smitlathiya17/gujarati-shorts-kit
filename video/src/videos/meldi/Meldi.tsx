// Meldi Maa, Part 1, in the cartoon-3D look: the bridge composer (ink -> lens blur -> bloom -> Neutral tone map ->
// grade, MSAA 4) over our village world, plus Gujarati subtitles, the title card, the end card and the narration mix.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, Audio, continueRender, delayRender, getInputProps, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "./ink";
import { LensBlur } from "./lensblur";
import { GradeEffect, GRADES, GRADE_STRENGTH, gradeFor } from "./grade";
import type { Episode } from "./story";

type PostToggles = { ink: boolean; lens: boolean; bloom: boolean; grade: boolean; subs: boolean };
const toggles = (): PostToggles => ({ ink: true, lens: true, bloom: true, grade: true, subs: true, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const Inner: React.FC<{ id: number; ep: Episode }> = ({ id, ep }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const world = useMemo(() => new World(ep), [ep]);
  const target = useMemo(() => new THREE.Vector3(), []);
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.day, GRADE_STRENGTH.day),
  }), [camera, scene]);
  useEffect(() => () => { (fx.ink as unknown as { dispose?: () => void }).dispose?.(); }, [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {on.ink ? <primitive object={fx.ink} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.pre} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.main} dispose={null} /> : null}
      {on.bloom ? <primitive object={fx.bloom} dispose={null} /> : null}
      <primitive object={fx.tone} dispose={null} />
      {on.grade ? <primitive object={fx.grade} dispose={null} /> : null}
    </EffectComposer>
  ), [fx, on]);
  const cam = camera as THREE.PerspectiveCamera;
  target.copy(world.update(id, f, cam, scene));
  noInkFallback(world.root);
  const d = ep.dofAt(f);
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.3, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = d.cInf;
  const light = ep.shots[id - 1].light;
  gradeFor(fx.grade, light === "day" ? "day" : "golden");
  return (<><primitive object={world.root} dispose={null} />{post}</>);
};

const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; alpha: number; ep: Episode }> = ({ id, alpha, ep }) => (
  <AbsoluteFill style={{ opacity: alpha }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.2, far: 1500 }}>
      <Inner id={id} ep={ep} />
    </ThreeCanvas>
  </AbsoluteFill>
);

// ---------------- text ----------------
const useFonts = () => {
  const [ok, setOk] = useState(false);
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    const fs = [new FontFace("Kumar One", `url(${staticFile("meldi/fonts/KumarOne-Regular.ttf")})`),
      new FontFace("Noto Serif Gujarati", `url(${staticFile("meldi/fonts/NotoSerifGujarati.ttf")})`, { weight: "100 900" })];
    Promise.all(fs.map((x) => x.load())).then((l) => { l.forEach((x) => document.fonts.add(x)); setOk(true); continueRender(h); });
  }, [h]);
  return ok;
};
/** each line split at its pauses (, … ? .), each piece shown for a share of the line's time by length */
const chunksOf = (ep: Episode) => ep.lines.filter((l) => !ep.subsSkip.includes(l.id)).flatMap((l) => {
  const parts = l.text.split(/(?<=[,…?.!])\s+/).filter(Boolean);
  const tot = parts.reduce((s, p) => s + p.length, 0);
  let acc = 0;
  return parts.map((p, i) => {
    const a = l.a + Math.round(((l.b - l.a) * acc) / tot) - 3; acc += p.length;
    const b = i === parts.length - 1 ? l.b + 12 : l.a + Math.round(((l.b - l.a) * acc) / tot) - 3;
    return { a, b, text: p };
  });
});
const STROKE = "0 0 6px #1a0f14, 0 3px 0 #1a0f14, 0 -2px 0 #1a0f14, 3px 0 0 #1a0f14, -3px 0 0 #1a0f14, 0 6px 18px rgba(0,0,0,.55)";
const Subs: React.FC<{ f: number; ep: Episode }> = ({ f, ep }) => {
  const chunks = useMemo(() => chunksOf(ep), [ep]);
  const c = chunks.find((x) => f >= x.a && f < x.b);
  if (!c) return null;
  const k = interpolate(f, [c.a, c.a + 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 330 }}>
      <div style={{ maxWidth: 940, textAlign: "center", fontFamily: "Noto Serif Gujarati", fontWeight: 700, fontSize: 62, lineHeight: 1.35, color: "#fff8e6",
        textShadow: STROKE, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>{c.text.replace(/[,.]$/, "")}</div>
    </AbsoluteFill>
  );
};
const gold = { color: "#ffd25e", textShadow: "0 0 8px #3a0d10, 0 5px 0 #3a0d10, 0 -3px 0 #3a0d10, 4px 0 0 #3a0d10, -4px 0 0 #3a0d10, 0 10px 30px rgba(0,0,0,.6)" };
const Title: React.FC<{ f: number; ep: Episode }> = ({ f, ep }) => {
  const { a, b, top, rows } = ep.title;
  if (f < a || f >= b) return null;
  const k = interpolate(f, [a, a + 16, b - 18, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = interpolate(f, [a, a + 18], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const big = rows.some((r) => r.length > 9) ? 96 : 112;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 230, opacity: k }}>
      <div style={{ fontFamily: "Noto Serif Gujarati", fontWeight: 700, fontSize: 48, color: "#fff8e6", textShadow: STROKE }}>{top}</div>
      {rows.map((r, i) => <div key={i} style={{ fontFamily: "Kumar One", fontSize: big, marginTop: i ? -10 : 14, transform: `scale(${s})`, ...gold }}>{r}</div>)}
    </AbsoluteFill>
  );
};
const End: React.FC<{ f: number; ep: Episode }> = ({ f, ep }) => {
  const { a, rows, sub, jay, jayAt } = ep.end;
  if (f < a) return null;
  const k = interpolate(f, [a, a + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const j = interpolate(f, [jayAt, jayAt + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 250 }}>
      {sub ? <div style={{ opacity: k, fontFamily: "Noto Serif Gujarati", fontWeight: 700, fontSize: 54, color: "#fff8e6", textShadow: STROKE }}>{sub}</div> : null}
      {rows.map((r, i) => <div key={i} style={{ opacity: k, fontFamily: "Kumar One", fontSize: rows.some((x) => x.length > 10) ? 88 : 104, marginTop: i ? -8 : 6, ...gold }}>{r}</div>)}
      {jay.split("\n").map((t, i) => <div key={i} style={{ opacity: j, fontFamily: "Kumar One", fontSize: 84, marginTop: i ? 0 : 30, color: "#ffe9b0", textShadow: STROKE }}>{t}</div>)}
    </AbsoluteFill>
  );
};

export const MeldiShort: React.FC<{ ep: Episode }> = ({ ep }) => {
  const f = useCurrentFrame();
  const FLASH_AT = ep.flash;
  const fonts = useFonts();
  const on = toggles();
  const flash = f >= FLASH_AT && f < FLASH_AT + 4 ? [1, 0.75, 0.45, 0.2][f - FLASH_AT] : 0;
  return (
    <AbsoluteFill style={{ background: "#1a1420" }}>
      {fonts ? ep.layersAt(f).map((l, i) => <ShotView key={i ? "over" : "base"} id={l.id} alpha={l.alpha} ep={ep} />) : null}
      {flash > 0 && <AbsoluteFill style={{ background: "#fff6e0", opacity: flash }} />}
      {fonts && on.subs ? <><Title f={f} ep={ep} /><End f={f} ep={ep} /><Subs f={f} ep={ep} /></> : null}
      <Audio src={staticFile(ep.audio)} />
    </AbsoluteFill>
  );
};
