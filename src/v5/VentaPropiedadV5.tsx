import React, { useMemo } from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame } from "remotion";
import manifestV4 from "../audioManifestV4.json";
import { ease, kick } from "./anim";
import { Dock, HeroJoin, TEAM } from "./components/Team";
import { Board, TrabajoBanner } from "./components/Ui";
import { SceneA, SceneB } from "./scenes/ScenesAB";
import { SceneC, SceneD, SceneE } from "./scenes/ScenesCDE";
import { SceneF, SceneG, SceneH } from "./scenes/ScenesFGH";
import { SceneI, SceneJ, SceneK } from "./scenes/ScenesIJK";
import { C, FONT, FPS } from "./theme";

interface Word {
  text: string;
  startSec: number;
  endSec: number;
}

const ANCHORS: [number, number][] = [
  [0.0, 0.0],
  [0.93, 1.2],
  [2.19, 2.9],
  [3.06, 3.9],
  [4.18, 5.7],
  [5.75, 7.7],
  [7.08, 9.2],
  [8.47, 11.2],
  [10.1, 13.3],
  [11.94, 15.4],
  [13.74, 17.5],
  [14.56, 18.3],
  [16.04, 20.5],
  [18.48, 23.2],
  [19.63, 24.5],
  [21.01, 26.5],
  [23.26, 29.0],
  [25.5, 31.8],
  [26.95, 33.6],
  [28.46, 35.9],
  [30.02, 37.7],
  [32.5, 40.4],
  [34.81, 43.1],
  [36.44, 45.4],
  [37.94, 47.1],
  [38.74, 48.0],
  [40.1, 49.4],
  [41.41, 50.9],
  [43.47, 53.9],
  [44.77, 55.5],
  [46.04, 56.7],
  [46.96, 57.7],
  [48.31, 59.7],
  [49.69, 61.4],
  [50.29, 62.0],
  [50.84, 62.6],
  [51.99, 63.8],
  [53.16, 65.7],
  [54.55, 67.0],
  [56.76, 69.9],
  [58.12, 71.9],
  [58.6, 72.7],
  [59.19, 73.3],
  [59.71, 73.9],
  [60.36, 74.6],
  [62.86, 75.9],
  [64.63, 77.9],
  [66.16, 80.2],
  [67.11, 81.5],
  [68.55, 82.95],
  [69.26, 83.9],
  [69.66, 84.4],
  [70.62, 85.6],
  [71.89, 86.9],
  [73.96, 89.7],
  [74.68, 90.5],
  [75.42, 91.4],
  [76.59, 92.7],
  [77.21, 93.4],
  [78.09, 94.2],
  [80.35, 97.5],
  [82.89, 100.2],
  [84.6, 102.1],
  [85.5, 103.4],
  [86.13, 104.1],
  [86.74, 104.7],
  [87.31, 105.8],
  [89.42, 108.1],
  [90.42, 109.2],
  [91.68, 110.8],
  [92.33, 111.6],
  [95.0, 115.37],
];

const V4_IN = ANCHORS.map((p) => p[0]);
const V3_OUT = ANCHORS.map((p) => p[1]);

const END_V3 = 115.37;
export const END_V5 = 95.0;
export const TOTAL_FRAMES_V5 = Math.round(END_V5 * FPS);

const SCENES: { a: number; b: number; C: React.FC<{ T: number }> }[] = [
  { a: 0, b: 20.45, C: SceneA },
  { a: 20.45, b: 26.45, C: SceneB },
  { a: 26.45, b: 35.85, C: SceneC },
  { a: 35.85, b: 45.35, C: SceneD },
  { a: 45.35, b: 53.85, C: SceneE },
  { a: 53.85, b: 65.65, C: SceneF },
  { a: 65.65, b: 80.15, C: SceneG },
  { a: 80.15, b: 89.6, C: SceneH },
  { a: 89.6, b: 97.45, C: SceneI },
  { a: 97.45, b: 105.6, C: SceneJ },
  { a: 105.6, b: END_V3, C: SceneK },
];

const BANNERS = [
  { at: 18.25, until: 20.4, role: "Notario", prefix: "Ese es el trabajo del" },
  { at: 33.6, until: 35.8, role: "Valorador" },
  { at: 43.1, until: 45.3, role: "Fotógrafo" },
  { at: 50.9, until: 53.8, role: "Especialista en Marketing" },
  { at: 77.9, until: 80.1, role: "Abogado" },
  { at: 86.9, until: 89.55, role: "Negociador o Closer" },
  { at: 105.85, until: END_V3, role: "Asesor Inmobiliario" },
];

