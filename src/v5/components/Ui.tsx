import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { pop } from "../anim";
import { C, FONT } from "../theme";

const SOFT_SHADOW = "0 18px 40px rgba(13, 27, 62, 0.13), 0 4px 12px rgba(13, 27, 62, 0.06)";
const TAG_SHADOW = "0 10px 24px rgba(13, 27, 62, 0.14), 0 2px 6px rgba(13, 27, 62, 0.07)";

/* ---------- Clean RE/MAX Editorial Dot-Grid Board ---------- */
export const Board: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: C.kraft,
      backgroundImage: `radial-gradient(${C.dot} 2.1px, transparent 2.3px)`,
      backgroundSize: "38px 38px",
      backgroundPosition: "19px 19px",
    }}
  >
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 50% 44%, rgba(255,255,255,0.55) 0%, transparent 58%, rgba(0, 42, 115, 0.08) 100%)",
      }}
    />
    {/* Subtle corporate RE/MAX top accent bar */}
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 10,
        display: "flex",
        zIndex: 95,
      }}
    >
      <div style={{ flex: 1, background: C.remaxRed }} />
      <div style={{ flex: 1, background: C.white }} />
      <div style={{ flex: 1, background: C.remaxBlue }} />
    </div>
  </AbsoluteFill>
);

