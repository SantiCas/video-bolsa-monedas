import React from "react";
import { arc, ease, kf, lerp, pop, shake } from "../anim";
import { BUYER, Glyph, held, hop, idle, OWNER, walker } from "../components/Kit";
import { Monigote, MonigoteProps } from "../components/Monigote";
import { ASESOR, Avatar, DOCK_Y, slotX, TEAM } from "../components/Team";
import { At, Bubble, Burst, Confetti, Headline, Paper, Sticker, Tag } from "../components/Ui";
import { C, FONT } from "../theme";

/* ===================== I: Fútbol (89.6 – 97.45) ===================== */
const ROLL = [89.7, 90.5, 91.4, 92.7, 93.4];
const NAME_POS = [
  [230, 700],
  [850, 700],
  [200, 1010],
  [880, 1010],
  [540, 560],
];
const EXIT_AT = 94.2;
const SPOTS = [
  [330, 840],
  [760, 830],
  [545, 990],
  [300, 1150],
  [790, 1150],
];
const PASSES = [2, 0, 3, 2, 1, 4, 2, 0, 1];
const PASS_T0 = 95.0;
const PASS_DT = 0.2;

const Pitch: React.FC = () => (
  <svg width="1000" height="620" viewBox="0 0 1000 620">
    <polygon points="150,40 850,40 990,600 10,600" transform="translate(0 20)" fill="rgba(13,27,62,0.16)" />
    <polygon points="150,40 850,40 990,600 10,600" fill={C.green} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <polygon
        key={i}
        points={`${150 + i * 100},40 ${200 + i * 100},40 ${10 + (i + 0.5) * 140},600 ${10 + i * 140},600`}
        fill={C.greenDark}
        opacity={i % 2 ? 0 : 0.35}
      />
    ))}
    <polygon points="175,62 825,62 955,578 45,578" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
    <line x1="500" y1="62" x2="500" y2="578" stroke="#fff" strokeWidth="6" />
    <ellipse cx="500" cy="320" rx="110" ry="62" fill="none" stroke="#fff" strokeWidth="6" />
    <path d="M905 255 h60 l14 130 h-60 z" fill="rgba(255,255,255,0.35)" stroke="#fff" strokeWidth="6" />
    <path d="M95 255 h-60 l-14 130 h60 z" fill="rgba(255,255,255,0.35)" stroke="#fff" strokeWidth="6" />
  </svg>
);

const Ball: React.FC<{ rot: number }> = ({ rot }) => (
  <svg width="64" height="64" viewBox="-32 -32 64 64" style={{ transform: `rotate(${rot}deg)` }}>
    <circle r="28" fill="#fff" stroke={C.ink} strokeWidth="5" />
    <polygon points="0,-10 10,-3 6,9 -6,9 -10,-3" fill={C.ink} />
    <path d="M0 -10 V-27 M10 -3 L26 -8 M6 9 L15 23 M-6 9 L-15 23 M-10 -3 L-26 -8" stroke={C.ink} strokeWidth="3.5" />
  </svg>
);

