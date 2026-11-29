import React from "react";
import { arc, ease, kf, lerp, pop, shake } from "../anim";
import { ArrowDown, BUYER, Dust, Glyph, held, hop, idle, OWNER, StampText, walker } from "../components/Kit";
import { Monigote, MonigoteProps } from "../components/Monigote";
import { At, Bubble, Burst, Confetti, Headline, Paper, Sticker, Tag, TrabajoBanner } from "../components/Ui";
import { C, FONT } from "../theme";

const GROUND = 1330;

const Pen: React.FC = () => (
  <svg width="110" height="30" viewBox="0 0 110 30">
    <path d="M6 15 L22 6 H100 a6 6 0 0 1 0 18 H22 Z" fill={C.blue} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
    <path d="M6 15 L22 6 V24 Z" fill={C.yellow} stroke={C.ink} strokeWidth="4" strokeLinejoin="round" />
  </svg>
);

/* ===================== F: Arras (53.85 – 65.65) ===================== */
export const SceneF: React.FC<{ T: number }> = ({ T }) => {
  const run = walker(T, 56.15, 56.75, 830, 1400);
  const back = walker(T, 62.8, 63.6, 1400, 860);
  const buyerX = T < 56.15 ? 830 : T < 62.8 ? run.x : back.x;
  const buyerWalk = T < 62.8 ? run : back;
  const owner: MonigoteProps = {
    ...OWNER,
    x: T < 59.6 ? 250 : lerp(250, 190, ease(T, 59.6, 60)),
    y: GROUND,
    s: 1.2,
    mood: T < 55.5 ? "happy" : T < 56.8 ? "shock" : T < 59.7 ? "sad" : "happy",
    knee: T > 57.8 && T < 59.7 ? 0.45 : 0,
    aL: T > 64.4 ? 150 + Math.sin(T * 12) * 20 : 14,
    aR: T < 55.4 ? 60 : T > 64.4 ? 150 + Math.sin(T * 12 + 1) * 20 : 14,
    eR: T < 55.4 ? 20 : 0,
    ...idle(T),
    jump: hop(T, 64.5, 80),
  };
  const buyer: MonigoteProps = {
    ...BUYER,
    x: buyerX,
    y: GROUND,
    s: 1.2,
    face: T > 56.1 && T < 62.8 ? 1 : -1,
    walk: buyerWalk.walk * 1.4,
    walkAmp: buyerWalk.walkAmp,
    mood: T < 55.4 ? "happy" : T < 62.8 ? "smug" : "happy",
    aR: T < 55.5 ? 62 : T < 55.8 ? 175 : T > 64.4 ? 150 + Math.sin(T * 12) * 20 : 14,
    eR: T < 55.5 ? -5 : 0,
    lean: T > 56.1 && T < 56.8 ? 14 : idle(T, 1).lean,
    jump: hop(T, 64.55, 80),
  };
  const bH = held(buyer, 1);
  const showBuyer = T < 56.8 || T > 62.8;
  const tableOut = ease(T, 56.6, 56.9);
  const cal = T > 56.65 && T < 57.75;
  const pauseOn = T > 57.7 && T < 59.65;
  const contractS = T > 59.7 ? kf(T, [[59.7, 2.2], [59.86, 0.94], [59.98, 1]]) : 0;
  const tags = [
    { t: "Plazos", at: 61.3, x: 230, y: 640, bg: C.yellow, r: -8 },
    { t: "Obligaciones", at: 62.0, x: 850, y: 720, bg: C.paper, r: 7 },
    { t: "Penalizaciones", at: 62.6, x: 540, y: 1180, bg: C.red, r: -3, color: C.paper },
  ];
  return (
    <>
      {/* table + paper */}
      {tableOut < 1 && (
        <At x={540} y={1110} s={pop(T, 53.9) * (1 - tableOut)} z={6}>
          <svg width="520" height="250" viewBox="0 0 520 250">
            <rect x="60" y="40" width="22" height="200" fill="#8B5A2B" stroke={C.ink} strokeWidth="5" />
            <rect x="438" y="40" width="22" height="200" fill="#8B5A2B" stroke={C.ink} strokeWidth="5" />
            <rect x="10" y="20" width="500" height="40" rx="10" fill="#B07A44" stroke={C.ink} strokeWidth="6" />
          </svg>
        </At>
      )}
      {tableOut < 1 && (
        <At x={540} y={1020} s={1 - tableOut} r={-6} z={7}>
          <Paper w={170} h={120} lines={3} />
        </At>
      )}
      {/* pen */}
      {T < 55.5 && T > 53.9 && (
        <At x={bH.x - 40} y={bH.y} r={-20} z={14}>
          <Pen />
        </At>
      )}
      {T >= 55.5 && T < 56.3 && (() => {
        const p = ease(T, 55.5, 56.3);
        const pt = arc(p, bH.x, bH.y, 1250, 300, 380);
        return (
          <At x={pt.x} y={pt.y} r={p * 900} z={14}>
            <Pen />
          </At>
        );
      })()}
      {T > 55.6 && T < 56.5 && (
        <At x={860} y={720} s={pop(T, 55.6, { damping: 7 })} r={5} z={20}>
          <Bubble tail="left">
            <span style={{ fontSize: 46 }}>¡Mejor no!</span>
          </Bubble>
        </At>
      )}
      <Dust T={T} t0={56.15} t1={56.75} xAt={(t) => walker(t, 56.15, 56.75, 830, 1400).x - 40} y={GROUND} />
      {showBuyer && <Monigote {...buyer} z={10} />}
      <Monigote {...owner} z={10} />

      {/* calendar */}
      {cal && (
        <At x={600} y={760} s={pop(T, 56.65, { damping: 9 }) * (1 - ease(T, 57.55, 57.75))} r={-2} z={8}>
          <div style={{ position: "relative", width: 380, height: 420 }}>
            {[3, 2, 1, 0].map((k) => {
              const tearAt = 56.95 + (2 - k) * 0.25;
              const torn = k < 3 && T > tearAt;
              const p = torn ? ease(T, tearAt, tearAt + 0.45) : 0;
              return (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: C.paper,
                    border: `6px solid ${C.ink}`,
                    borderRadius: 18,
                    boxShadow: `0 10px 0 ${C.ink}`,
                    transform: `translate(${p * 500}px, ${-p * 200 + p * p * 700}px) rotate(${p * 70}deg)`,
                    opacity: 1 - p * 0.8,
                    overflow: "hidden",
                    fontFamily: FONT,
                    display: k < 3 && torn && p >= 1 ? "none" : "block",
                  }}
                >
                  <div style={{ background: C.red, height: 90, borderBottom: `6px solid ${C.ink}`, color: C.paper, fontWeight: 900, fontSize: 52, textAlign: "center", lineHeight: "90px" }}>
                    {k === 3 ? "MES 4" : `MES ${k + 1}`}
                  </div>
                  <svg width="380" height="320" viewBox="0 0 380 320">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <rect key={i} x={24 + (i % 5) * 68} y={24 + Math.floor(i / 5) * 66} width="52" height="50" rx="8" fill="none" stroke={C.ink} strokeWidth="4" opacity="0.5" />
                    ))}
                    {k < 3 && <path d="M60 40 L320 280 M320 40 L60 280" stroke={C.red} strokeWidth="18" strokeLinecap="round" />}
                  </svg>
                </div>
              );
            })}
          </div>
        </At>
      )}
      {T > 57.4 && T < 57.75 && (
        <At x={600} y={500} s={pop(T, 57.4, { damping: 6 })} r={-6} z={21}>
          <Tag text="−3 MESES" bg={C.red} color={C.paper} size={70} />
        </At>
      )}

      {/* campaign paused */}
      {pauseOn && (
        <>
          <At x={420} y={720} s={pop(T, 57.75)} r={-8} z={8}>
            <Sticker src="props/megaphone.png" w={260} filter={`grayscale(${ease(T, 58.1, 58.3)})`} />
          </At>
          <At x={800} y={760} s={pop(T, 57.85)} r={8} z={8}>
            <Sticker src="props/phone.png" w={170} filter={`grayscale(${ease(T, 58.4, 58.6)})`} />
          </At>
          <At x={420} y={720} z={9}>
            <StampText T={T} at={58.1} text="PAUSADO" />
          </At>
          <At x={800} y={760} z={9}>
            <StampText T={T} at={58.4} text="PAUSADO" r={10} />
          </At>
        </>
      )}

      {/* contract of arras */}
      {T > 59.7 && (
        <At x={560} y={820 + shake(T, 59.86, 10)} s={contractS} r={-2 + Math.sin(T * 2) * 1} z={12}>
          <div style={{ position: "relative" }}>
            <Paper w={420} h={520} title={<>Contrato<br />de Arras</>} titleSize={54} lines={5} seal={T > 64.0} sign={ease(T, 64.0, 64.8)} />
            {T > 64.0 && (
              <div style={{ position: "absolute", right: 30, bottom: 30, width: 110, height: 110, transform: `scale(${kf(T, [[64.0, 2.5], [64.15, 1]])})` }} />
            )}
          </div>
        </At>
      )}
      <Burst T={T} at={59.86} x={560} y={820} r={330} />
      <Burst T={T} at={64.05} x={700} y={1000} r={140} color={C.red} />
      {tags.map((tg) =>
        T > tg.at ? (
          <At
            key={tg.t}
            x={arc(ease(T, tg.at, tg.at + 0.35), 560, 820, tg.x, tg.y, 100).x}
            y={arc(ease(T, tg.at, tg.at + 0.35), 560, 820, tg.x, tg.y, 100).y + Math.sin(T * 3 + tg.x) * 6}
            s={pop(T, tg.at, { damping: 7 })}
            r={tg.r}
            z={14}
          >
            <Tag text={tg.t} bg={tg.bg} color={tg.color ?? C.ink} size={46} />
          </At>
        ) : null
      )}
      <Confetti T={T} at={64.5} y={700} n={24} />
      <Headline T={T} at={53.9} until={55.45} text="Justo antes de firmar…" />
      <Headline T={T} at={55.5} until={56.6} text="¡El comprador se arrepiente!" bg={C.red} color={C.paper} size={50} />
      <Headline T={T} at={56.65} until={57.65} text="3 meses perdidos" size={58} />
      <Headline T={T} at={57.7} until={59.6} text="Campaña parada" r={1.4} />
      <Headline T={T} at={59.7} until={63.85} text="Un compromiso por escrito" size={50} />
      <Headline T={T} at={63.9} until={65.7} text="Contrato de Arras" bg={C.yellow} size={60} r={1.5} />
    </>
  );
};

