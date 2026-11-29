import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { pop } from "../anim";
import { C, FONT } from "../theme";

/* ---------- Kraft dot-grid board (exact concept-frame look) ---------- */
export const Board: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: C.kraft,
      backgroundImage: `radial-gradient(${C.dot} 2.4px, transparent 2.6px)`,
      backgroundSize: "40px 40px",
      backgroundPosition: "20px 20px",
    }}
  >
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.28, mixBlendMode: "multiply" }}>
      <filter id="paperNoise">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" />
        <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.18  0 0 0 0.55 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paperNoise)" />
    </svg>
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(90,60,25,0.22) 100%)",
      }}
    />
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

/* ---------- Image prop rendered as a die-cut sticker ---------- */
export const Sticker: React.FC<{
  src: string;
  w: number;
  border?: number;
  filter?: string;
}> = ({ src, w, border = 6, filter = "" }) => {
  const b = border;
  const outline = [
    `drop-shadow(${b}px 0 0 #fff)`,
    `drop-shadow(-${b}px 0 0 #fff)`,
    `drop-shadow(0 ${b}px 0 #fff)`,
    `drop-shadow(0 -${b}px 0 #fff)`,
    `drop-shadow(0 0 0.6px ${C.ink})`,
    `drop-shadow(0 10px 0 rgba(26,18,8,0.28))`,
  ].join(" ");
  return <Img src={staticFile(src)} style={{ width: w, display: "block", filter: `${filter} ${outline}` }} />;
};

/* ---------- Yellow 3D pushpin ---------- */
export const Pin: React.FC<{ color?: string }> = ({ color = C.yellow }) => (
  <svg width="54" height="64" viewBox="0 0 54 64" style={{ position: "absolute", top: -40, left: "50%", marginLeft: -27 }}>
    <line x1="27" y1="40" x2="27" y2="62" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M12 34 Q27 46 42 34 L36 24 H18 Z" fill={color} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
    <rect x="17" y="12" width="20" height="14" rx="4" fill={color} stroke={C.ink} strokeWidth="4" />
    <ellipse cx="27" cy="10" rx="15" ry="8" fill={color} stroke={C.ink} strokeWidth="4" />
    <ellipse cx="22" cy="8" rx="5" ry="2.5" fill="#fff" opacity="0.8" />
  </svg>
);

/* ---------- Card (cream paper, ink border, hard shadow) ---------- */
export const Card: React.FC<{
  children: React.ReactNode;
  w?: number | string;
  pad?: string;
  bg?: string;
  pin?: boolean;
  radius?: number;
  style?: React.CSSProperties;
}> = ({ children, w = "auto", pad = "26px 34px", bg = C.paper, pin = false, radius = 22, style }) => (
  <div
    style={{
      position: "relative",
      width: w,
      background: bg,
      border: `5px solid ${C.ink}`,
      borderRadius: radius,
      padding: pad,
      boxShadow: `0 10px 0 ${C.ink}`,
      fontFamily: FONT,
      color: C.ink,
      ...style,
    }}
  >
    {pin && <Pin />}
    {children}
  </div>
);

/* ---------- Label pill (concept style: rounded rect tag) ---------- */
export const Tag: React.FC<{
  text: React.ReactNode;
  bg?: string;
  color?: string;
  size?: number;
  pad?: string;
}> = ({ text, bg = C.yellow, color = C.ink, size = 40, pad = "10px 24px" }) => (
  <div
    style={{
      background: bg,
      color,
      border: `4.5px solid ${C.ink}`,
      borderRadius: 16,
      padding: pad,
      fontFamily: FONT,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.05,
      whiteSpace: "nowrap",
      boxShadow: `0 7px 0 ${C.ink}`,
      outline: bg === C.ink ? "none" : undefined,
    }}
  >
    {text}
  </div>
);

