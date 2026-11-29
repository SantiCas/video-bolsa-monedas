import React from "react";
import { C } from "../theme";

export type Mood = "happy" | "sad" | "worried" | "shock" | "dizzy" | "dead" | "smug" | "angry";

export interface Pose {
  /** shoulder angle in degrees: 0 = arm down, 90 = horizontal out, 180 = straight up */
  aL?: number;
  aR?: number;
  /** elbow bend in degrees (positive bends forearm upward/inward) */
  eL?: number;
  eR?: number;
  /** walk cycle phase (radians); amplitude via walk */
  walk?: number;
  walkAmp?: number;
  /** vertical squash 1 = normal, 0.3 = flattened */
  squash?: number;
  /** knee bend 0..1 */
  knee?: number;
  /** body lean degrees */
  lean?: number;
  /** jump offset (px, positive = up) */
  jump?: number;
}

export interface MonigoteProps extends Pose {
  x: number;
  y: number; // feet position
  s?: number;
  face?: 1 | -1;
  shirt?: string;
  hair?: string;
  mood?: Mood;
  cap?: string;
  sweat?: boolean;
  o?: number;
  z?: number;
  children?: React.ReactNode; // extra SVG drawn in local coords
}

const ARM = 46; // upper arm
const FORE = 44;
const SH_Y = -186;
const SH_X = 36;

const rad = (d: number) => (d * Math.PI) / 180;

/** Returns local coords (before facing/scale) of shoulder, elbow and hand. side: -1 left, 1 right */
export const armPts = (side: -1 | 1, a: number, e: number, hipShift = 0) => {
  const sx = side * SH_X;
  const sy = SH_Y + hipShift;
  const ex = sx + side * Math.sin(rad(a)) * ARM;
  const ey = sy + Math.cos(rad(a)) * ARM;
  const a2 = a + e;
  const hx = ex + side * Math.sin(rad(a2)) * FORE;
  const hy = ey + Math.cos(rad(a2)) * FORE;
  return { sx, sy, ex, ey, hx, hy };
};

/** Global position of a hand given monigote props (used to attach held items). */
export const handPos = (m: MonigoteProps, side: -1 | 1) => {
  const s = m.s ?? 1;
  const face = m.face ?? 1;
  const sq = m.squash ?? 1;
  const knee = m.knee ?? 0;
  const drop = knee * 40;
  const p = armPts(side, side === -1 ? m.aL ?? 10 : m.aR ?? 10, side === -1 ? m.eL ?? 0 : m.eR ?? 0, drop);
  return {
    x: m.x + p.hx * s * face * (1 + (1 - sq) * 0.6),
    y: m.y - (m.jump ?? 0) + p.hy * s * sq,
  };
};

