import React from "react";
import { Easing } from "remotion";
import { arc, ease, kf, lerp, pop, shake } from "../anim";
import { C, FONT } from "../theme";
import { handPos, MonigoteProps } from "./Monigote";

/** Character presets */
export const OWNER: Partial<MonigoteProps> = { shirt: C.remaxBlue, hair: "#2B1E16" };
export const BUYER: Partial<MonigoteProps> = { shirt: C.remaxRed, hair: "#0D1B3E", cap: "#1E293B" };

/** Walk helper: moves x between t0..t1 and drives the walk cycle */
export const walker = (T: number, t0: number, t1: number, x0: number, x1: number) => {
  const p = ease(T, t0, t1, Easing.inOut(Easing.quad));
  const moving = T > t0 && T < t1;
  return { x: lerp(x0, x1, p), walk: T * 15, walkAmp: moving ? 1 : 0 };
};

/** Idle life: subtle breathing / sway so nothing is ever static */
export const idle = (T: number, seed = 0) => ({
  lean: Math.sin(T * 2.6 + seed) * 2.5,
  jump: Math.max(0, Math.sin(T * 5.2 + seed)) * 2,
});

/** Hop: returns vertical offset for a celebratory jump at `at` */
export const hop = (T: number, at: number, h = 70, dur = 0.45) => {
  const d = T - at;
  if (d < 0 || d > dur) return 0;
  return Math.sin((d / dur) * Math.PI) * h;
};

/** Position of something held in a hand */
export const held = (m: MonigoteProps, side: -1 | 1) => handPos(m, side);

/* Thought cloud */
export const Thought: React.FC<{ w?: number; h?: number; children: React.ReactNode; tailDir?: -1 | 1 }> = ({
  w = 260,
  h = 200,
  children,
  tailDir = 1,
}) => (
  <div style={{ position: "relative", width: w, height: h }}>
    <svg width={w + 80} height={h + 90} viewBox={`-40 -10 ${w + 80} ${h + 90}`} style={{ position: "absolute", left: -40, top: -10 }}>
      <g fill={C.paper} stroke={C.ink} strokeWidth="5">
        <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2.2} />
        <circle cx={w * 0.18} cy={h * 0.25} r={h * 0.28} />
        <circle cx={w * 0.8} cy={h * 0.25} r={h * 0.26} />
        <circle cx={w * 0.5} cy={h * 0.12} r={h * 0.3} />
        <circle cx={w * 0.2} cy={h * 0.72} r={h * 0.26} />
        <circle cx={w * 0.8} cy={h * 0.74} r={h * 0.25} />
      </g>
      <ellipse cx={w / 2} cy={h / 2} rx={w / 2 - 6} ry={h / 2.2 - 6} fill={C.paper} />
      <circle cx={w / 2 + tailDir * 30} cy={h + 26} r="14" fill={C.paper} stroke={C.ink} strokeWidth="5" />
      <circle cx={w / 2 + tailDir * 52} cy={h + 58} r="8" fill={C.paper} stroke={C.ink} strokeWidth="4.5" />
    </svg>
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        fontFamily: FONT,
        fontWeight: 900,
        color: C.ink,
      }}
    >
      {children}
    </div>
  </div>
);

/* Big red "?" / "!" glyph */
export const Glyph: React.FC<{ ch: string; size?: number; color?: string }> = ({ ch, size = 90, color = C.red }) => (
  <span
    style={{
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: size,
      color,
      WebkitTextStroke: `${Math.max(3, size * 0.05)}px ${C.ink}`,
      paintOrder: "stroke fill",
      lineHeight: 1,
    }}
  >
    {ch}
  </span>
);

/* Down arrow */
export const ArrowDown: React.FC<{ size?: number; color?: string; up?: boolean }> = ({ size = 50, color = C.red, up }) => (
  <svg width={size} height={size} viewBox="0 0 50 50" style={{ transform: up ? "rotate(180deg)" : undefined }}>
    <path d="M17 4 H33 V26 H45 L25 47 L5 26 H17 Z" fill={color} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
  </svg>
);

/* Dust puffs behind running characters */
export const Dust: React.FC<{ T: number; t0: number; t1: number; xAt: (t: number) => number; y: number }> = ({
  T,
  t0,
  t1,
  xAt,
  y,
}) => {
  if (T < t0 || T > t1 + 0.6) return null;
  const puffs = [];
  for (let t = t0; t < Math.min(T, t1); t += 0.08) {
    const age = T - t;
    if (age > 0.6) continue;
    const p = age / 0.6;
    puffs.push(
      <div
        key={t.toFixed(2)}
        style={{
          position: "absolute",
          left: xAt(t) - 30 - p * 20,
          top: y - 40 - p * 40,
          width: 60 + p * 50,
          height: 60 + p * 50,
          borderRadius: "50%",
          background: C.cream,
          border: `4px solid ${C.ink}`,
          opacity: 1 - p,
          zIndex: 5,
        }}
      />
    );
  }
  return <>{puffs}</>;
};

/* Verified stamp mark */
export const VerifiedMark: React.FC<{ text?: string; color?: string; size?: number }> = ({
  text = "VERIFICADO",
  color = C.green,
  size = 230,
}) => (
  <svg width={size} height={size} viewBox="0 0 230 230">
    <circle cx="115" cy="115" r="100" fill="none" stroke={color} strokeWidth="12" />
    <circle cx="115" cy="115" r="80" fill="none" stroke={color} strokeWidth="5" />
    <path d="M70 118 L102 150 L162 86" fill="none" stroke={color} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
    <path id="vm" d="M30 115 A85 85 0 0 1 200 115" fill="none" />
    <text fontFamily={FONT} fontWeight="900" fontSize="26" fill={color} letterSpacing="3">
      <textPath href="#vm" startOffset="50%" textAnchor="middle">
        {text}
      </textPath>
    </text>
  </svg>
);

/* Rubber-stamp text slam (e.g. PAUSADO / TRATO) */
export const StampText: React.FC<{ T: number; at: number; text: string; color?: string; r?: number; size?: number }> = ({
  T,
  at,
  text,
  color = C.red,
  r = -12,
  size = 64,
}) => {
  if (T < at) return null;
  const s = kf(T, [
    [at, 2.4],
    [at + 0.12, 0.92],
    [at + 0.2, 1],
  ]);
  return (
    <div
      style={{
        transform: `rotate(${r}deg) scale(${s})`,
        opacity: kf(T, [
          [at, 0],
          [at + 0.08, 1],
        ]),
        border: `8px solid ${color}`,
        color,
        borderRadius: 14,
        padding: "4px 22px",
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        letterSpacing: "0.04em",
        background: "rgba(255,253,244,0.85)",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

export const flipCoin = (T: number) => Math.cos(T * 9);
export { arc, pop, shake, kf, ease, lerp };