/* ---------- Big yellow capsule “Ese es el trabajo de tu …” ---------- */
export const TrabajoBanner: React.FC<{ T: number; at: number; until?: number; role: string; prefix?: string }> = ({
  T,
  at,
  until = 9999,
  role,
  prefix = "Ese es el trabajo de tu",
}) => {
  if (T < at || T > until + 0.2) return null;
  const s = pop(T, at, { damping: 9, stiffness: 220 });
  const out = T > until ? (T - until) / 0.2 : 0;
  const wob = Math.sin((T - at) * 5) * 1.2 * Math.max(0, 1 - (T - at) / 2);
  const roleSize = role.length > 18 ? 58 : role.length > 12 ? 66 : 80;
  return (
    <At x={540} y={215} s={(0.4 + 0.6 * s) * (1 - out)} r={-1.5 + wob} z={60}>
      <div
        style={{
          background: C.yellow,
          border: `6px solid ${C.ink}`,
          borderRadius: 999,
          padding: "22px 64px 26px",
          boxShadow: `0 0 0 10px ${C.cream}, 0 0 0 15px ${C.ink}, 0 22px 0 ${C.ink}`,
          fontFamily: FONT,
          textAlign: "center",
          color: C.ink,
          minWidth: 760,
        }}
      >
        <div style={{ fontSize: 50, fontWeight: 700, lineHeight: 1.1 }}>{prefix}</div>
        <div style={{ fontSize: roleSize, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>{role}</div>
      </div>
    </At>
  );
};

/* ---------- Top headline pinned card ---------- */
export const Headline: React.FC<{
  T: number;
  at: number;
  until?: number;
  text: React.ReactNode;
  bg?: string;
  color?: string;
  r?: number;
  size?: number;
}> = ({ T, at, until = 9999, text, bg = C.paper, color = C.ink, r = -1.5, size = 54 }) => {
  if (T < at || T >= until + 0.25) return null;
  const s = pop(T, at, { damping: 10, stiffness: 230 });
  const out = T > until ? Math.min(1, (T - until) / 0.25) : 0;
  return (
    <At x={540} y={205 - out * 260} s={0.5 + 0.5 * s} r={r + Math.sin(T * 2.2) * 0.8} z={55}>
      <Card pin bg={bg} pad="26px 44px" style={{ maxWidth: 940 }}>
        <div style={{ fontSize: size, fontWeight: 800, color, textAlign: "center", lineHeight: 1.12 }}>{text}</div>
      </Card>
    </At>
  );
};

/* ---------- Speech bubble ---------- */
export const Bubble: React.FC<{
  children: React.ReactNode;
  tail?: "left" | "right" | "down";
  bg?: string;
  pad?: string;
}> = ({ children, tail = "down", bg = C.paper, pad = "16px 26px" }) => (
  <div style={{ position: "relative", display: "inline-block" }}>
    <div
      style={{
        background: bg,
        border: `5px solid ${C.ink}`,
        borderRadius: 28,
        padding: pad,
        fontFamily: FONT,
        fontWeight: 800,
        color: C.ink,
        boxShadow: `0 7px 0 ${C.ink}`,
        whiteSpace: "nowrap",
        position: "relative",
        zIndex: 2,
      }}
    >
      {children}
    </div>
    <svg
      width="60"
      height="46"
      viewBox="0 0 60 46"
      style={{
        position: "absolute",
        bottom: -36,
        left: tail === "left" ? 24 : tail === "right" ? undefined : "50%",
        right: tail === "right" ? 24 : undefined,
        marginLeft: tail === "down" ? -30 : 0,
        zIndex: 3,
        transform: tail === "right" ? "scaleX(-1)" : undefined,
      }}
    >
      <path d="M8 0 L44 0 L10 42 Z" fill={bg} stroke={C.ink} strokeWidth="5" strokeLinejoin="round" />
      <rect x="4" y="-6" width="46" height="9" fill={bg} />
    </svg>
  </div>
);

/* ---------- Document / paper sheet ---------- */
export const Paper: React.FC<{
  w?: number;
  h?: number;
  title?: React.ReactNode;
  titleSize?: number;
  lines?: number;
  seal?: boolean;
  sign?: number; // 0..1 signature draw progress
  bg?: string;
  children?: React.ReactNode;
}> = ({ w = 360, h = 460, title, titleSize = 44, lines = 6, seal = false, sign = 0, bg = C.paper, children }) => (
  <div
    style={{
      position: "relative",
      width: w,
      height: h,
      background: bg,
      border: `5px solid ${C.ink}`,
      borderRadius: 14,
      boxShadow: `10px 12px 0 rgba(26,18,8,0.9)`,
      fontFamily: FONT,
      color: C.ink,
      overflow: "hidden",
    }}
  >
    {title && (
      <div style={{ padding: "26px 24px 8px", fontSize: titleSize, fontWeight: 800, lineHeight: 1.05 }}>{title}</div>
    )}
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: lines }).map((_, i) => (
        <line
          key={i}
          x1={26}
          x2={w - 26 - (i % 3) * 40}
          y1={h * 0.42 + i * (h * 0.075)}
          y2={h * 0.42 + i * (h * 0.075)}
          stroke={C.ink}
          strokeWidth={4}
          strokeLinecap="round"
          opacity={0.75}
        />
      ))}
      {sign > 0 && (
        <path
          d={`M30 ${h - 70} c20 -40 40 30 60 -6 s30 -30 40 10 s30 -20 50 0`}
          fill="none"
          stroke={C.blue}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={300}
          strokeDashoffset={300 * (1 - sign)}
        />
      )}
      {seal && (
        <g transform={`translate(${w - 80}, ${h - 80})`}>
          <path d="M-14 20 L-22 52 L-6 44 L2 56 L6 22 Z" fill={C.yellow} stroke={C.ink} strokeWidth="3.5" />
          <path d="M14 20 L22 52 L6 44 L-2 56 L-6 22 Z" fill={C.yellow} stroke={C.ink} strokeWidth="3.5" />
          <circle r="32" fill="#B5352B" stroke={C.ink} strokeWidth="4" />
          <circle r="20" fill="none" stroke="#7E1F18" strokeWidth="4" />
        </g>
      )}
    </svg>
    {children}
  </div>
);