/* ===================== G: Abogado — crushed by papers (65.65 – 80.15) ===================== */
const DOCS = [
  { t: "¿5% o 10%?", at: 66.9, bg: C.remaxBlue, color: C.white, h: 78 },
  { t: "Nota Simple", at: 70.2, bg: C.paper, color: C.ink, h: 78 },
  { t: "Derramas", at: 72.45, bg: "#FCE8EA", color: C.ink, h: 78 },
  { t: "IBI", at: 73.15, bg: "#DCE8FC", color: C.ink, h: 78 },
  { t: "Plusvalía", at: 73.8, bg: "#F1F5FB", color: C.ink, h: 78 },
  { t: "IIVTNU", at: 74.5, bg: C.remaxRed, color: C.white, h: 120 },
];
const FALL = 0.38;
const CRUSH = DOCS[5].at + FALL; // ~74.88
const SCATTER = [
  [-330, -10, -28],
  [330, -10, 24],
  [-270, -150, 55],
  [280, -160, -48],
  [10, -230, 8],
  [0, -150, -5],
];

export const SceneG: React.FC<{ T: number }> = ({ T }) => {
  const landed = DOCS.filter((d) => T >= d.at + FALL).length;
  const kneeTarget = [0, 0.12, 0.26, 0.42, 0.58, 0.72, 0.72][landed];
  const squash =
    T < CRUSH ? 1 : T < 76.2 ? kf(T, [[CRUSH, 1], [CRUSH + 0.12, 0.26]]) : 0.26 + 0.74 * pop(T, 76.2, { damping: 6, stiffness: 260 });
  const crushed = T >= CRUSH && T < 76.2;
  const mood: MonigoteProps["mood"] =
    T < 66.8 ? "happy" : T < 72.4 ? "worried" : crushed ? "dead" : T < 76.9 && T >= 76.2 ? "dizzy" : T >= 76.9 ? "happy" : "shock";
  const wobAmp = landed * 1.6;
  const owner: MonigoteProps = {
    ...OWNER,
    x: 540 + (landed >= 3 && !crushed && T < CRUSH ? Math.sin(T * 9) * landed * 2 : 0),
    y: 1360,
    s: 1.3,
    mood,
    sweat: landed >= 2 && T < CRUSH,
    knee: T < CRUSH ? kneeTarget : 0,
    squash,
    aL: T < 66.6 ? 14 : T < 76.2 ? 172 : T > 76.9 ? 150 + Math.sin(T * 12) * 20 : 14,
    aR: T < 66.6 ? 14 : T < 76.2 ? 172 : T > 76.9 ? 150 + Math.sin(T * 12 + 1) * 20 : 14,
    eL: -8 - landed * 2,
    eR: -8 - landed * 2,
    lean: T < CRUSH ? Math.sin(T * 6) * wobAmp : 0,
    jump: hop(T, 77.0, 70),
  };
  const hL = held({ ...owner, squash: 1 }, -1);
  const hR = held({ ...owner, squash: 1 }, 1);
  const baseY = Math.min(hL.y, hR.y) - 14;

  // folder destination
  const FOLDER = { x: 540, y: 700 };
  const toFolder = (k: number) => ease(T, 75.95 + k * 0.1, 76.35 + k * 0.1);

  let acc = 0;
  const docEls = DOCS.map((d, k) => {
    const stackY = baseY - acc - d.h / 2;
    acc += d.h - 6;
    if (T < d.at) return null;
    const p = ease(T, d.at, d.at + FALL, (t) => t * t);
    let x = 540 + (T < CRUSH ? Math.sin(T * 6 + k * 0.5) * k * 5 : 0);
    let y = lerp(-200, stackY, p) + (T >= d.at + FALL && T < CRUSH ? (1 - pop(T, d.at + FALL, { damping: 7, stiffness: 300 })) * 18 : 0);
    let r = (k % 2 ? 4 : -4) + (T < CRUSH ? Math.sin(T * 6 + k) * wobAmp * 0.6 : 0);
    let s = 1;
    if (T >= CRUSH) {
      const c = ease(T, CRUSH, CRUSH + 0.35);
      const [dx, dy, rr] = SCATTER[k];
      x = lerp(x, 540 + dx, c);
      y = lerp(stackY, 1300 + dy, c);
      r = lerp(r, rr, c);
    }
    if (T >= 75.95) {
      const f = toFolder(k);
      const pt = arc(f, x, y, FOLDER.x, FOLDER.y, 200);
      x = pt.x;
      y = pt.y;
      s = 1 - f;
    }
    if (s <= 0.02) return null;
    return (
      <At key={k} x={x} y={y} r={r} s={s} z={k === 5 ? 22 : 15 + k}>
        <div
          style={{
            width: k === 5 ? 380 : 330,
            height: d.h,
            background: d.bg,
            border: `2px solid rgba(13, 27, 62, 0.16)`,
            borderRadius: 14,
            boxShadow: "0 14px 28px rgba(13, 27, 62, 0.16)",
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: k === 5 ? 64 : 40,
            color: d.color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            letterSpacing: k === 5 ? "0.04em" : "-0.015em",
          }}
        >
          {d.t}
        </div>
      </At>
    );
  });

  const questions = [
    { at: 66.2, x: 300, y: 820, r: -14 },
    { at: 67.6, x: 800, y: 780, r: 12 },
    { at: 70.8, x: 250, y: 650, r: -8 },
    { at: 72.9, x: 840, y: 620, r: 10 },
    { at: 74.0, x: 200, y: 960, r: -20 },
  ];
  return (
    <>
      <Monigote {...owner} z={10} />
      {docEls}
      {questions.map((q, i) =>
        T > q.at && T < CRUSH ? (
          <At key={i} x={q.x} y={q.y + Math.sin(T * 5 + i) * 10} s={pop(T, q.at, { damping: 6 })} r={q.r} z={8}>
            <Glyph ch="?" size={120} />
          </At>
        ) : null
      )}
      <Burst T={T} at={CRUSH} x={540} y={1280} r={330} n={14} />
      {T > CRUSH && T < 75.9 && (
        <At x={540 + shake(T, CRUSH, 20)} y={560} s={pop(T, CRUSH, { damping: 6 })} r={-5} z={30}>
          <Bubble>
            <span style={{ fontSize: 64 }}>¿¿IIVTNU??</span>
          </Bubble>
        </At>
      )}
      {/* stars over squashed head */}
      {crushed &&
        [0, 1, 2].map((i) => (
          <At key={i} x={540 + Math.cos(T * 6 + i * 2.1) * 90} y={1200 + Math.sin(T * 6 + i * 2.1) * 26} r={T * 200} z={25}>
            <svg width="50" height="50" viewBox="-25 -25 50 50">
              <path d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill={C.yellow} stroke={C.ink} strokeWidth="4" />
            </svg>
          </At>
        ))}
      {/* folder: estudio de títulos */}
      {T > 75.9 && (
        <At x={FOLDER.x} y={FOLDER.y} s={pop(T, 75.9, { damping: 9 })} r={-2} z={12}>
          <div
            style={{
              width: 640,
              background: C.paper,
              border: `2px solid rgba(13, 27, 62, 0.13)`,
              borderRadius: 26,
              boxShadow: "0 20px 44px rgba(13, 27, 62, 0.15)",
              padding: "28px 36px",
              fontFamily: FONT,
              color: C.ink,
            }}
          >
            <div style={{ fontSize: 46, fontWeight: 900, marginBottom: 14 }}>Estudio de títulos</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 22px" }}>
              {DOCS.map((d, k) => {
                const ck = T > 76.5 + k * 0.13;
                return (
                  <div key={d.t} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 32, fontWeight: 700 }}>
                    <div style={{ width: 42, height: 42, border: `4.5px solid ${C.ink}`, borderRadius: 10, background: ck ? C.green : C.paper, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {ck && (
                        <svg width="30" height="30" viewBox="0 0 40 40" style={{ transform: `scale(${pop(T, 76.5 + k * 0.13, { damping: 6 })})` }}>
                          <path d="M8 21 l8 8 l16 -18" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </div>
                    {d.t.replace("¿", "").replace("?", "")}
                  </div>
                );
              })}
            </div>
          </div>
        </At>
      )}
      <Headline T={T} at={65.7} until={66.85} text="Empiezan las dudas…" />
      <Headline T={T} at={75.9} until={77.85} text="Para eso: estudio de títulos" size={48} bg={C.yellow} />
    </>
  );
};

/* ===================== H: Negociador (80.15 – 89.6) ===================== */
const BUYER_BUBBLES = [
  { at: 81.3, x: 820, y: 760, el: <><span style={{ fontSize: 60 }}>€</span><ArrowDown size={54} /></> },
  { at: 81.75, x: 860, y: 620, el: <span style={{ fontSize: 48 }}>−20.000 €</span> },
  { at: 82.2, x: 780, y: 490, el: <span style={{ fontSize: 44 }}>¿Y si bajas?</span> },
  { at: 82.55, x: 860, y: 370, el: <><ArrowDown size={46} /><ArrowDown size={46} /><ArrowDown size={46} /></> },
];
const OWNER_BUBBLES = [
  { at: 82.95, x: 270, y: 720, t: "Argumentos", knock: 83.0 },
  { at: 83.85, x: 300, y: 590, t: "Métricas", knock: 83.9 },
  { at: 84.35, x: 250, y: 460, t: "Opciones", knock: 84.4 },
];

const MiniChart: React.FC = () => (
  <svg width="54" height="44" viewBox="0 0 54 44">
    <rect x="4" y="24" width="10" height="16" fill={C.blue} stroke={C.ink} strokeWidth="3.5" />
    <rect x="20" y="14" width="10" height="26" fill={C.blue} stroke={C.ink} strokeWidth="3.5" />
    <rect x="36" y="4" width="10" height="36" fill={C.yellow} stroke={C.ink} strokeWidth="3.5" />
  </svg>
);

export const SceneH: React.FC<{ T: number }> = ({ T }) => {
  const walkIn = walker(T, 80.2, 80.9, 1300, 830);
  const walkShake = walker(T, 85.5, 86.0, 830, 700);
  const bx = T < 85.5 ? walkIn.x : walkShake.x;
  const bwk = T < 85.5 ? walkIn : walkShake;
  const shaking = T > 86.0 && T < 87.0;
  const owner: MonigoteProps = {
    ...OWNER,
    x: 430,
    y: 1300,
    s: 1.15,
    mood: T < 81.4 ? "happy" : T < 82.9 ? "worried" : T < 85.5 ? "smug" : "happy",
    sweat: T > 81.4 && T < 82.9,
    aR: shaking ? 75 : T > 82.9 && T < 85.5 ? 120 + Math.sin(T * 10) * 25 : 14,
    eR: shaking ? Math.sin(T * 30) * 15 : 0,
    aL: T > 82.9 && T < 85.5 ? 40 : 14,
    ...idle(T),
    jump: hop(T, 86.3, 50),
  };
  const buyer: MonigoteProps = {
    ...BUYER,
    x: bx,
    y: 1300,
    s: 1.15,
    face: -1,
    walk: bwk.walk,
    walkAmp: bwk.walkAmp,
    mood: T < 82.9 ? "smug" : T < 85.0 ? "shock" : "happy",
    aR: shaking ? 75 : T > 81.2 && T < 82.9 ? 100 + Math.sin(T * 14) * 30 : 14,
    eR: shaking ? -Math.sin(T * 30) * 15 : 0,
    aL: T > 81.2 && T < 82.9 ? 130 + Math.sin(T * 14 + 1) * 30 : 14,
    ...idle(T, 1),
    jump: hop(T, 86.35, 50),
  };
  // price tag
  const priceSteps: [number, string, string][] = [
    [0, "255.000 €", C.yellow],
    [81.6, "245.000 €", "#F6A04D"],
    [82.0, "235.000 €", "#F07A4A"],
    [82.4, "225.000 €", C.red],
    [85.0, "255.000 €", C.green],
  ];
  const cur = [...priceSteps].reverse().find((p) => T >= p[0])!;
  const priceKick = priceSteps.slice(1).reduce((a, p) => a + (T > p[0] ? Math.max(0, 1 - (T - p[0]) * 4) : 0), 0);
  return (
    <>
      <At x={300} y={820} s={pop(T, 80.2, { damping: 9 })} z={2}>
        <Sticker src="props/house.png" w={430} />
      </At>
      {/* hanging price tag */}
      <At x={300 + shake(T, cur[0], 10)} y={470} s={pop(T, 80.3) * (1 + priceKick * 0.2)} r={Math.sin(T * 3) * 6} z={14}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Tag text={cur[1]} bg={cur[2]} color={cur[2] === C.yellow ? C.ink : C.paper} size={50} />
          {T > 81.6 && T < 85.0 && <ArrowDown size={56} />}
          {T >= 85.0 && <ArrowDown size={56} color={C.green} up />}
        </div>
      </At>
      <Monigote {...owner} z={10} />
      <Monigote {...buyer} z={10} />
      {BUYER_BUBBLES.map((b, i) => {
        if (T < b.at) return null;
        const knockAt = OWNER_BUBBLES[i]?.knock ?? 84.9;
        const k = ease(T, knockAt, knockAt + 0.35);
        if (k >= 1) return null;
        return (
          <At key={i} x={b.x + k * 500} y={b.y - k * 160 + Math.sin(T * 4 + i) * 8} s={pop(T, b.at, { damping: 7 })} r={(i % 2 ? 4 : -4) + k * 60} o={1 - k} z={20}>
            <Bubble tail="right" bg={C.paper}>
              <span style={{ display: "flex", alignItems: "center", gap: 8 }}>{b.el}</span>
            </Bubble>
          </At>
        );
      })}
      {OWNER_BUBBLES.map((b, i) =>
        T > b.at && T < 85.5 ? (
          <At key={i} x={b.x} y={b.y + Math.sin(T * 4 + i) * 8} s={pop(T, b.at, { damping: 7 })} r={i % 2 ? -3 : 3} z={21}>
            <Bubble tail="left" bg={i === 1 ? C.yellow : C.paper}>
              <span style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 46 }}>
                {i === 1 && <MiniChart />}
                {b.t}
              </span>
            </Bubble>
          </At>
        ) : null
      )}
      {T > 86.0 && (
        <At x={565} y={640} z={30}>
          <StampText T={T} at={86.0} text="¡TRATO!" color={C.green} r={-8} size={86} />
        </At>
      )}
      <Burst T={T} at={86.0} x={565} y={1000} r={200} />
      <Confetti T={T} at={86.05} y={700} />
      <Headline T={T} at={80.25} until={82.65} text="Quieren negociar tu precio" size={50} />
      <Headline T={T} at={82.7} until={85.45} text="Argumentos · Métricas · Opciones" size={42} bg={C.yellow} />
      <Headline T={T} at={85.5} until={86.85} text="Cierra en tus condiciones" size={50} />
    </>
  );
};

export { Glyph };
