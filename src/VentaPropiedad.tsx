import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { ease, kick } from "./anim";
import manifest from "./audioManifest.json";
import { KineticCaptions } from "./components/KineticCaptions";
import { Dock, HeroJoin, TEAM } from "./components/Team";
import { Board, TrabajoBanner } from "./components/Ui";
import { SceneA, SceneB } from "./scenes/ScenesAB";
import { SceneC, SceneD, SceneE } from "./scenes/ScenesCDE";
import { SceneF, SceneG, SceneH } from "./scenes/ScenesFGH";
import { SceneI, SceneJ, SceneK } from "./scenes/ScenesIJK";
import { C, FPS } from "./theme";

const END = manifest.durationSec + 2.5;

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
  { a: 105.6, b: END, C: SceneK },
];

const BANNERS = [
  { at: 18.25, until: 20.4, role: "Notario", prefix: "Ese es el trabajo del" },
  { at: 33.6, until: 35.8, role: "Valorador" },
  { at: 43.1, until: 45.3, role: "Fotógrafo" },
  { at: 50.9, until: 53.8, role: "Especialista en Marketing" },
  { at: 77.9, until: 80.1, role: "Abogado" },
  { at: 86.9, until: 89.55, role: "Negociador o Closer" },
  { at: 105.85, until: END, role: "Asesor Inmobiliario" },
];

// Camera punch-ins on strong beats
const BEATS = [0.32, 4.0, 5.7, 9.2, 17.56, 24.1, 27.6, 33.0, 38.6, 41.5, 48.0, 55.5, 57.4, 59.86, 64.0, 67.2, 74.88, 81.3, 86.0, 94.2, 96.95, 98.2, 103.3, 105.7, 111.7];

const WHIP = 0.28;

export const VentaPropiedad: React.FC = () => {
  const T = useCurrentFrame() / FPS;
  const punch = BEATS.reduce((acc, b) => acc + kick(T, b, 0.4), 0);
  const camS = 1 + punch * 0.045 + Math.sin(T * 0.6) * 0.008;
  const camR = Math.sin(T * 0.45) * 0.4;

  const heroOn = TEAM.some((m) => T >= m.heroAt && T < m.flyAt + 0.2);
  const heroDim = TEAM.reduce(
    (acc, m) => Math.max(acc, T >= m.heroAt && T < m.flyAt + 0.4 ? Math.min(ease(T, m.heroAt, m.heroAt + 0.2), 1 - ease(T, m.flyAt, m.flyAt + 0.4)) : 0),
    0
  );

  // Fusion flash (end of chaos)
  const flash = T > 105.5 && T < 106.3 ? Math.max(0, 1 - Math.abs(T - 105.66) / (T < 105.66 ? 0.16 : 0.6)) : 0;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Audio src={staticFile(manifest.audioFile)} />
      <Board />
      <AbsoluteFill style={{ transform: `scale(${camS}) rotate(${camR}deg)`, transformOrigin: "50% 45%" }}>
        {SCENES.map(({ a, b, C: Scene }, i) => {
          if (T < a || T >= b + WHIP) return null;
          const inP = i === 0 ? 1 : ease(T, a, a + WHIP);
          const outP = ease(T, b, b + WHIP);
          const x = (1 - inP) * 1150 - outP * 1150;
          const r = (1 - inP) * 6 - outP * 6;
          return (
            <AbsoluteFill key={i} style={{ transform: `translateX(${x}px) rotate(${r}deg)` }}>
              <Scene T={T} />
            </AbsoluteFill>
          );
        })}
      </AbsoluteFill>
      {heroDim > 0 && <AbsoluteFill style={{ background: C.kraft, opacity: heroDim * 0.78, zIndex: 50 }} />}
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
        {!heroOn && <KineticCaptions />}
      </AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{ background: "#FFF8DC", opacity: flash, zIndex: 99 }} />}
    </AbsoluteFill>
  );
};

export const TOTAL_FRAMES = Math.round(END * FPS);
