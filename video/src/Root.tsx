import React from "react";
import { Composition } from "remotion";
import { MeldiShort } from "./videos/meldi/Meldi";
const Ep: React.FC<{ n: number }> = ({ n }) => <MeldiShort ep={EPISODES.find((e) => e.n === n)!} />;
import { EPISODES } from "./videos/meldi/eps";
// Part 1 keeps its original id (MeldiShort); Parts 2-8 are Meldi2 ... Meldi8
export const Root: React.FC = () => (
  <>
    {EPISODES.map((ep) => (
      <Composition key={ep.n} id={ep.n === 1 ? "MeldiShort" : `Meldi${ep.n}`} component={Ep} defaultProps={{ n: ep.n }} durationInFrames={ep.total} fps={30} width={1080} height={1920} />
    ))}
  </>
);