/* ---------- Generic absolutely positioned wrapper (center anchored) ---------- */
export const At: React.FC<{
  x: number;
  y: number;
  s?: number;
  r?: number;
  o?: number;
  z?: number;
  children: React.ReactNode;
  anchor?: "center" | "bottom";
}> = ({ x, y, s = 1, r = 0, o = 1, z = 1, children, anchor = "center" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%, ${anchor === "center" ? "-50%" : "-100%"}) rotate(${r}deg) scale(${s})`,
      transformOrigin: anchor === "center" ? "50% 50%" : "50% 100%",
      opacity: o,
      zIndex: z,
      width: "max-content",
    }}
  >
    {children}
  </div>
);

/* ---------- Clean 2.5D Prop (NO white school-sticker border; natural soft shadow like concept frames) ---------- */
export const Sticker: React.FC<{
  src: string;
  w: number;
  border?: number;
  filter?: string;
}> = ({ src, w, filter = "" }) => {
  const shadow =
    "drop-shadow(0 16px 22px rgba(13, 27, 62, 0.18)) drop-shadow(0 4px 6px rgba(13, 27, 62, 0.09))";
  return <Img src={staticFile(src)} style={{ width: w, display: "block", filter: `${filter} ${shadow}` }} />;
};

/* ---------- RE/MAX Red 3D Pushpin with realistic soft shadow ---------- */
export const Pin: React.FC<{ color?: string }> = ({ color = C.remaxRed }) => (
  <svg
    width="50"
    height="60"
    viewBox="0 0 54 64"
    style={{
      position: "absolute",
      top: -38,
      left: "50%",
      marginLeft: -25,
      filter: "drop-shadow(6px 9px 5px rgba(13, 27, 62, 0.22))",
    }}
  >
    <line x1="27" y1="40" x2="27" y2="60" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M12 34 Q27 45 42 34 L36 24 H18 Z" fill={color} stroke={C.ink} strokeWidth="2.8" strokeLinejoin="round" />
    <rect x="17" y="12" width="20" height="14" rx="4" fill={color} stroke={C.ink} strokeWidth="2.8" />
    <ellipse cx="27" cy="10" rx="15" ry="8" fill={color} stroke={C.ink} strokeWidth="2.8" />
    <ellipse cx="22" cy="8" rx="5" ry="2.5" fill="#fff" opacity="0.75" />
  </svg>
);

/* ---------- Editorial Card (crisp white, subtle hairline, soft diffused shadow like frame_01) ---------- */
export const Card: React.FC<{
  children: React.ReactNode;
  w?: number | string;
  pad?: string;
  bg?: string;
  pin?: boolean;
  radius?: number;
  style?: React.CSSProperties;
}> = ({ children, w = "auto", pad = "28px 38px", bg = C.paper, pin = false, radius = 26, style }) => {
  const isAccentYellow = bg === C.yellow;
  const resolvedBg = isAccentYellow ? C.remaxBlue : bg;
  const resolvedColor = isAccentYellow || bg === C.remaxBlue || bg === C.red ? C.white : C.ink;

  return (
    <div
      style={{
        position: "relative",
        width: w,
        background: resolvedBg,
        border: `1.5px solid rgba(13, 27, 62, 0.11)`,
        borderRadius: radius,
        padding: pad,
        boxShadow: SOFT_SHADOW,
        fontFamily: FONT,
        color: resolvedColor,
        letterSpacing: "-0.02em",
        ...style,
      }}
    >
      {pin && <Pin color={resolvedBg === C.red ? C.remaxBlue : C.remaxRed} />}
      {children}
    </div>
  );
};

/* ---------- Editorial Label Pill (clean border + soft shadow + RE/MAX palette) ---------- */
export const Tag: React.FC<{
  text: React.ReactNode;
  bg?: string;
  color?: string;
  size?: number;
  pad?: string;
}> = ({ text, bg = C.yellow, color = C.ink, size = 40, pad = "11px 26px" }) => {
  const autoBlue = bg === C.yellow && color === C.ink;
  const resolvedBg = autoBlue ? C.remaxBlue : bg;
  const resolvedColor = autoBlue ? C.white : bg === C.ink && color === C.yellow ? C.white : color;

  return (
    <div
      style={{
        background: resolvedBg,
        color: resolvedColor,
        border:
          resolvedBg === C.paper || resolvedBg === C.white
            ? `2px solid rgba(13, 27, 62, 0.14)`
            : `2px solid rgba(255, 255, 255, 0.22)`,
        borderRadius: 16,
        padding: pad,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: size,
        letterSpacing: "-0.015em",
        lineHeight: 1.08,
        whiteSpace: "nowrap",
        boxShadow: TAG_SHADOW,
      }}
    >
      {text}
    </div>
  );
};

/* ---------- Corporate RE/MAX Capsule “Ese es el trabajo de tu …” (like frame_03) ---------- */
export const TrabajoBanner: React.FC<{ T: number; at: number; until?: number; role: string; prefix?: string }> = ({
  T,
  at,
  until = 9999,
  role,
  prefix = "Ese es el trabajo de tu",
}) => {
  if (T < at || T > until + 0.2) return null;
  const s = pop(T, at, { damping: 11, stiffness: 220 });
  const out = T > until ? (T - until) / 0.2 : 0;
  const roleSize = role.length > 18 ? 56 : role.length > 12 ? 64 : 76;
  return (
    <At x={540} y={210} s={(0.45 + 0.55 * s) * (1 - out)} r={0} z={60}>
      <div
        style={{
          background: C.remaxBlue,
          border: `4px solid ${C.white}`,
          borderRadius: 34,
          padding: "24px 62px 26px",
          boxShadow: "0 22px 48px rgba(0, 42, 115, 0.28), 0 6px 14px rgba(0, 42, 115, 0.14)",
          fontFamily: FONT,
          textAlign: "center",
          color: C.white,
          minWidth: 780,
          letterSpacing: "-0.02em",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 600, lineHeight: 1.15, opacity: 0.92 }}>{prefix}</div>
        <div style={{ fontSize: roleSize, fontWeight: 900, lineHeight: 1.08, marginTop: 2, whiteSpace: "nowrap" }}>
          {role}
        </div>
        <div
          style={{
            width: 110,
            height: 7,
            borderRadius: 99,
            background: C.remaxRed,
            margin: "12px auto 0",
          }}
        />
      </div>
    </At>
  );
};

/* ---------- Top headline pinned card (clean, large, minimal tilt like frame_01) ---------- */
export const Headline: React.FC<{
  T: number;
  at: number;
  until?: number;
  text: React.ReactNode;
  bg?: string;
  color?: string;
  r?: number;
  size?: number;
}> = ({ T, at, until = 9999, text, bg = C.paper, color = C.ink, r = 0, size = 56 }) => {
  if (T < at || T >= until + 0.25) return null;
  const s = pop(T, at, { damping: 12, stiffness: 230 });
  const out = T > until ? Math.min(1, (T - until) / 0.25) : 0;
  const isYellow = bg === C.yellow;
  const resolvedColor = isYellow ? C.white : color;
  return (
    <At x={540} y={205 - out * 260} s={0.55 + 0.45 * s} r={r * 0.35} z={55}>
      <Card pin bg={bg} pad="30px 48px" style={{ maxWidth: 940, minWidth: 680 }}>
        <div
          style={{
            fontSize: size,
            fontWeight: 800,
            color: resolvedColor,
            textAlign: "center",
            lineHeight: 1.12,
            letterSpacing: "-0.025em",
          }}
        >
          {text}
        </div>
      </Card>
    </At>
  );
};

/* ---------- Clean Speech Bubble ---------- */
export const Bubble: React.FC<{
  children: React.ReactNode;
  tail?: "left" | "right" | "down";
  bg?: string;
  pad?: string;
}> = ({ children, tail = "down", bg = C.paper, pad = "16px 26px" }) => {
  const isYellow = bg === C.yellow;
  const resolvedBg = isYellow ? C.remaxSky : bg;
  return (
    <div style={{ position: "relative", display: "inline-block", filter: "drop-shadow(0 12px 22px rgba(13,27,62,0.14))" }}>
      <div
        style={{
          background: resolvedBg,
          border: `2.5px solid ${C.ink}`,
          borderRadius: 24,
          padding: pad,
          fontFamily: FONT,
          fontWeight: 800,
          color: C.ink,
          whiteSpace: "nowrap",
          position: "relative",
          zIndex: 2,
          letterSpacing: "-0.015em",
        }}
      >
        {children}
      </div>
      <svg
        width="54"
        height="40"
        viewBox="0 0 60 46"
        style={{
          position: "absolute",
          bottom: -31,
          left: tail === "left" ? 24 : tail === "right" ? undefined : "50%",
          right: tail === "right" ? 24 : undefined,
          marginLeft: tail === "down" ? -27 : 0,
          zIndex: 3,
          transform: tail === "right" ? "scaleX(-1)" : undefined,
        }}
      >
        <path d="M8 0 L42 0 L12 38 Z" fill={resolvedBg} stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
        <rect x="6" y="-5" width="40" height="8" fill={resolvedBg} />
      </svg>
    </div>
  );
};

/* ---------- Clean Editorial Document / Paper Sheet (like frame_02) ---------- */
export const Paper: React.FC<{
  w?: number;
  h?: number;
  title?: React.ReactNode;
  titleSize?: number;
  lines?: number;
  seal?: boolean;
  sign?: number;
  bg?: string;
  children?: React.ReactNode;
}> = ({ w = 360, h = 460, title, titleSize = 44, lines = 6, seal = false, sign = 0, bg = C.paper, children }) => (
  <div
    style={{
      position: "relative",
      width: w,
      height: h,
      background: bg,
      border: `2.5px solid ${C.ink}`,
      borderRadius: 16,
      boxShadow: "0 20px 42px rgba(13, 27, 62, 0.16), 0 4px 10px rgba(13, 27, 62, 0.08)",
      fontFamily: FONT,
      color: C.ink,
      overflow: "hidden",
      letterSpacing: "-0.02em",
    }}
  >
    {title && (
      <div style={{ padding: "26px 26px 8px", fontSize: titleSize, fontWeight: 800, lineHeight: 1.06 }}>{title}</div>
    )}
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <line
          key={i}
          x1={26}
          x2={w - 26 - (i % 3) * 40}
          y1={h * 0.42 + i * (h * 0.075)}
          y2={h * 0.42 + i * (h * 0.075)}
          stroke="#94A3B8"
          strokeWidth={3}
          strokeLinecap="round"
        />
      ))}
      {sign > 0 && (
        <path
          d={`M30 ${h - 70} c20 -40 40 30 60 -6 s30 -30 40 10 s30 -20 50 0`}
          fill="none"
          stroke={C.remaxBlue}
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray={300}
          strokeDashoffset={300 * (1 - sign)}
        />
      )}
      {seal && (
        <g transform={`translate(${w - 80}, ${h - 80})`}>
          <path d="M-14 20 L-22 52 L-6 44 L2 56 L6 22 Z" fill={C.remaxBlue} stroke={C.ink} strokeWidth="2.5" />
          <path d="M14 20 L22 52 L6 44 L-2 56 L-6 22 Z" fill={C.remaxBlue} stroke={C.ink} strokeWidth="2.5" />
          <circle r="31" fill={C.remaxRed} stroke={C.ink} strokeWidth="3" />
          <circle r="20" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
        </g>
      )}
    </svg>
    {children}
  </div>
);

/* ---------- Subtle Editorial Burst Lines ---------- */
export const Burst: React.FC<{ T: number; at: number; x: number; y: number; r?: number; color?: string; n?: number }> = ({
  T,
  at,
  x,
  y,
  r = 160,
  color = C.remaxBlue,
  n = 10,
}) => {
  const d = T - at;
  if (d < 0 || d > 0.45) return null;
  const p = d / 0.45;
  return (
    <svg
      width={r * 3}
      height={r * 3}
      viewBox={`${-r * 1.5} ${-r * 1.5} ${r * 3} ${r * 3}`}
      style={{ position: "absolute", left: x - r * 1.5, top: y - r * 1.5, zIndex: 70, pointerEvents: "none" }}
    >
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + 0.2;
        const r0 = r * (0.55 + p * 0.6);
        const r1 = r * (0.72 + p * 0.72);
        return (
          <line
            key={i}
            x1={Math.cos(a) * r0}
            y1={Math.sin(a) * r0}
            x2={Math.cos(a) * r1}
            y2={Math.sin(a) * r1}
            stroke={i % 2 === 0 ? color : C.remaxRed}
            strokeWidth={6 * (1 - p) + 1.5}
            strokeLinecap="round"
            opacity={0.75}
          />
        );
      })}
    </svg>
  );
};

/* ---------- RE/MAX Confetti ---------- */
export const Confetti: React.FC<{ T: number; at: number; x?: number; y?: number; n?: number; spread?: number }> = ({
  T,
  at,
  x = 540,
  y = 700,
  n = 30,
  spread = 500,
}) => {
  const d = T - at;
  if (d < 0 || d > 2.2) return null;
  const cols = [C.remaxRed, C.remaxBlue, C.white, "#60A5FA", C.yellow];
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const seed = Math.sin(i * 91.7) * 0.5 + 0.5;
        const seed2 = Math.sin(i * 37.3) * 0.5 + 0.5;
        const vx = (seed - 0.5) * spread * 2.2;
        const vy = -600 - seed2 * 700;
        const px = x + vx * d;
        const py = y + vy * d + 1100 * d * d;
        const rot = d * 600 * (seed - 0.5) * 2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: px,
              top: py,
              width: 14 + seed2 * 10,
              height: 24,
              background: cols[i % cols.length],
              border: `1.5px solid rgba(13,27,62,0.25)`,
              borderRadius: 4,
              transform: `rotate(${rot}deg)`,
              opacity: Math.max(0, 1 - Math.max(0, d - 1.6) / 0.6),
              zIndex: 80,
            }}
          />
        );
      })}
    </>
  );
};

/* ---------- Euro Coin ---------- */
export const Coin: React.FC<{ size?: number }> = ({ size = 70 }) => (
  <svg width={size} height={size} viewBox="0 0 70 70" style={{ filter: "drop-shadow(0 6px 10px rgba(13,27,62,0.16))" }}>
    <circle cx="35" cy="37" r="30" fill="#D49B0B" stroke={C.ink} strokeWidth="3" />
    <circle cx="35" cy="33" r="30" fill={C.yellow} stroke={C.ink} strokeWidth="3" />
    <text x="35" y="45" textAnchor="middle" fontSize="35" fontWeight="800" fontFamily={FONT} fill={C.ink}>
      €
    </text>
  </svg>
);
