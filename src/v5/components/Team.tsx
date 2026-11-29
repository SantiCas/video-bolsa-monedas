import React from "react";
import { Img, staticFile } from "remotion";
import { arc, ease, kf, pop } from "../anim";
import { C, FONT } from "../theme";
import { At } from "./Ui";

export interface Member {
  id: string;
  label: string;
  img: string;
  bg: string;
  heroAt: number;
  flyAt: number;
}

export const TEAM: Member[] = [
  { id: "valorador", label: "Valorador", img: "team/valorador.png", bg: "#E1ECFA", heroAt: 33.7, flyAt: 35.15 },
  { id: "fotografo", label: "Fotógrafo", img: "team/fotografo.png", bg: "#FCE8EA", heroAt: 43.2, flyAt: 44.75 },
  { id: "marketing", label: "Marketing", img: "team/marketing.png", bg: "#E6EEF9", heroAt: 51.0, flyAt: 53.1 },
  { id: "abogado", label: "Abogado", img: "team/abogado.png", bg: "#F4F6FB", heroAt: 78.0, flyAt: 79.55 },
  { id: "closer", label: "Closer", img: "team/closer.png", bg: "#FDECEF", heroAt: 87.0, flyAt: 88.95 },
];

export const ASESOR = { id: "asesor", label: "Tu Asesor", img: "team/asesor.png", bg: "#E6EFFC" };

const FLY = 0.6;
export const SW = 132;
const GAP = 16;
const PAD = 24;
export const DOCK_Y = 1712;

const dockWidth = (n: number) => (n <= 0 ? 260 : PAD * 2 + n * SW + Math.max(0, n - 1) * GAP);
export const slotX = (i: number, n: number) => 540 - dockWidth(n) / 2 + PAD + i * (SW + GAP) + SW / 2;

/* Clean Editorial Avatar Card */
export const Avatar: React.FC<{ m: { img: string; bg: string }; size: number; glow?: number; round?: boolean }> = ({
  m,
  size,
  glow = 0,
  round = false,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: round ? "50%" : size * 0.22,
      background: m.bg,
      border: `${Math.max(2.5, size * 0.02)}px solid ${glow > 0.3 ? C.remaxBlue : "rgba(13, 27, 62, 0.18)"}`,
      overflow: "hidden",
      position: "relative",
      boxShadow: `0 ${Math.max(8, size * 0.06)}px ${Math.max(18, size * 0.14)}px rgba(13, 27, 62, 0.16)${
        glow > 0 ? `, 0 0 ${34 * glow}px ${10 * glow}px rgba(0, 61, 165, ${0.38 * glow})` : ""
      }`,
    }}
  >
    <Img
      src={staticFile(m.img)}
      style={{ position: "absolute", left: "-4%", bottom: "-6%", width: "108%", height: "108%", objectFit: "cover" }}
    />
  </div>
);

export const useDockState = (T: number) => {
  const EXIT_AT = 94.2;
  const joined = TEAM.filter((m) => T >= m.flyAt).length;
  let target = joined;
  if (T >= EXIT_AT) target = Math.max(0, 5 - Math.floor((T - EXIT_AT) / 0.16) - 1);
  if (T >= EXIT_AT + 1.2) target = 0;
  return { target, EXIT_AT };
};