/* ---------- Radial burst lines (impact) ---------- */
export const Burst: React.FC<{ T: number; at: number; x: number; y: number; r?: number; color?: string; n?: number }> = ({
  T,
  at,
  x,
  y,
  r = 160,
  color = C.ink,
  n = 10,
}) => {
  const d = T - at;
  if (d < 0 || d > 0.5) return null;
  const p = d / 0.5;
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
        const r1 = r * (0.75 + p * 0.75);
        return (
          <line
            key={i}
            x1={Math.cos(a) * r0}
            y1={Math.sin(a) * r0}
            x2={Math.cos(a) * r1}
            y2={Math.sin(a) * r1}
            stroke={color}
            strokeWidth={9 * (1 - p) + 2}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
};

/* ---------- Confetti ---------- */
export const Confetti: React.FC<{ T: number; at: number; x?: number; y?: number; n?: number; spread?: number }> = ({
  T,
  at,
  x = 540,
  y = 700,
  n = 34,
  spread = 520,
}) => {
  const d = T - at;
  if (d < 0 || d > 2.4) return null;
  const cols = [C.yellow, C.red, C.teal, C.blue, C.paper, C.orange];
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
              width: 16 + seed2 * 10,
              height: 26,
              background: cols[i % cols.length],
              border: `3px solid ${C.ink}`,
              borderRadius: 4,
              transform: `rotate(${rot}deg)`,
              opacity: Math.max(0, 1 - Math.max(0, d - 1.8) / 0.6),
              zIndex: 80,
            }}
          />
        );
      })}
    </>
  );
};

/* ---------- Emoji-like icon glyph in a circle ---------- */
export const Coin: React.FC<{ size?: number }> = ({ size = 70 }) => (
  <svg width={size} height={size} viewBox="0 0 70 70">
    <circle cx="35" cy="38" r="30" fill="#C9930A" stroke={C.ink} strokeWidth="5" />
    <circle cx="35" cy="33" r="30" fill={C.yellow} stroke={C.ink} strokeWidth="5" />
    <text x="35" y="46" textAnchor="middle" fontSize="36" fontWeight="900" fontFamily="Arial" fill={C.ink}>
      €
    </text>
  </svg>
);
