import React from "react";
import { arc, ease, kf, lerp, pop, shake } from "../anim";
import { ArrowDown, BUYER, Glyph, hop, idle, OWNER, walker } from "../components/Kit";
import { Monigote, MonigoteProps } from "../components/Monigote";
import { At, Bubble, Burst, Card, Confetti, Headline, Sticker, Tag, TrabajoBanner } from "../components/Ui";
import { C, FONT } from "../theme";

const GROUND = 1330;

/* Rolling slot-machine price */
const RollingPrice: React.FC<{ T: number; t0: number; t1: number; final?: string }> = ({ T, t0, t1, final }) => {
  const digits = "0123456789";
  const rolling = T >= t0 && T < t1;
  const str = !rolling && final && T >= t1 ? final : Array.from({ length: 6 }).map((_, i) => digits[Math.floor((T * 23 + i * 7) % 10)]).join("");
  const txt = T < t0 ? "???.???" : `${str.slice(0, 3)}.${str.slice(3)}`;
  return <span>{txt} €</span>;
};

/* ===================== C: Valorador (26.45 – 35.85) ===================== */
export const SceneC: React.FC<{ T: number }> = ({ T }) => {
  const toSide = ease(T, 28.9, 29.4);
  const owner: MonigoteProps = {
    ...OWNER,
    x: lerp(540, 150, toSide),
    y: GROUND + toSide * 60,
    s: lerp(1.35, 0.95, toSide),
    mood: T < 32.9 ? "worried" : "happy",
    sweat: T < 29,
    aL: T < 29 ? 168 : T > 33 ? 150 + Math.sin(T * 12) * 20 : 14,
    aR: T < 29 ? 168 : T > 33 ? 150 + Math.sin(T * 12 + 1) * 20 : 160,
    eL: T < 29 ? -12 : 0,
    eR: T < 29 ? -12 : T > 33 ? 0 : 60 + Math.sin(T * 8) * 15,
    ...idle(T),
    jump: hop(T, 33.0, 80) + hop(T, 26.5, 40),
  };
  const signS = pop(T, 26.55, { damping: 8 });
  const mapIn = pop(T, 29.0, { damping: 11 });
  const mapOut = ease(T, 31.9, 32.25);
  const houses = [
    { x: 330, y: 700, p: "245.000 €", at: 29.5 },
    { x: 760, y: 660, p: "262.000 €", at: 29.9 },
    { x: 360, y: 990, p: "238.000 €", at: 30.3 },
    { x: 770, y: 980, p: "251.000 €", at: 30.7 },
  ];
  const chartIn = T > 32.0 ? pop(T, 32.05, { damping: 10 }) : 0;
  const bars = [0.55, 0.75, 0.62, 0.86];
  return (
    <>
      <Monigote {...owner} z={10} />
      {/* price sign held overhead */}
      {T < 29.3 && (
        <At x={owner.x} y={GROUND - 1.35 * 330 - 90 + shake(T, 27.6, 6, 1.4)} s={signS * (1 - toSide)} r={Math.sin(T * 7) * 4} z={12}>
          <Card pad="14px 26px" bg={C.yellow}>
            <div style={{ fontSize: 58, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
              <RollingPrice T={T} t0={27.6} t1={29.3} />
            </div>
          </Card>
        </At>
      )}
      {T > 27.6 && T < 29.0 && (
        <>
          <At x={230} y={620} s={pop(T, 27.7, { damping: 6 })} r={-12} z={13}>
            <Glyph ch="?" size={130} />
          </At>
          <At x={860} y={660} s={pop(T, 28.0, { damping: 6 })} r={12} z={13}>
            <Glyph ch="?" size={110} />
          </At>
        </>
      )}
      {/* map with neighbour sales */}
      {T > 29.0 && T < 32.3 && (
        <At x={570} y={850} s={mapIn * (1 - mapOut)} r={-1.5} z={4}>
          <div
            style={{
              width: 780,
              height: 620,
              background: "#E2ECF9",
              border: `2.5px solid rgba(13, 27, 62, 0.18)`,
              borderRadius: 26,
              boxShadow: "0 20px 44px rgba(13, 27, 62, 0.15)",
              backgroundImage: `linear-gradient(${C.paper} 18px, transparent 18px), linear-gradient(90deg, ${C.paper} 18px, transparent 18px)`,
              backgroundSize: "195px 155px",
              backgroundPosition: "90px 70px",
            }}
          />
        </At>
      )}
      {T > 29.0 && T < 32.3 &&
        houses.map((h, i) => {
          if (T < h.at) return null;
          const s = pop(T, h.at, { damping: 7 }) * (1 - mapOut);
          return (
            <React.Fragment key={i}>
              <At x={h.x} y={h.y} s={s} z={6}>
                <Sticker src="props/house.png" w={150} border={4} />
              </At>
              <At x={h.x} y={h.y - 110 + Math.sin(T * 4 + i) * 6} s={pop(T, h.at + 0.15, { damping: 7 }) * (1 - mapOut)} r={i % 2 ? 3 : -3} z={7}>
                <Tag text={h.p} size={32} bg={i % 2 ? C.paper : C.yellow} />
              </At>
            </React.Fragment>
          );
        })}
      {/* bar chart */}
      {chartIn > 0 && (
        <At x={600} y={860} s={chartIn} z={5}>
          <Card pad="30px 36px" w={640}>
            <div style={{ fontSize: 38, fontWeight: 800, marginBottom: 12 }}>Valoración de mercado</div>
            <svg width="560" height="330" viewBox="0 0 560 330">
              <line x1="20" y1="300" x2="540" y2="300" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
              {bars.map((b, i) => {
                const g = ease(T, 32.2 + i * 0.15, 32.6 + i * 0.15);
                const h = b * 260 * g;
                return (
                  <rect key={i} x={50 + i * 125} y={300 - h} width="80" height={h} rx="10" fill={i === 3 ? C.yellow : C.blue} stroke={C.ink} strokeWidth="5" />
                );
              })}
              {T > 32.8 && (
                <line
                  x1="30"
                  x2={30 + 500 * ease(T, 32.8, 33.2)}
                  y1="80"
                  y2="80"
                  stroke={C.red}
                  strokeWidth="6"
                  strokeDasharray="18 12"
                />
              )}
            </svg>
          </Card>
        </At>
      )}
      {T > 32.95 && (
        <At x={640} y={560 + shake(T, 32.95, 10)} s={kf(T, [[32.95, 2], [33.1, 1]])} r={-4} z={20}>
          <Tag text="Tu precio: 255.000 €" size={54} bg={C.yellow} pad="12px 30px" />
        </At>
      )}
      <Burst T={T} at={33.0} x={640} y={560} r={260} />
      <Headline T={T} at={26.5} until={28.95} text="¿Cuánto pido por mi casa?" />
      <Headline T={T} at={29.0} until={31.95} text="¿A cuánto venden tus vecinos?" size={48} r={1.2} />
    </>
  );
};

/* Tumbleweed */
const Tumbleweed: React.FC<{ rot: number }> = ({ rot }) => (
  <svg width="130" height="130" viewBox="-65 -65 130 130" style={{ transform: `rotate(${rot}deg)` }}>
    <circle r="55" fill="#C99A5B" stroke={C.ink} strokeWidth="5" />
    {Array.from({ length: 7 }).map((_, i) => (
      <path key={i} d={`M${-50 + i * 4} ${-20 + i * 6} Q0 ${-60 + i * 14} ${48 - i * 3} ${10 - i * 5}`} fill="none" stroke={C.ink} strokeWidth="4" />
    ))}
  </svg>
);

/* ===================== D: Fotógrafo (35.85 – 45.35) ===================== */
export const SceneD: React.FC<{ T: number }> = ({ T }) => {
  const houseS = pop(T, 35.9, { damping: 9 });
  const houseToPhoto = ease(T, 40.25, 40.6);
  const tw = ease(T, 36.2, 38.2, (t) => t);
  const bw = T < 40.3 ? walker(T, 37.55, 38.3, 1300, 820) : walker(T, 40.3, 41.0, 820, 1350);
  const developed = ease(T, 41.5, 41.9);
  const owner: MonigoteProps = {
    ...OWNER,
    x: 260,
    y: GROUND,
    s: 1.2,
    mood: T < 38.9 ? "sad" : T < 39.4 ? "shock" : T < 41.5 ? "sad" : "happy",
    sweat: T > 38.9 && T < 41.4,
    aR: T < 37.6 ? 80 : T > 41.6 ? 150 + Math.sin(T * 12) * 20 : 14,
    eR: T < 37.6 ? 95 : 0,
    aL: T > 41.6 ? 150 + Math.sin(T * 12 + 1) * 20 : 14,
    ...idle(T),
    jump: hop(T, 41.7, 80) + hop(T, 42.2, 50),
  };
  const buyer: MonigoteProps = {
    ...BUYER,
    x: bw.x,
    y: GROUND,
    s: 1.2,
    face: T < 40.3 ? -1 : 1,
    walk: bw.walk,
    walkAmp: bw.walkAmp,
    mood: "smug",
    aR: T > 38.5 && T < 40.2 ? 70 : 14,
    eR: T > 38.5 && T < 40.2 ? 40 : 0,
    ...idle(T, 1),
  };
  const visits = T < 37.6 ? 0 : 1;
  return (
    <>
      {/* house becomes a photo */}
      {T < 40.6 && (
        <At x={600} y={780} s={houseS * (1 - houseToPhoto)} z={2}>
          <Sticker src="props/house.png" w={430} filter={`saturate(${T > 36 ? 0.55 : 1})`} />
        </At>
      )}
      {T > 40.25 && (
        <At x={560} y={800} s={pop(T, 40.3, { damping: 10 })} r={lerp(-9, 2, developed) + Math.sin(T * 2) * 1} z={3}>
          <div
            style={{
              background: C.paper,
              border: `2px solid rgba(13, 27, 62, 0.15)`,
              borderRadius: 18,
              padding: "24px 24px 80px",
              boxShadow: "0 22px 46px rgba(13, 27, 62, 0.17)",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 470,
                height: 400,
                border: `2px solid rgba(13, 27, 62, 0.14)`,
                borderRadius: 10,
                background: developed > 0.5 ? "#BBD8FA" : "#6B7280",
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              <div style={{ marginBottom: 10 }}>
                <Sticker
                  src="props/house.png"
                  w={340}
                  border={0}
                  filter={`grayscale(${1 - developed}) brightness(${0.55 + 0.45 * developed}) blur(${(1 - developed) * 2}px)`}
                />
              </div>
            </div>
            <div style={{ position: "absolute", bottom: 18, left: 0, right: 0, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 40, color: C.ink }}>
              {developed > 0.5 ? "★★★★★" : "☆☆☆☆☆"}
            </div>
          </div>
        </At>
      )}
      {/* sparkles */}
      {T > 41.6 &&
        [
          [300, 560],
          [820, 600],
          [860, 980],
          [280, 1000],
        ].map(([x, y], i) => (
          <At key={i} x={x} y={y} s={pop(T, 41.6 + i * 0.1, { damping: 6 }) * (0.8 + Math.sin(T * 8 + i) * 0.2)} r={T * 90} z={9}>
            <svg width="80" height="80" viewBox="-40 -40 80 80">
              <path d="M0 -36 L9 -9 L36 0 L9 9 L0 36 L-9 9 L-36 0 L-9 -9 Z" fill={C.yellow} stroke={C.ink} strokeWidth="4.5" strokeLinejoin="round" />
            </svg>
          </At>
        ))}
      {/* camera flies in */}
      {T > 40.8 && (
        <At
          x={kf(T, [[40.8, -300], [41.3, 860]])}
          y={1080 + Math.sin(T * 5) * 10 + shake(T, 41.5, 12)}
          s={1}
          r={kf(T, [[40.8, -40], [41.3, -8]])}
          z={15}
        >
          <Sticker src="props/camera.png" w={300} />
        </At>
      )}
      {/* flash */}
      {T > 41.45 && T < 41.9 && (
        <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: kf(T, [[41.45, 0], [41.52, 1], [41.9, 0]]), zIndex: 90 }} />
      )}
      {/* tumbleweed */}
      {T > 36.2 && T < 38.3 && (
        <At x={lerp(-120, 1200, tw)} y={GROUND - 60 - Math.abs(Math.sin(tw * 14)) * 90} r={tw * 1080} z={11}>
          <Tumbleweed rot={0} />
        </At>
      )}
      <Monigote {...owner} z={10} />
      {T > 37.5 && T < 41.1 && <Monigote {...buyer} z={10} />}
      {/* buyer lowball */}
      {T > 38.55 && T < 40.3 && (
        <At x={830} y={700} s={pop(T, 38.55, { damping: 7 })} z={20}>
          <Bubble tail="left">
            <span style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 56 }}>
              150.000 € <ArrowDown size={56} />
            </span>
          </Bubble>
        </At>
      )}
      {T > 38.9 && T < 40.3 && (
        <At x={250} y={760} s={pop(T, 38.9, { damping: 6 })} r={-10} z={20}>
          <Glyph ch="¡¿?!" size={100} />
        </At>
      )}
      {/* visits counter */}
      {T > 36.0 && T < 40.3 && (
        <At x={880} y={430} s={pop(T, 36.05) * (1 + (T > 37.6 ? 0.25 * Math.max(0, 1 - (T - 37.6) * 3) : 0))} r={4} z={20}>
          <Tag text={`Visitas: ${visits}`} bg={C.ink} color={C.paper} size={40} />
        </At>
      )}
      <Headline T={T} at={35.9} until={37.7} text="Pocos compradores…" />
      <Headline T={T} at={37.75} until={40.3} text="…y ofrecen mucho menos" bg={C.paper} r={1.2} />
      <Headline T={T} at={40.35} until={43.05} text="Que destaque desde el 1.er segundo" size={46} bg={C.yellow} />
      <Confetti T={T} at={41.6} y={700} n={22} />
    </>
  );
};