const Face: React.FC<{ mood: Mood }> = ({ mood }) => {
  const k = C.ink;
  const eyes = () => {
    if (mood === "dead")
      return (
        <g stroke={k} strokeWidth="5" strokeLinecap="round">
          <path d="M-22 -258 l12 12 M-10 -258 l-12 12" />
          <path d="M10 -258 l12 12 M22 -258 l-12 12" />
        </g>
      );
    if (mood === "dizzy")
      return (
        <g stroke={k} strokeWidth="3.5" fill="none" strokeLinecap="round">
          <path d="M-16 -252 m-8 0 a8 8 0 1 1 8 8 a5 5 0 1 1 -5 -5" />
          <path d="M16 -252 m-8 0 a8 8 0 1 1 8 8 a5 5 0 1 1 -5 -5" />
        </g>
      );
    if (mood === "shock")
      return (
        <g fill="#fff" stroke={k} strokeWidth="4">
          <circle cx="-16" cy="-254" r="9" />
          <circle cx="16" cy="-254" r="9" />
          <circle cx="-16" cy="-254" r="3.5" fill={k} />
          <circle cx="16" cy="-254" r="3.5" fill={k} />
        </g>
      );
    if (mood === "smug" || mood === "happy")
      return (
        <g stroke={k} strokeWidth="5" fill="none" strokeLinecap="round">
          <path d="M-24 -252 q8 -10 16 0" />
          <path d="M8 -252 q8 -10 16 0" />
        </g>
      );
    return (
      <g fill={k}>
        <ellipse cx="-16" cy="-254" rx="5" ry="7" />
        <ellipse cx="16" cy="-254" rx="5" ry="7" />
      </g>
    );
  };
  const brows = () => {
    if (mood === "worried" || mood === "sad")
      return (
        <g stroke={k} strokeWidth="4.5" strokeLinecap="round">
          <path d="M-26 -266 L-8 -272" />
          <path d="M26 -266 L8 -272" />
        </g>
      );
    if (mood === "angry")
      return (
        <g stroke={k} strokeWidth="5" strokeLinecap="round">
          <path d="M-26 -272 L-8 -264" />
          <path d="M26 -272 L8 -264" />
        </g>
      );
    return null;
  };
  const mouth = () => {
    switch (mood) {
      case "happy":
        return <path d="M-18 -234 q18 22 36 0 z" fill="#7A2318" stroke={k} strokeWidth="4.5" strokeLinejoin="round" />;
      case "smug":
        return <path d="M-14 -232 q16 10 30 -4" fill="none" stroke={k} strokeWidth="5" strokeLinecap="round" />;
      case "sad":
        return <path d="M-14 -226 q14 -12 28 0" fill="none" stroke={k} strokeWidth="5" strokeLinecap="round" />;
      case "worried":
        return <path d="M-16 -230 q6 -6 12 0 t12 0 t10 0" fill="none" stroke={k} strokeWidth="4.5" strokeLinecap="round" />;
      case "shock":
        return <ellipse cx="0" cy="-228" rx="10" ry="13" fill="#7A2318" stroke={k} strokeWidth="4.5" />;
      case "angry":
        return <path d="M-16 -228 h32" stroke={k} strokeWidth="6" strokeLinecap="round" />;
      case "dizzy":
        return <path d="M-14 -230 q7 -8 14 0 t14 0" fill="none" stroke={k} strokeWidth="4.5" strokeLinecap="round" />;
      case "dead":
        return <path d="M-12 -228 h24" stroke={k} strokeWidth="5" strokeLinecap="round" />;
    }
  };
  return (
    <>
      {brows()}
      {eyes()}
      <ellipse cx="-27" cy="-238" rx="7" ry="4.5" fill="#E8897A" opacity="0.6" />
      <ellipse cx="27" cy="-238" rx="7" ry="4.5" fill="#E8897A" opacity="0.6" />
      {mouth()}
    </>
  );
};