export const SceneI: React.FC<{ T: number }> = ({ T }) => {
  const ownerOut = ease(T, 93.9, 94.25);
  const owner: MonigoteProps = {
    ...OWNER,
    x: 540,
    y: 1330,
    s: 1.25 * (1 - ownerOut) + 0.0001,
    mood: T < 91.4 ? "happy" : T < 93.0 ? "worried" : "shock",
    sweat: T > 91.4,
    aR: 120 + Math.sin(T * 9) * 20,
    eR: 60,
    aL: T > 92.7 ? 165 : 30,
    ...idle(T),
    jump: ROLL.reduce((a, r) => a + hop(T, r, 30, 0.3), 0),
  };
  const pitchS = T > 93.95 ? pop(T, 93.95, { damping: 10 }) : 0;
  const playerPos = (i: number) => {
    const at = EXIT_AT + i * 0.16;
    const sx = slotX(i, 5);
    const sy = DOCK_Y - 27;
    const [tx, ty] = SPOTS[i];
    const run = T > at + 0.5 ? { x: Math.sin(T * 4 + i * 1.7) * 26, y: Math.cos(T * 3.3 + i) * 14 } : { x: 0, y: 0 };
    if (T < at) return { x: sx, y: sy, s: 0.85 };
    const p = ease(T, at, at + 0.5);
    const pt = arc(p, sx, sy, tx, ty, 300);
    return { x: pt.x + run.x, y: pt.y + run.y, s: lerp(0.85, 1, p) };
  };
  // ball
  const passIdx = Math.floor((T - PASS_T0) / PASS_DT);
  let ball = { x: SPOTS[2][0], y: SPOTS[2][1] + 60, rot: 0 };
  if (T >= PASS_T0) {
    if (passIdx < PASSES.length - 1) {
      const a = playerPos(PASSES[passIdx]);
      const b = playerPos(PASSES[passIdx + 1]);
      const p = (T - PASS_T0 - passIdx * PASS_DT) / PASS_DT;
      const pt = arc(p, a.x, a.y + 60, b.x, b.y + 60, 90);
      ball = { ...pt, rot: T * 900 };
    } else {
      const shotAt = PASS_T0 + (PASSES.length - 1) * PASS_DT;
      const a = playerPos(PASSES[PASSES.length - 1]);
      const p = ease(T, shotAt, shotAt + 0.3, (t) => t);
      const pt = arc(p, a.x, a.y + 60, 945, 950, 140);
      ball = { ...pt, rot: T * 1400 };
    }
  }
  const goalAt = PASS_T0 + (PASSES.length - 1) * PASS_DT + 0.3;
  return (
    <>
      {ownerOut < 1 && <Monigote {...owner} z={10} />}
      {ROLL.map((r, i) =>
        T > r && T < 94.2 ? (
          <At key={i} x={NAME_POS[i][0]} y={NAME_POS[i][1] + Math.sin(T * 4 + i) * 8} s={pop(T, r, { damping: 7 }) * (1 - ownerOut)} r={i % 2 ? 5 : -5} z={12}>
            <Tag text={TEAM[i].label === "Closer" ? "Negociador" : TEAM[i].label} bg={i % 2 ? C.paper : C.yellow} size={44} />
          </At>
        ) : null
      )}
      {pitchS > 0 && (
        <At x={540} y={1000} s={pitchS} z={3}>
          <Pitch />
        </At>
      )}
      {T >= EXIT_AT &&
        TEAM.map((m, i) => {
          const p = playerPos(i);
          return (
            <At key={m.id} x={p.x} y={p.y} s={p.s} z={10 + Math.round(p.y / 100)}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <Avatar m={m} size={150} round />
                <div style={{ marginTop: -12, background: C.ink, color: C.paper, fontFamily: FONT, fontWeight: 800, fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>
                  {i + 1}
                </div>
              </div>
            </At>
          );
        })}
      {T >= 94.9 && (
        <At x={ball.x} y={ball.y} z={30}>
          <Ball rot={ball.rot} />
        </At>
      )}
      {T > goalAt && (
        <At x={700} y={620 + shake(T, goalAt, 12)} s={pop(T, goalAt, { damping: 6 })} r={-8} z={40}>
          <Tag text="¡GOOOL!" bg={C.yellow} size={96} pad="6px 34px" />
        </At>
      )}
      <Burst T={T} at={goalAt} x={945} y={950} r={180} />
      <Confetti T={T} at={goalAt} x={900} y={900} n={26} />
      <Headline T={T} at={93.4} until={94.15} text="¡Cuánta gente!" size={60} />
      <Headline T={T} at={94.2} until={97.5} text="¡Podrías montar un partido!" bg={C.green} color={C.paper} size={50} />
    </>
  );
};

/* ===================== J: Caos (97.45 – 105.6) ===================== */
const MSGS = ["¿Me pasas los m²?", "¿Fotos el sábado?", "¿Subo el anuncio?", "¡Firma esto!", "¿Bajamos precio?"];

export const SceneJ: React.FC<{ T: number }> = ({ T }) => {
  const dt = Math.max(0, T - 97.45);
  const ang = dt * 1.0 + dt * dt * 0.38;
  const rad = 1 - ease(T, 104.85, 105.62, (t) => t * t);
  const dizzy = T > 103.3;
  const owner: MonigoteProps = {
    ...OWNER,
    x: 540 + (dizzy ? Math.sin(T * 7) * 20 : 0),
    y: 1360,
    s: 1.25,
    mood: T < 98.2 ? "worried" : dizzy ? "dizzy" : "shock",
    sweat: !dizzy,
    aR: 155,
    eR: 100,
    aL: T > 100.2 && T < 102.3 ? 75 + Math.sin(T * 10) * 20 : dizzy ? 165 : 20,
    eL: 0,
    lean: dizzy ? Math.sin(T * 7) * 10 : Math.sin(T * 30) * 2,
  };
  const hR = held(owner, 1);
  const notif = Math.floor(dt * 32);
  const life = [
    { t: "Trabajo", at: 103.3, x: 230 },
    { t: "Familia", at: 104.0, x: 540 },
    { t: "Vida", at: 104.6, x: 850 },
  ];
  return (
    <>
      <Monigote {...owner} z={10} />
      <At x={hR.x + 115 + Math.sin(T * 60) * 5} y={hR.y + 40} r={18 + Math.sin(T * 50) * 8} z={12}>
        <Sticker src="props/phone.png" w={110} border={4} />
      </At>
      {/* ring waves around phone */}
      {[0, 1].map((i) => {
        const ph = (dt * 2 + i * 0.5) % 1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: hR.x + 20 - ph * 60,
              top: hR.y - 30 - ph * 60,
              width: 120 + ph * 120,
              height: 120 + ph * 120,
              borderRadius: "50%",
              border: `6px solid ${C.red}`,
              opacity: 1 - ph,
              zIndex: 11,
            }}
          />
        );
      })}
      {/* orbiting team */}
      {TEAM.map((m, i) => {
        const a = ang + (i * Math.PI * 2) / 5;
        const x = 540 + Math.cos(a) * 400 * rad;
        const y = 930 + Math.sin(a) * 270 * rad;
        const talk = T > 97.8 && T < 104.8 && Math.sin(T * 2.6 + i * 1.9) > 0.15;
        return (
          <React.Fragment key={m.id}>
            <At x={x} y={y} s={pop(T, 97.5 + i * 0.08) * (0.4 + 0.6 * rad)} r={Math.sin(T * 8 + i) * 8} z={y > 930 ? 14 : 8}>
              <Avatar m={m} size={130} round />
            </At>
            {talk && (
              <At x={x} y={y - 120} s={0.85} z={20}>
                <Bubble pad="8px 18px">
                  <span style={{ fontSize: 30 }}>{Math.floor(T * 1.3 + i) % 3 === 0 ? "¡Riiing!" : MSGS[i]}</span>
                </Bubble>
              </At>
            )}
          </React.Fragment>
        );
      })}
      {/* notification counter */}
      {T > 97.6 && T < 103.2 && (
        <At x={890} y={430} s={pop(T, 97.6) * (1 + Math.max(0, Math.sin(T * 12)) * 0.08)} r={5} z={30}>
          <Tag text={notif >= 99 ? "99+ llamadas" : `${notif} llamadas`} bg={C.red} color={C.paper} size={40} />
        </At>
      )}
      {/* buyers leaving */}
      {T > 100.3 && T < 102.6 &&
        [0, 1].map((i) => {
          const w = walker(T, 100.7 + i * 0.25, 101.9 + i * 0.25, i ? 140 : 940, i ? -250 : 1330);
          return (
            <Monigote
              key={i}
              {...BUYER}
              shirt={i ? C.blue : C.orange}
              cap={i ? C.red : C.blue}
              x={w.x}
              y={1450}
              s={0.62}
              face={i ? -1 : 1}
              walk={w.walk}
              walkAmp={w.walkAmp}
              mood="sad"
              o={pop(T, 100.3)}
              z={16}
            />
          );
        })}
      {T > 100.4 && T < 101.2 && (
        <At x={870} y={1130} s={pop(T, 100.4, { damping: 7 })} z={20}>
          <Bubble tail="left" pad="6px 16px">
            <span style={{ fontSize: 30 }}>¿Hola…?</span>
          </Bubble>
        </At>
      )}
      {/* life items crossed out */}
      {life.map((l) =>
        T > l.at ? (
          <At key={l.t} x={l.x} y={470} s={pop(T, l.at, { damping: 7 })} r={l.x < 540 ? -5 : 5} z={25}>
            <div style={{ position: "relative" }}>
              <Tag text={l.t} bg={C.paper} size={46} />
              <svg width="260" height="90" viewBox="0 0 260 90" style={{ position: "absolute", left: "50%", top: "50%", marginLeft: -130, marginTop: -45 }}>
                <path d={`M20 70 L${20 + 220 * ease(T, l.at + 0.2, l.at + 0.35)} ${70 - 50 * ease(T, l.at + 0.2, l.at + 0.35)}`} stroke={C.red} strokeWidth="12" strokeLinecap="round" />
              </svg>
            </div>
          </At>
        ) : null
      )}
      <Headline T={T} at={97.5} until={100.1} text="Tu teléfono no para de sonar" size={48} />
      <Headline T={T} at={100.15} until={102.3} text="Sin tiempo para compradores" size={48} r={1.3} />
      <Headline T={T} at={102.35} until={103.25} text="…ni para tu vida" size={54} bg={C.red} color={C.paper} />
    </>
  );
};

