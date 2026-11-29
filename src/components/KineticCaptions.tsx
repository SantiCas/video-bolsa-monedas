import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import manifest from "../audioManifest.json";
import { C, FONT, FPS } from "../theme";

interface Word {
  text: string;
  startSec: number;
  endSec: number;
}

export const KineticCaptions: React.FC = () => {
  const T = useCurrentFrame() / FPS;
  const groups = useMemo(() => {
    const ws = manifest.words as Word[];
    const res: { words: Word[]; start: number; end: number }[] = [];
    let cur: Word[] = [];
    ws.forEach((w, i) => {
      cur.push(w);
      const next = ws[i + 1];
      const gap = next ? next.startSec - w.endSec : 1;
      if (cur.length >= 3 || gap > 0.25 || !next) {
        res.push({ words: cur, start: cur[0].startSec, end: Math.min(w.endSec + 0.2, next ? next.startSec : w.endSec + 0.6) });
        cur = [];
      }
    });
    return res;
  }, []);
  const g = groups.find((x) => T >= x.start && T < x.end);
  if (!g) return null;
  const age = T - g.start;
  const s = Math.min(1, 0.85 + age * 2);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1490,
        display: "flex",
        justifyContent: "center",
        zIndex: 45,
        transform: `translateY(-50%) scale(${s})`,
      }}
    >
      <div
        style={{
          display: "flex",
          gap: 14,
          background: C.paper,
          border: `5px solid ${C.ink}`,
          borderRadius: 18,
          padding: "8px 22px",
          boxShadow: `0 7px 0 ${C.ink}`,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 46,
          color: C.ink,
        }}
      >
        {g.words.map((w, i) => {
          const on = T >= w.startSec;
          const active = T >= w.startSec && T < w.endSec + 0.05;
          return (
            <span
              key={i}
              style={{
                opacity: on ? 1 : 0.35,
                background: active ? C.yellow : "transparent",
                borderRadius: 10,
                padding: "0 8px",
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