/* Heart / like icon */
const Like: React.FC<{ kind: number }> = ({ kind }) =>
  kind % 2 === 0 ? (
    <svg width="78" height="78" viewBox="0 0 78 78">
      <circle cx="39" cy="39" r="34" fill={C.red} stroke={C.ink} strokeWidth="5" />
      <path d="M39 56 C20 42 22 26 32 26 C36 26 39 30 39 30 C39 30 42 26 46 26 C56 26 58 42 39 56 Z" fill="#fff" stroke={C.ink} strokeWidth="3" />
    </svg>
  ) : (
    <svg width="78" height="78" viewBox="0 0 78 78">
      <circle cx="39" cy="39" r="34" fill={C.blue} stroke={C.ink} strokeWidth="5" />
      <path d="M24 36 h8 v18 h-8 z M34 54 V36 l8 -14 c4 0 6 3 5 7 l-2 7 h10 c3 0 5 3 4 6 l-4 10 c-1 2 -3 3 -5 3 z" fill="#fff" stroke={C.ink} strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );

/* RE/MAX Tricolor SE VENDE sign */
export const ForSale: React.FC<{ blink?: boolean }> = ({ blink }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", filter: "drop-shadow(0 16px 28px rgba(13,27,62,0.18))" }}>
    <div
      style={{
        width: 340,
        borderRadius: 18,
        overflow: "hidden",
        border: `2.5px solid ${C.ink}`,
        fontFamily: FONT,
        textAlign: "center",
        background: C.white,
        transform: blink ? "scale(1.03)" : "scale(1)",
      }}
    >
      <div style={{ height: 34, background: C.remaxRed }} />
      <div style={{ padding: "14px 20px", fontWeight: 900, fontSize: 52, color: C.ink, letterSpacing: "-0.02em", lineHeight: 1 }}>
        SE VENDE
      </div>
      <div style={{ background: C.remaxBlue, color: C.white, padding: "10px 16px", fontSize: 24, fontWeight: 700 }}>
        Infórmate aquí
      </div>
    </div>
    <div style={{ width: 20, height: 250, background: "#CBD5E1", border: `2.5px solid ${C.ink}`, borderTop: "none" }} />
  </div>
);

