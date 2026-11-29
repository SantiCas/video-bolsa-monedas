import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ASESOR, Avatar, TEAM } from "./components/Team";
import { At, Sticker } from "./components/Ui";
import { C } from "./theme";

const CleanDotBoard: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: C.kraft,
      backgroundImage: `radial-gradient(${C.dot} 2.2px, transparent 2.4px)`,
      backgroundSize: "38px 38px",
      backgroundPosition: "19px 19px",
    }}
  >
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 55% 52%, rgba(255,255,255,0.72) 0%, transparent 60%, rgba(0, 42, 115, 0.09) 100%)",
      }}
    />
  </AbsoluteFill>
);

/** Clean Thumbnail 1: Large Santi portrait on right + House, Coins, Keys & 5 Specialists orbiting on left */
export const Miniatura01: React.FC = () => {
  const arcPts = [
    { x: 205, y: 690 },
    { x: 420, y: 585 },
    { x: 660, y: 555 },
    { x: 165, y: 945 },
    { x: 235, y: 1205 },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CleanDotBoard />

      {/* Subtle glowing RE/MAX orbital rings */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="santiGlow" cx="65%" cy="55%" r="42%">
            <stop offset="0%" stopColor="#DCE8FC" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#DCE8FC" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#DCE8FC" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="700" cy="1060" r="460" fill="url(#santiGlow)" />
        <ellipse
          cx="540"
          cy="960"
          rx="410"
          ry="370"
          fill="none"
          stroke={C.remaxBlue}
          strokeWidth="3.5"
          strokeDasharray="14 14"
          opacity="0.28"
          transform="rotate(-14 540 960)"
        />
        <ellipse
          cx="560"
          cy="980"
          rx="330"
          ry="290"
          fill="none"
          stroke={C.remaxRed}
          strokeWidth="3"
          strokeDasharray="10 16"
          opacity="0.24"
          transform="rotate(12 560 980)"
        />
      </svg>

      {/* Center-left House + Moneybag + Keys */}
      <At x={355} y={955} z={8}>
        <Sticker src="props/house.png" w={355} />
      </At>
      <At x={215} y={1105} r={-6} z={10}>
        <Sticker src="props/moneybag.png" w={165} />
      </At>
      <At x={475} y={1125} r={14} z={10}>
        <Sticker src="props/keys.png" w={115} />
      </At>

      {/* 5 Specialist circular tokens converging */}
      {TEAM.map((m, i) => (
        <At key={m.id} x={arcPts[i].x} y={arcPts[i].y} z={12}>
          <Avatar m={m} size={138} round glow={0.35} />
        </At>
      ))}

      {/* Large cut-out Real Estate Professional (Santi with RE/MAX pin) on right */}
      <At x={735} y={1095} z={20}>
        <Img
          src={staticFile(ASESOR.img)}
          style={{
            width: 680,
            height: 680,
            objectFit: "contain",
            filter: "drop-shadow(0 24px 44px rgba(13, 27, 62, 0.24))",
          }}
        />
      </At>
    </AbsoluteFill>
  );
};

/** Clean Thumbnail 2: Isometric Soccer Pitch + 5 Specialists swirling into Santi Hero Card */
export const Miniatura02: React.FC = () => {
  const pitchSpots = [
    { x: 250, y: 1090 },
    { x: 430, y: 1020 },
    { x: 210, y: 1265 },
    { x: 520, y: 1295 },
    { x: 830, y: 1250 },
  ];

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <CleanDotBoard />

      {/* Isometric Futsal Pitch */}
      <At x={530} y={1205} s={0.96} z={4}>
        <svg width="1000" height="620" viewBox="0 0 1000 620">
          <polygon points="150,40 850,40 990,600 10,600" transform="translate(0 22)" fill="rgba(13,27,62,0.16)" />
          <polygon points="150,40 850,40 990,600 10,600" fill={C.green} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <polygon
              key={i}
              points={`${150 + i * 100},40 ${200 + i * 100},40 ${10 + (i + 0.5) * 140},600 ${10 + i * 140},600`}
              fill={C.greenDark}
              opacity={i % 2 ? 0 : 0.32}
            />
          ))}
          <polygon points="175,62 825,62 955,578 45,578" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinejoin="round" />
          <line x1="500" y1="62" x2="500" y2="578" stroke="#fff" strokeWidth="5.5" />
          <ellipse cx="500" cy="320" rx="110" ry="62" fill="none" stroke="#fff" strokeWidth="5.5" />
        </svg>
      </At>

      {/* Golden & RE/MAX Blue fusion vortex */}
      <svg width="1080" height="1920" style={{ position: "absolute", inset: 0, zIndex: 6, pointerEvents: "none" }}>
        <ellipse cx="520" cy="1120" rx="330" ry="130" fill="none" stroke={C.yellow} strokeWidth="6" strokeDasharray="24 14" opacity="0.85" />
        <ellipse cx="550" cy="1050" rx="250" ry="95" fill="none" stroke={C.remaxBlue} strokeWidth="5" strokeDasharray="18 12" opacity="0.65" />
      </svg>

      {/* Soccer ball */}
      <At x={385} y={1175} z={9}>
        <svg width="78" height="78" viewBox="-32 -32 64 64" style={{ filter: "drop-shadow(0 10px 14px rgba(13,27,62,0.28))" }}>
          <circle r="28" fill="#fff" stroke={C.ink} strokeWidth="4.5" />
          <polygon points="0,-10 10,-3 6,9 -6,9 -10,-3" fill={C.ink} />
          <path d="M0 -10 V-27 M10 -3 L26 -8 M6 9 L15 23 M-6 9 L-15 23 M-10 -3 L-26 -8" stroke={C.ink} strokeWidth="3.2" />
        </svg>
      </At>

      {/* 5 Specialist avatars on the pitch */}
      {TEAM.map((m, i) => (
        <At key={m.id} x={pitchSpots[i].x} y={pitchSpots[i].y} z={12}>
          <Avatar m={m} size={126} round glow={0.3} />
        </At>
      ))}

      {/* Prominent Santi RE/MAX Professional Badge emerging on right */}
      <At x={720} y={865} r={2} z={20}>
        <div
          style={{
            padding: 16,
            borderRadius: 92,
            background: C.white,
            boxShadow: "0 26px 56px rgba(0, 42, 115, 0.26), 0 0 0 6px rgba(0, 61, 165, 0.16)",
          }}
        >
          <Avatar m={ASESOR} size={430} glow={0.7} />
        </div>
      </At>
    </AbsoluteFill>
  );
};