/* ===================== K: Fusión → Asesor (105.6 – end) ===================== */
export const SceneK: React.FC<{ T: number }> = ({ T }) => {
  const up = ease(T, 109.2, 109.7);
  const cy = lerp(860, 690, up);
  const size = lerp(470, 330, up);
  const heroS = pop(T, 105.7, { damping: 8, stiffness: 160 });
  const owner: MonigoteProps = {
    ...OWNER,
    x: 300,
    y: 1420,
    s: 1.05,
    mood: "happy",
    aR: T > 110.6 && T < 111.7 ? 70 : T > 111.7 ? 150 + Math.sin(T * 12) * 20 : 20,
    eR: T > 110.6 && T < 111.7 ? 30 + Math.sin(T * 25) * 10 : 0,
    aL: T > 111.7 ? 150 + Math.sin(T * 12 + 1) * 20 : 14,
    ...idle(T),
    jump: hop(T, 111.8, 80) + hop(T, 112.3, 50),
  };
  const ownerIn = pop(T, 109.4, { damping: 10 });
  const hO = held(owner, -1);
  return (
    <>
      {/* RE/MAX editorial halo rays */}
      <At x={540} y={cy} s={heroS * (size / 470) * 1.1} r={T * 18} z={2}>
        <svg width="1100" height="1100" viewBox="-550 -550 1100 1100">
          {Array.from({ length: 20 }).map((_, k) => (
            <path key={k} d="M0 0 L-42 -530 L42 -530 Z" transform={`rotate(${(k * 360) / 20})`} fill={k % 2 ? "#CFE0FA" : "#FFFFFF"} opacity={0.7} />
          ))}
        </svg>
      </At>
      {/* team badges orbit */}
      {TEAM.map((m, i) => {
        const at = 108.1 + i * 0.12;
        if (T < at) return null;
        const a = T * 0.9 + (i * Math.PI * 2) / 5;
        const r = size * 0.78;
        return (
          <At key={m.id} x={540 + Math.cos(a) * r} y={cy + Math.sin(a) * r * 0.85} s={pop(T, at, { damping: 7 })} z={a % (Math.PI * 2) < Math.PI ? 6 : 4}>
            <Avatar m={m} size={size * 0.27} round />
          </At>
        );
      })}
      {/* Santi */}
      <At x={540} y={cy} s={0.2 + 0.8 * heroS} r={Math.sin(T * 1.8) * 1.2} z={8}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Avatar m={ASESOR} size={size} glow={0.85} />
          <div
            style={{
              marginTop: -26,
              position: "relative",
              zIndex: 3,
              background: C.remaxBlue,
              color: C.white,
              border: `3.5px solid ${C.white}`,
              boxShadow: "0 14px 32px rgba(0, 42, 115, 0.28)",
              fontFamily: FONT,
              fontWeight: 800,
              letterSpacing: "-0.015em",
              fontSize: lerp(48, 38, up),
              padding: "8px 34px",
              borderRadius: 999,
              whiteSpace: "nowrap",
            }}
          >
            Santi · Asesor Inmobiliario
          </div>
        </div>
      </At>
      {/* owner + escritura */}
      {T > 109.3 && (
        <>
          <Monigote {...owner} s={1.05 * ownerIn + 0.0001} z={10} />
          <At x={720} y={1230} s={pop(T, 109.5, { damping: 9 })} r={-4} z={9}>
            <Paper w={260} h={300} title="Escritura" titleSize={40} lines={4} sign={ease(T, 110.8, 111.6)} seal={T > 111.6} />
          </At>
          <At x={500} y={1030} s={pop(T, 110.2, { damping: 7 })} r={-3} z={12}>
            <Tag text="Tú solo vienes a firmar" bg={C.paper} size={42} />
          </At>
        </>
      )}
      {/* keys handed to owner */}
      {T > 111.2 && (() => {
        const p = ease(T, 111.2, 111.7);
        const pt = arc(p, 540, cy + 100, hO.x, hO.y, 160);
        return (
          <At x={pt.x} y={pt.y + 20} r={p * 540} z={14}>
            <Sticker src="props/keys.png" w={90} border={4} />
          </At>
        );
      })()}
      <Confetti T={T} at={111.7} y={800} n={40} />
      <Confetti T={T} at={105.75} y={860} n={30} />
      {T > 112.2 && (
        <At x={540} y={1495} s={pop(T, 112.2, { damping: 9 })} r={0} z={50}>
          <Tag text="Escríbeme y vendemos tu casa" bg={C.remaxRed} color={C.white} size={46} pad="15px 38px" />
        </At>
      )}
      <Burst T={T} at={105.7} x={540} y={860} r={380} n={16} />
    </>
  );
};

export { Glyph, kf, hop };