/* ===================== E: Marketing (45.35 – 53.85) ===================== */
export const SceneE: React.FC<{ T: number }> = ({ T }) => {
  const toPlan = ease(T, 49.3, 49.7);
  const keep = 1 - toPlan;
  const phoneS = pop(T, 45.4, { damping: 8 });
  const portals = [
    { x: 250, y: 600, r: -10, at: 45.9, name: "Portal 1" },
    { x: 830, y: 600, r: 10, at: 46.15, name: "Portal 2" },
    { x: 540, y: 470, r: 0, at: 46.4, name: "Portal 3" },
  ];
  const owner: MonigoteProps = {
    ...OWNER,
    x: 540,
    y: GROUND + 40,
    s: 1.0,
    mood: "happy",
    aL: 150 + Math.sin(T * 10) * 25,
    aR: 150 + Math.sin(T * 10 + 2) * 25,
    ...idle(T),
    jump: hop(T, 48.05, 60) + hop(T, 49.5, 40),
  };
  return (
    <>
      {/* phone + portal cards */}
      {keep > 0 && (
        <At x={540} y={860} s={phoneS * keep} r={Math.sin(T * 2.5) * 3} z={4}>
          <div style={{ position: "relative" }}>
            <Sticker src="props/phone.png" w={260} />
            <div style={{ position: "absolute", left: 50, top: 70, width: 150, display: "flex", flexDirection: "column", gap: 10 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    height: 70,
                    borderRadius: 10,
                    border: `4px solid ${C.ink}`,
                    background: i === 0 ? C.yellow : C.paper,
                    transform: `translateY(${-((T * 80) % 80)}px)`,
                  }}
                />
              ))}
            </div>
          </div>
        </At>
      )}
      {keep > 0 &&
        portals.map((p, i) => {
          if (T < p.at) return null;
          const s = pop(T, p.at, { damping: 8 }) * keep;
          const pt = arc(ease(T, p.at, p.at + 0.4), 540, 860, p.x, p.y, 120);
          return (
            <At key={i} x={pt.x} y={pt.y + Math.sin(T * 3 + i) * 10} s={s} r={p.r} z={6}>
              <Card pad="12px" w={250} radius={16}>
                <div style={{ height: 120, background: "#9ED3F0", border: `4px solid ${C.ink}`, borderRadius: 10, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
                  <Sticker src="props/house.png" w={120} border={0} />
                </div>
                <div style={{ marginTop: 8, background: C.yellow, border: `3.5px solid ${C.ink}`, borderRadius: 8, fontWeight: 900, fontSize: 24, textAlign: "center" }}>
                  ★ DESTACADO
                </div>
              </Card>
            </At>
          );
        })}
      {/* megaphone + waves + likes */}
      {T > 47.0 && keep > 0 && (
        <At x={230 + shake(T, 47.1, 8, 2)} y={1020} s={pop(T, 47.0, { damping: 8 }) * keep} r={-12 + Math.sin(T * 20) * 2} z={8}>
          <Sticker src="props/megaphone.png" w={300} />
        </At>
      )}
      {T > 47.15 && keep > 0 &&
        [0, 1, 2].map((i) => {
          const ph = ((T - 47.15) * 1.8 + i / 3) % 1;
          return (
            <svg key={i} width="300" height="300" viewBox="-150 -150 300 300" style={{ position: "absolute", left: 300, top: 840, opacity: (1 - ph) * keep, zIndex: 7 }}>
              <path d={`M${20 + ph * 90} -${60 + ph * 70} Q${70 + ph * 120} 0 ${20 + ph * 90} ${60 + ph * 70}`} fill="none" stroke={C.ink} strokeWidth="8" strokeLinecap="round" />
            </svg>
          );
        })}
      {T > 47.3 && keep > 0 &&
        Array.from({ length: 12 }).map((_, i) => {
          const at = 47.3 + i * 0.16;
          if (T < at) return null;
          const d = T - at;
          const x = 420 + ((i * 137) % 560);
          const y = 1100 - d * 380;
          return (
            <At key={i} x={x + Math.sin(d * 5 + i) * 30} y={y} s={pop(T, at, { damping: 7 }) * keep} o={Math.max(0, 1 - d / 1.6)} z={9}>
              <Like kind={i} />
            </At>
          );
        })}
      {T > 47.4 && keep > 0 && (
        <At x={830} y={430} s={pop(T, 47.4) * keep} r={4} z={20}>
          <Tag text={`+${Math.min(1248, Math.floor((T - 47.4) * 900))} visitas`} bg={C.green} color={C.paper} size={40} />
        </At>
      )}
      {/* SE VENDE sign */}
      {T > 48.0 && keep > 0 && (
        <At x={850} y={GROUND + 10} anchor="bottom" s={kf(T, [[48.0, 0], [48.18, 1.15], [48.3, 0.95], [48.42, 1]]) * keep} r={Math.sin((T - 48) * 9) * 6 * Math.max(0, 1 - (T - 48))} z={8}>
          <ForSale blink={Math.floor(T * 4) % 2 === 0} />
        </At>
      )}
      {/* plan de marketing card */}
      {toPlan > 0 && (
        <At x={540} y={820} s={pop(T, 49.4, { damping: 9 })} r={-2} z={12}>
          <Card pin pad="44px 50px" w={620}>
            <div style={{ fontSize: 52, fontWeight: 900, marginBottom: 20 }}>Plan de Marketing</div>
            {["Portales destacados", "Campañas", "Cartel llamativo"].map((t, i) => {
              const ck = T > 49.7 + i * 0.3;
              return (
                <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 700, marginTop: 14 }}>
                  <div style={{ width: 54, height: 54, border: `5px solid ${C.ink}`, borderRadius: 12, background: ck ? C.green : C.paper, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {ck && (
                      <svg width="40" height="40" viewBox="0 0 40 40" style={{ transform: `scale(${pop(T, 49.7 + i * 0.3, { damping: 6 })})` }}>
                        <path d="M8 21 l8 8 l16 -18" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  {t}
                </div>
              );
            })}
          </Card>
        </At>
      )}
      {keep > 0 && <Monigote {...owner} s={1.0 * keep + 0.0001} z={10} />}
      <Burst T={T} at={48.0} x={850} y={980} r={220} />
      <Headline T={T} at={45.4} until={47.0} text="Destacados en portales" />
      <Headline T={T} at={47.05} until={47.95} text="Campañas" bg={C.green} color={C.paper} r={1.5} size={58} />
      <Headline T={T} at={48.0} until={49.35} text="¡Cartel llamativo!" bg={C.yellow} size={58} />
    </>
  );
};

export { Glyph };