const BEATS = [
  0.32, 4.0, 5.7, 9.2, 17.56, 24.1, 27.6, 33.0, 38.6, 41.5, 48.0, 55.5, 57.4,
  59.86, 64.0, 67.2, 74.88, 81.3, 86.0, 94.2, 96.95, 98.2, 103.3, 105.7, 111.7,
];

const WHIP = 0.28;

const KineticCaptionsV5: React.FC = () => {
  const realSec = useCurrentFrame() / FPS;
  const groups = useMemo(() => {
    const ws = manifestV4.words as Word[];
    const res: { words: Word[]; start: number; end: number }[] = [];
    let cur: Word[] = [];
    ws.forEach((w, i) => {
      cur.push(w);
      const next = ws[i + 1];
      const gap = next ? next.startSec - w.endSec : 1;
      if (cur.length >= 3 || gap > 0.22 || !next) {
        res.push({
          words: cur,
          start: cur[0].startSec,
          end: Math.min(w.endSec + 0.18, next ? next.startSec : w.endSec + 0.55),
        });
        cur = [];
      }
    });
    return res;
  }, []);
  const g = groups.find((x) => realSec >= x.start && realSec < x.end);
  if (!g) return null;
  const age = realSec - g.start;
  const s = Math.min(1, 0.9 + age * 2.5);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1496,
        display: "flex",
        justifyContent: "center",
        zIndex: 45,
        transform: `translateY(-50%) scale(${s})`,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 12,
          background: "rgba(255, 255, 255, 0.96)",
          border: `1.5px solid rgba(13, 27, 62, 0.10)`,
          borderRadius: 999,
          padding: "9px 26px",
          boxShadow: "0 12px 28px rgba(13, 27, 62, 0.13)",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 41,
          letterSpacing: "-0.015em",
          color: C.ink,
        }}
      >
        {g.words.map((w, i) => {
          const on = realSec >= w.startSec;
          const active = realSec >= w.startSec && realSec < w.endSec + 0.05;
          return (
            <span
              key={i}
              style={{
                opacity: on ? 1 : 0.38,
                background: active ? C.remaxBlue : "transparent",
                color: active ? C.white : C.ink,
                borderRadius: 999,
                padding: "1px 11px",
                margin: "0 -8px",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export const VentaPropiedadV5: React.FC = () => {
  const realSec = useCurrentFrame() / FPS;
  const T = interpolate(realSec, V4_IN, V3_OUT, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const punch = BEATS.reduce((acc, b) => acc + kick(T, b, 0.4), 0);
  const camS = 1 + punch * 0.035 + Math.sin(T * 0.5) * 0.005;
  const camR = Math.sin(T * 0.4) * 0.2;

  const heroOn = TEAM.some((m) => T >= m.heroAt && T < m.flyAt + 0.2);
  const heroDim = TEAM.reduce(
    (acc, m) =>
      Math.max(
        acc,
        T >= m.heroAt && T < m.flyAt + 0.4
          ? Math.min(ease(T, m.heroAt, m.heroAt + 0.2), 1 - ease(T, m.flyAt, m.flyAt + 0.4))
          : 0
      ),
    0
  );

  const flash =
    T > 105.5 && T < 106.3
      ? Math.max(0, 1 - Math.abs(T - 105.66) / (T < 105.66 ? 0.16 : 0.6))
      : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Audio src={staticFile(manifestV4.audioFile)} />
      <Board />
      <AbsoluteFill style={{ transform: `scale(${camS}) rotate(${camR}deg)`, transformOrigin: "50% 45%" }}>
        {SCENES.map(({ a, b, C: Scene }, i) => {
          if (T < a || T >= b + WHIP) return null;
          const inP = i === 0 ? 1 : ease(T, a, a + WHIP);
          const outP = ease(T, b, b + WHIP);
          const x = (1 - inP) * 1150 - outP * 1150;
          const r = (1 - inP) * 3 - outP * 3;
          return (
            <AbsoluteFill key={i} style={{ transform: `translateX(${x}px) rotate(${r}deg)` }}>
              <Scene T={T} />
            </AbsoluteFill>
          );
        })}
      </AbsoluteFill>
      {heroDim > 0 && <AbsoluteFill style={{ background: C.kraft, opacity: heroDim * 0.82, zIndex: 50 }} />}
      <AbsoluteFill style={{ zIndex: 51, pointerEvents: "none" }}>
        <HeroJoin T={T} />
      </AbsoluteFill>
      <AbsoluteFill style={{ zIndex: 52 }}>
        {BANNERS.map((bn) => (
          <TrabajoBanner key={bn.role} T={T} at={bn.at} until={bn.until} role={bn.role} prefix={bn.prefix} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ zIndex: 53 }}>
        <Dock T={T} />
        {!heroOn && <KineticCaptionsV5 />}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash, zIndex: 99 }} />}
    </AbsoluteFill>
  );
};