export const Monigote: React.FC<MonigoteProps> = (p) => {
  const {
    x,
    y,
    s = 1,
    face = 1,
    shirt = C.teal,
    hair = "#3B2414",
    mood = "happy",
    cap,
    sweat,
    o = 1,
    z = 10,
    aL = 12,
    aR = 12,
    eL = 0,
    eR = 0,
    walk = 0,
    walkAmp = 0,
    squash = 1,
    knee = 0,
    lean = 0,
    jump = 0,
    children,
  } = p;
  const k = C.ink;
  const drop = knee * 40;
  const fL = Math.sin(walk) * 26 * walkAmp;
  const fR = -Math.sin(walk) * 26 * walkAmp;
  const liftL = Math.max(0, Math.cos(walk)) * 16 * walkAmp;
  const liftR = Math.max(0, -Math.cos(walk)) * 16 * walkAmp;
  const bob = Math.abs(Math.sin(walk)) * 6 * walkAmp;
  const L = armPts(-1, aL, eL, drop);
  const R = armPts(1, aR, eR, drop);
  const hipY = -104 + drop;
  const kneeOut = knee * 30;
  const limb = (d: string, key: string) => (
    <g key={key}>
      <path d={d} stroke={k} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={shirt} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );
  const leg = (side: -1 | 1, fx: number, lift: number) => {
    const hx = side * 18;
    const footX = side * 24 + fx;
    const kx = (hx + footX) / 2 + side * kneeOut;
    const ky = (hipY - lift) / 2 - 4;
    return (
      <g key={`leg${side}`}>
        <path
          d={`M${hx} ${hipY} Q${kx} ${ky} ${footX} ${-lift}`}
          stroke={k}
          strokeWidth="12.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={`M${hx} ${hipY} Q${kx} ${ky} ${footX} ${-lift}`}
          stroke="#1E293B"
          strokeWidth="5.5"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx={footX + face * 0 + side * 4} cy={-lift + 2} rx="16" ry="8" fill={k} />
      </g>
    );
  };

  const vbW = 260;
  const vbH = 360;
  return (
    <svg
      width={vbW * s}
      height={vbH * s}
      viewBox={`${-vbW / 2} ${-vbH + 30} ${vbW} ${vbH}`}
      style={{
        position: "absolute",
        left: x - (vbW / 2) * s,
        top: y - jump - (vbH - 30) * s,
        overflow: "visible",
        opacity: o,
        zIndex: z,
      }}
    >
      <g transform={`scale(${face * (1 + (1 - squash) * 0.6)}, ${squash})`}>
        {/* ground shadow */}
        <ellipse cx="0" cy="4" rx={46 + jump * -0.05} ry="8" fill="rgba(13,27,62,0.14)" transform={`translate(0 ${jump / Math.max(0.3, squash)})`} />
        <g transform={`translate(0 ${-bob}) rotate(${lean} 0 ${hipY})`}>
          {leg(-1, fL, liftL)}
          {leg(1, fR, liftR)}
          {/* back arm */}
          {limb(`M${L.sx} ${L.sy} L${L.ex} ${L.ey} L${L.hx} ${L.hy}`, "aL")}
          {/* torso */}
          <rect x="-40" y={-206 + drop} width="80" height={110} rx="34" fill={shirt} stroke={k} strokeWidth="4" />
          <path d={`M-30 ${-130 + drop} q30 12 60 0`} stroke="rgba(0,0,0,0.18)" strokeWidth="10" fill="none" strokeLinecap="round" />
          {/* head */}
          <g transform={`translate(0 ${drop})`}>
            <circle cx="0" cy="-250" r="44" fill={C.skin} stroke={k} strokeWidth="4" />
            <path d="M-30 -282 q30 -30 62 -2 q8 10 10 22 q-20 -16 -44 -14 q-18 2 -34 12 q-4 -8 6 -18 z" fill={hair} stroke={k} strokeWidth="3.5" strokeLinejoin="round" />
            {cap && (
              <g>
                <path d="M-42 -268 q42 -50 84 0 z" fill={cap} stroke={k} strokeWidth="3.5" strokeLinejoin="round" />
                <path d="M30 -270 h36 q4 8 -6 10 h-34 z" fill={cap} stroke={k} strokeWidth="3.5" strokeLinejoin="round" />
              </g>
            )}
            <Face mood={mood} />
            {sweat && (
              <path d="M52 -280 q8 14 0 20 q-8 -6 0 -20 z" fill="#8FD3FF" stroke={k} strokeWidth="3" />
            )}
          </g>
          {/* front arm */}
          {limb(`M${R.sx} ${R.sy} L${R.ex} ${R.ey} L${R.hx} ${R.hy}`, "aR")}
          <circle cx={L.hx} cy={L.hy} r="10.5" fill={C.skin} stroke={k} strokeWidth="3.5" />
          <circle cx={R.hx} cy={R.hy} r="10.5" fill={C.skin} stroke={k} strokeWidth="3.5" />
          {children}
        </g>
      </g>
    </svg>
  );
};
