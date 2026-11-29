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
  heroAt: number; // big card appears ("Ese es el trabajo…")
  flyAt: number; // starts flying to the dock
}

export const TEAM: Member[] = [
  { id: "valorador", label: "Valorador", img: "team/valorador.png", bg: "#BFD9F2", heroAt: 33.7, flyAt: 35.15 },
  { id: "fotografo", label: "Fotógrafo", img: "team/fotografo.png", bg: "#F8CDB3", heroAt: 43.2, flyAt: 44.75 },
  { id: "marketing", label: "Marketing", img: "team/marketing.png", bg: "#C4E6CF", heroAt: 51.0, flyAt: 53.1 },
  { id: "abogado", label: "Abogado", img: "team/abogado.png", bg: "#FFE193", heroAt: 78.0, flyAt: 79.55 },
  { id: "closer", label: "Closer", img: "team/closer.png", bg: "#DCCBF2", heroAt: 87.0, flyAt: 88.95 },
];

export const ASESOR = { id: "asesor", label: "Tu Asesor", img: "team/asesor.png", bg: C.yellow };

const FLY = 0.6;
export const SW = 132; // slot width
const GAP = 16;
const PAD = 22;
export const DOCK_Y = 1712; // slot center y

const dockWidth = (n: number) => (n <= 0 ? 260 : PAD * 2 + n * SW + Math.max(0, n - 1) * GAP);
export const slotX = (i: number, n: number) => 540 - dockWidth(n) / 2 + PAD + i * (SW + GAP) + SW / 2;

/* Avatar card (rounded square with bust) */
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
      borderRadius: round ? "50%" : size * 0.2,
      background: m.bg,
      border: `${Math.max(4, size * 0.038)}px solid ${C.ink}`,
      overflow: "hidden",
      position: "relative",
      boxShadow: `0 ${Math.max(5, size * 0.05)}px 0 ${C.ink}${glow > 0 ? `, 0 0 ${30 * glow}px ${12 * glow}px rgba(255,214,60,${0.85 * glow})` : ""}`,
    }}
  >
    <Img
      src={staticFile(m.img)}
      style={{ position: "absolute", left: "-4%", bottom: "-6%", width: "108%", height: "108%", objectFit: "cover" }}
    />
  </div>
);

/** Members currently in the dock (count, springy). Handles football exit + final asesor. */
export const useDockState = (T: number) => {
  const EXIT_AT = 94.2; // members jump onto the pitch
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
  // springy count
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
          background: C.cream,
          border: `5px solid ${C.ink}`,
          borderRadius: 30,
          boxShadow: `0 10px 0 ${C.ink}`,
        }}
      >
        {/* tab */}
        <div
          style={{
            position: "absolute",
            top: -34,
            left: "50%",
            transform: "translateX(-50%)",
            background: C.cream,
            border: `5px solid ${C.ink}`,
            borderRadius: 999,
            padding: "6px 28px",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 34,
            color: C.ink,
            whiteSpace: "nowrap",
          }}
        >
          {finalMode ? "TU EQUIPO = 1" : "TU EQUIPO"}
        </div>
        {/* empty state */}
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
      {/* slots */}
      {members.map((m, i) => {
        const inDock = finalMode
          ? true
          : T >= (m as Member).flyAt + FLY && !(T >= EXIT_AT + i * 0.16);
        if (!inDock) return null;
        const landed = finalMode ? pop(T, FINAL_AT) : pop(T, (m as Member).flyAt + FLY, { damping: 8, stiffness: 260 });
        const n = finalMode ? 1 : TEAM.filter((mm) => T >= mm.flyAt).length;
        const x = slotX(i, Math.max(springN, i + 1)) - (540 - Math.max(w, 300) / 2);
        // highlight bounce when name is said in football roll-call
        const roll = [89.7, 90.5, 91.4, 92.7, 93.4][i] ?? 999;
        const hl = !finalMode ? pop(T, roll, { damping: 7, stiffness: 300 }) * Math.max(0, 1 - (T - roll) / 0.7) : 0;
        void n;
        return (
          <div
            key={m.id}
            style={{
              position: "absolute",
              left: x - SW / 2,
              top: 18 - hl * 40,
              width: SW,
              transform: `scale(${0.9 + 0.1 * landed + hl * 0.25})`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar m={m} size={SW} glow={hl} />
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 25, color: C.ink, marginTop: 8, whiteSpace: "nowrap" }}>
              {m.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Big hero card introducing each member + flight into the dock. */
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
        const s = pop(T, m.heroAt, { damping: 9, stiffness: 200 });
        const wob = Math.sin((T - m.heroAt) * 7) * 3 * Math.max(0, 1 - (T - m.heroAt));
        return (
          <React.Fragment key={m.id}>
            {/* rays */}
            <At x={cx} y={cy} s={s} r={(T - m.heroAt) * 30} z={64}>
              <svg width="900" height="900" viewBox="-450 -450 900 900">
                {Array.from({ length: 16 }).map((_, k) => (
                  <path
                    key={k}
                    d="M0 0 L-40 -440 L40 -440 Z"
                    transform={`rotate(${(k * 360) / 16})`}
                    fill={k % 2 ? C.yellow : C.yellowLight}
                    opacity={0.55}
                  />
                ))}
              </svg>
            </At>
            <At x={cx} y={cy} s={0.3 + 0.7 * s} r={wob} z={65}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Avatar m={m} size={big} />
                <div
                  style={{
                    marginTop: -26,
                    background: C.ink,
                    color: C.yellow,
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: 52,
                    padding: "6px 34px",
                    borderRadius: 16,
                    border: `5px solid ${C.ink}`,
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
        <At key={m.id} x={pt.x} y={pt.y} r={Math.sin(p * Math.PI) * -20} z={66}>
          <Avatar m={m} size={size} />
        </At>
      );
    })}
  </>
);