export const Dock: React.FC<{ T: number }> = ({ T }) => {
  const firstFly = TEAM[0].flyAt;
  const FINAL_AT = 110.0;
  const finalMode = T >= FINAL_AT;
  if (T < firstFly - 0.25) return null;

  const { EXIT_AT } = useDockState(T);
  const springN = finalMode
    ? pop(T, FINAL_AT, { damping: 12 })
    : TEAM.reduce((acc, m) => acc + pop(T, m.flyAt, { damping: 14, stiffness: 160 }), 0);

  const appear = finalMode ? pop(T, FINAL_AT - 0.2) : pop(T, firstFly - 0.25, { damping: 12 });
  const hideAfterExit = !finalMode && T > EXIT_AT + 0.75 ? ease(T, EXIT_AT + 0.75, EXIT_AT + 1.05) : 0;
  const scale = (0.6 + 0.4 * appear) * (1 - hideAfterExit);
  if (scale <= 0.01) return null;

  const w = dockWidth(Math.max(0.0001, springN));
  const members = finalMode ? [ASESOR] : TEAM;

  return (
    <div
      style={{
        position: "absolute",
        left: 540,
        top: DOCK_Y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        zIndex: 40,
      }}
    >
      <div
        style={{
          position: "relative",
          width: Math.max(w, 300),
          height: 222,
          background: C.paper,
          border: `2px solid rgba(13, 27, 62, 0.12)`,
          borderRadius: 30,
          boxShadow: "0 20px 46px rgba(13, 27, 62, 0.16), 0 4px 12px rgba(13, 27, 62, 0.07)",
        }}
      >
        {/* RE/MAX Blue header tab (inspired by frame_01) */}
        <div
          style={{
            position: "absolute",
            top: -30,
            left: "50%",
            transform: "translateX(-50%)",
            background: finalMode ? C.remaxRed : C.remaxBlue,
            border: `3px solid ${C.white}`,
            borderRadius: 999,
            padding: "6px 28px",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 28,
            letterSpacing: "0.05em",
            color: C.white,
            whiteSpace: "nowrap",
            boxShadow: "0 8px 18px rgba(0, 42, 115, 0.22)",
          }}
        >
          {finalMode ? "TU EQUIPO = 1" : "TU EQUIPO"}
        </div>
        {springN < 0.5 && !finalMode && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: 30,
              color: C.grey,
            }}
          >
            …
          </div>
        )}
      </div>
      {members.map((m, i) => {
        const inDock = finalMode
          ? true
          : T >= (m as Member).flyAt + FLY && !(T >= EXIT_AT + i * 0.16);
        if (!inDock) return null;
        const landed = finalMode ? pop(T, FINAL_AT) : pop(T, (m as Member).flyAt + FLY, { damping: 8, stiffness: 260 });
        const x = slotX(i, Math.max(springN, i + 1)) - (540 - Math.max(w, 300) / 2);
        const roll = [89.7, 90.5, 91.4, 92.7, 93.4][i] ?? 999;
        const hl = !finalMode ? pop(T, roll, { damping: 7, stiffness: 300 }) * Math.max(0, 1 - (T - roll) / 0.7) : 0;
        return (
          <div
            key={m.id}
            style={{
              position: "absolute",
              left: x - SW / 2,
              top: 22 - hl * 40,
              width: SW,
              transform: `scale(${0.9 + 0.1 * landed + hl * 0.25})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar m={m} size={SW} glow={finalMode ? 0.6 : hl} />
            <div
              style={{
                fontFamily: FONT,
                fontWeight: 700,
                fontSize: 23,
                letterSpacing: "-0.01em",
                color: C.ink,
                marginTop: 9,
                whiteSpace: "nowrap",
              }}
            >
              {m.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const HeroJoin: React.FC<{ T: number }> = ({ T }) => (
  <>
    {TEAM.map((m, i) => {
      if (T < m.heroAt || T > m.flyAt + FLY) return null;
      const n = i + 1;
      const tx = slotX(i, n);
      const ty = DOCK_Y - 22;
      const cx = 540;
      const cy = 880;
      const big = 400;
      if (T < m.flyAt) {
        const s = pop(T, m.heroAt, { damping: 10, stiffness: 200 });
        const wob = Math.sin((T - m.heroAt) * 6) * 1.5 * Math.max(0, 1 - (T - m.heroAt));
        return (
          <React.Fragment key={m.id}>
            {/* Subtle RE/MAX blue & white halo rays */}
            <At x={cx} y={cy} s={s} r={(T - m.heroAt) * 22} z={64}>
              <svg width="900" height="900" viewBox="-450 -450 900 900">
                {Array.from({ length: 16 }).map((_, k) => (
                  <path
                    key={k}
                    d="M0 0 L-36 -430 L36 -430 Z"
                    transform={`rotate(${(k * 360) / 16})`}
                    fill={k % 2 ? "#CFE0FA" : "#FFFFFF"}
                    opacity={0.65}
                  />
                ))}
              </svg>
            </At>
            <At x={cx} y={cy} s={0.3 + 0.7 * s} r={wob} z={65}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Avatar m={m} size={big} glow={0.5} />
                <div
                  style={{
                    marginTop: -24,
                    background: C.remaxRed,
                    color: C.white,
                    fontFamily: FONT,
                    fontWeight: 800,
                    fontSize: 46,
                    letterSpacing: "-0.015em",
                    padding: "8px 34px",
                    borderRadius: 999,
                    border: `3.5px solid ${C.white}`,
                    boxShadow: "0 12px 28px rgba(220, 28, 46, 0.32)",
                    position: "relative",
                    zIndex: 3,
                  }}
                >
                  + {m.label}
                </div>
              </div>
            </At>
          </React.Fragment>
        );
      }
      const p = ease(T, m.flyAt, m.flyAt + FLY);
      const pt = arc(p, cx, cy, tx, ty, 260);
      const size = kf(p, [
        [0, big],
        [1, SW],
      ]);
      return (
        <At key={m.id} x={pt.x} y={pt.y} r={Math.sin(p * Math.PI) * -14} z={66}>
          <Avatar m={m} size={size} />
        </At>
      );
    })}
  </>
);
