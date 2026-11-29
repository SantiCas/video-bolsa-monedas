import { Easing, interpolate, spring } from "remotion";
import { FPS } from "./theme";

/** Spring 0→1 that starts at absolute second `at`. */
export const pop = (
  T: number,
  at: number,
  cfg: { damping?: number; stiffness?: number; mass?: number } = {}
) =>
  spring({
    frame: (T - at) * FPS,
    fps: FPS,
    config: { damping: 11, stiffness: 190, mass: 0.7, ...cfg },
  });

/** Eased 0→1 between a and b (absolute seconds). */
export const ease = (
  T: number,
  a: number,
  b: number,
  fn: (t: number) => number = Easing.inOut(Easing.cubic)
) =>
  interpolate(T, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: fn,
  });

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Map T through keyframes [[t, v], ...] with clamping. */
export const kf = (T: number, frames: [number, number][], fn = Easing.inOut(Easing.cubic)) =>
  interpolate(
    T,
    frames.map((f) => f[0]),
    frames.map((f) => f[1]),
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: fn }
  );

/** Parabolic arc point between two points, p in 0..1 */
export const arc = (
  p: number,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  h: number
) => ({
  x: lerp(x0, x1, p),
  y: lerp(y0, y1, p) - Math.sin(Math.PI * p) * h,
});

/** Decaying kick after `at`, used for shakes / punches. */
export const kick = (T: number, at: number, dur = 0.35) => {
  const d = T - at;
  if (d < 0 || d > dur) return 0;
  return Math.exp(-d * 9) * (1 - d / dur);
};

export const shake = (T: number, at: number, amp = 14, dur = 0.4) =>
  kick(T, at, dur) * amp * Math.sin((T - at) * 70);

/** visible window helper */
export const inWin = (T: number, a: number, b: number) => T >= a && T < b;
