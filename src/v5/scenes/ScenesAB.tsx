import React from "react";
import { arc, ease, kf, pop, shake } from "../anim";
import { BUYER, Dust, Glyph, held, hop, idle, OWNER, Thought, VerifiedMark, walker, flipCoin } from "../components/Kit";
import { Monigote, MonigoteProps } from "../components/Monigote";
import { At, Burst, Card, Coin, Confetti, Headline, Paper, Sticker, Tag, TrabajoBanner } from "../components/Ui";
import { C } from "../theme";

/* ===================== A: Gancho → Título → Notario (0 – 20.45) ===================== */
export const SceneA: React.FC<{ T: number }> = ({ T }) => {
  const GROUND = 1330;
  // House drop
  const houseY = kf(T, [
    [0, -500],
    [0.32, 760],
  ], (t) => t * t);
  const land = pop(T, 0.32, { damping: 6, stiffness: 300 });
  const houseSq = T < 0.32 ? 1 : 1 - (1 - land) * 0.25;
  const paperIn = ease(T, 9.1, 9.6);
  const houseFade = 1 - paperIn * 0.6;

  // Owner
  const ownerIn = pop(T, 0.15, { damping: 9 });
  const ownerMood: MonigoteProps["mood"] =
    T < 5.7 ? "happy" : T < 7.6 ? "worried" : T < 9.2 ? "smug" : T < 11.4 ? "happy" : T < 17.6 ? "worried" : "happy";
  const jumpAll = hop(T, 4.0, 90) + hop(T, 4.5, 60) + hop(T, 17.7, 80);
  const owner: MonigoteProps = {
    ...OWNER,
    x: 270,
    y: GROUND + (1 - ownerIn) * 500,
    s: 1.25,
    mood: ownerMood,
    aR: T < 1.0 ? 150 + Math.sin(T * 14) * 30 : T < 3.4 ? 62 : T < 5.7 ? 120 + Math.sin(T * 12) * 20 : 30,
    eR: T < 1.0 ? 20 : T < 3.4 ? -10 : 10,
    aL: T > 7.5 && T < 9.3 ? 118 : T > 4 && T < 5.7 ? 150 + Math.sin(T * 12 + 1) * 20 : 14,
    eL: T > 7.5 && T < 9.3 ? 30 : 0,
    ...idle(T),
    jump: jumpAll + idle(T).jump,
  };

  // Buyer walks in
  const bw = walker(T, 0.3, 1.1, 1300, 810);
  const buyerMood: MonigoteProps["mood"] =
    T < 5.7 ? "happy" : T < 7.6 ? "smug" : T < 9.2 ? "shock" : T < 13.0 ? "happy" : T < 17.6 ? "worried" : "happy";
  const buyer: MonigoteProps = {
    ...BUYER,
    x: bw.x,
    y: GROUND,
    s: 1.25,
    face: -1,
    walk: bw.walk,
    walkAmp: bw.walkAmp,
    mood: buyerMood,
    aR: T < 3.4 ? 62 : T > 4 && T < 5.7 ? 150 + Math.sin(T * 12 + 2) * 20 : 40,
    eR: T < 3.4 ? -10 : 0,
    aL: T > 4 && T < 5.7 ? 150 + Math.sin(T * 12 + 3) * 20 : 14,
    ...idle(T, 1.3),
    jump: jumpAll + idle(T, 1.3).jump,
  };

  const oH = held(owner, 1);
  const bH = held(buyer, 1);

  // Swap of bag & keys 2.6–3.3
  const sw = ease(T, 2.6, 3.3);
  const bagPos = T < 2.6 ? bH : T < 3.3 ? arc(sw, bH.x, bH.y, oH.x, oH.y, 220) : oH;
  const keysPos = T < 2.6 ? oH : T < 3.3 ? arc(sw, oH.x, oH.y, bH.x, bH.y, 300) : bH;
  const bagIn = pop(T, 1.2, { damping: 8 });
  const keysIn = pop(T, 2.25, { damping: 8 });
  const oL = held(owner, -1);

  const thinkO = T > 11.5 && T < 17.6 ? pop(T, 11.5) : 0;
  const thinkB = T > 13.1 && T < 17.6 ? pop(T, 13.1) : 0;

  // Stamp choreography
  const stampY = kf(T, [
    [15.5, -400],
    [16.0, 470],
    [17.42, 500],
    [17.56, 790],
    [17.95, 790],
    [18.4, -500],
  ]);
  const stampWob = T < 17.42 ? Math.sin(T * 6) * 8 : 0;
  const stampSh = shake(T, 17.56, 22);

  return (
    <>
      {/* House */}
      <At x={540} y={houseY} s={(0.9 + 0.1 * land) * (1 - paperIn * 0.25)} o={houseFade} z={2}>
        <div style={{ transform: `scaleY(${houseSq}) scaleX(${2 - houseSq})`, transformOrigin: "50% 100%" }}>
          <Sticker src="props/house.png" w={470} />
        </div>
      </At>
      <Burst T={T} at={0.32} x={540} y={980} r={260} />

      <Monigote {...owner} z={10} />
      <Monigote {...buyer} z={10} />

      {/* Money bag */}
      {T > 1.2 && T < 11.2 && (
        <At x={bagPos.x} y={bagPos.y + 70} s={bagIn} r={Math.sin(T * 5) * 5} z={12}>
          <Sticker src="props/moneybag.png" w={150} border={5} />
        </At>
      )}
      {/* Keys */}
      {T > 2.25 && T < 11.2 && (
        <At x={keysPos.x} y={keysPos.y + 30} s={keysIn} r={T < 3.3 ? sw * 720 : Math.sin(T * 6) * 10} z={12}>
          <Sticker src="props/keys.png" w={82} border={4} />
        </At>
      )}
      {/* Hidden duplicate key */}
      {T > 7.6 && T < 9.4 && (
        <>
          <At x={oL.x} y={oL.y - 30} s={pop(T, 7.6, { damping: 7 })} r={Math.sin(T * 10) * 15} z={12}>
            <Sticker src="props/keys.png" w={82} border={4} filter="grayscale(0.9) brightness(1.1)" />
          </At>
          <At x={Math.max(oL.x + 40, 250)} y={oL.y - 180} s={pop(T, 7.75)} r={-6} z={14}>
            <Tag text="¿Copia guardada?" bg={C.ink} color={C.paper} size={38} />
          </At>
          <At x={buyer.x - 10} y={560} s={pop(T, 7.9, { damping: 6 })} z={14}>
            <Glyph ch="?!" size={120} />
          </At>
        </>
      )}

      {/* Title deed */}
      {T > 9.1 && (
        <At x={540} y={kf(T, [[9.1, 1500], [9.55, 835]])} r={-3 + Math.sin(T * 2) * 1.5} s={1} z={8}>
          <Paper w={330} h={410} title={<>Título de<br />Propiedad</>} titleSize={42} lines={5} sign={ease(T, 9.6, 10.8)}>
            {T > 17.56 && (
              <div
                style={{
                  position: "absolute",
                  left: 60,
                  top: 150,
                  transform: `rotate(-14deg) scale(${kf(T, [[17.56, 1.8], [17.7, 1]])})`,
                }}
              >
                <VerifiedMark size={210} />
              </div>
            )}
          </Paper>
        </At>
      )}

      {/* Thought bubbles */}
      {thinkO > 0 && (
        <At x={250} y={500} s={thinkO} z={20}>
          <Thought w={250} h={180} tailDir={-1}>
            <div style={{ transform: `scaleX(${flipCoin(T)})` }}>
              <Coin size={96} />
            </div>
            <Glyph ch="?" size={100} />
          </Thought>
        </At>
      )}
      {thinkB > 0 && (
        <At x={830} y={500} s={thinkB} z={20}>
          <Thought w={250} h={180} tailDir={1}>
            <div style={{ transform: `rotate(${Math.sin(T * 8) * 10}deg)` }}>
              <Paper w={80} h={100} lines={3} />
            </div>
            <Glyph ch="?" size={100} />
          </Thought>
        </At>
      )}

      {/* Notary stamp */}
      {T > 15.5 && T < 18.4 && (
        <At x={540 + stampSh} y={stampY} r={stampWob} z={30}>
          <Sticker src="props/stamp.png" w={250} />
        </At>
      )}
      <Burst T={T} at={17.56} x={540} y={880} r={300} color={C.ink} n={14} />

      <Confetti T={T} at={4.0} y={760} />
      <Confetti T={T} at={17.65} y={700} n={26} />

      {/* "PERO" record scratch */}
      {T > 5.65 && T < 6.6 && (
        <At x={540 + shake(T, 5.7, 26)} y={720} s={kf(T, [[5.65, 2.2], [5.8, 1]])} r={-8} z={60}>
          <Tag text="PERO…" bg={C.red} color={C.paper} size={110} pad="6px 40px" />
        </At>
      )}

      {/* Headlines */}
      <Headline T={T} at={0.15} until={3.85} text="¿Cómo se vende una casa?" />
      <Headline T={T} at={3.9} until={5.6} text="¡Ya tienes una venta!" bg={C.yellow} size={62} r={1.5} />
      <Headline T={T} at={6.0} until={9.05} text="Las llaves no bastan" bg={C.paper} />
      <Headline T={T} at={9.1} until={11.3} text="Se firma un título de propiedad" size={48} r={1} />
      <Headline T={T} at={11.35} until={15.35} text="¿Dinero real? ¿Título original?" size={50} />
      <Headline T={T} at={15.4} until={18.2} text="Alguien que lo certifique…" r={1.2} />
    </>
  );
};

/* ===================== B: Blanqueo (20.45 – 26.45) ===================== */
export const SceneB: React.FC<{ T: number }> = ({ T }) => {
  const GROUND = 1330;
  const bagS = pop(T, 20.55, { damping: 8 });
  const scanning = T > 21.5 && T < 23.9;
  const magX = 540 + Math.sin((T - 21.5) * 3.2) * 330;
  const magY = 820 + Math.cos((T - 21.5) * 6.4) * 70;
  const shieldS = pop(T, 24.1, { damping: 7, stiffness: 240 });
  const coins = [
    [250, 640],
    [830, 640],
    [190, 900],
    [890, 900],
    [330, 1100],
    [750, 1100],
  ];
  const buyerSweat = scanning && Math.abs(magX - 880) < 160;
  const owner: MonigoteProps = {
    ...OWNER,
    x: 170,
    y: GROUND + 80,
    s: 0.95,
    mood: T < 24.1 ? "worried" : "happy",
    aR: T < 24.1 ? 165 : 150 + Math.sin(T * 12) * 20,
    eR: T < 24.1 ? 70 + Math.sin(T * 9) * 15 : 0,
    ...idle(T),
    jump: hop(T, 24.2, 70),
  };
  const buyer: MonigoteProps = {
    ...BUYER,
    x: 910,
    y: GROUND + 80,
    s: 0.95,
    face: -1,
    mood: buyerSweat ? "shock" : T < 24.1 ? "worried" : "happy",
    sweat: scanning,
    aL: 14,
    aR: T > 24.1 ? 150 + Math.sin(T * 12 + 1) * 20 : 14,
    ...idle(T, 2),
    jump: hop(T, 24.25, 70),
  };
  return (
    <>
      <At x={540} y={830} s={bagS} r={Math.sin(T * 3) * 3} z={4}>
        <Sticker src="props/moneybag.png" w={360} />
      </At>
      {coins.map(([x, y], i) => {
        const at = 20.8 + i * 0.12;
        if (T < at) return null;
        const p = ease(T, at, at + 0.45);
        const pt = arc(p, 540, 830, x, y, 220);
        const checked = T > 24.35 + i * 0.13;
        return (
          <At key={i} x={pt.x} y={pt.y + Math.sin(T * 4 + i) * 8} s={1} r={Math.sin(T * 3 + i) * 12} z={6}>
            <div style={{ position: "relative" }}>
              <div style={{ transform: `scaleX(${scanning && Math.abs(magX - x) < 120 ? Math.cos(T * 14) : 1})` }}>
                <Coin size={96} />
              </div>
              {checked && (
                <div style={{ position: "absolute", right: -26, top: -22, transform: `scale(${pop(T, 24.35 + i * 0.13, { damping: 7 })})` }}>
                  <svg width="56" height="56" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="24" fill={C.green} stroke={C.ink} strokeWidth="4.5" />
                    <path d="M16 29 l8 8 l16 -18" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          </At>
        );
      })}
      {scanning && (
        <At x={magX} y={magY} s={pop(T, 21.5)} r={-20 + Math.sin(T * 5) * 8} z={20}>
          <Sticker src="props/magnifier.png" w={300} />
        </At>
      )}
      {T > 21.9 && T < 24.0 && (
        <At x={540} y={560} s={pop(T, 21.9, { damping: 7 })} r={4} z={21}>
          <Tag text="¿De dónde sale?" bg={C.ink} color={C.paper} size={44} />
        </At>
      )}
      {T > 24.05 && (
        <At x={540} y={800} s={shieldS} r={Math.sin(T * 4) * 3} z={22}>
          <Sticker src="props/shield.png" w={300} />
        </At>
      )}
      <Burst T={T} at={24.1} x={540} y={800} r={280} />
      <Monigote {...owner} z={10} />
      <Monigote {...buyer} z={10} />
      <Dust T={T} t0={0} t1={0} xAt={() => 0} y={0} />
      <Headline T={T} at={20.5} until={23.45} text="¿El dinero es lícito?" />
      <Headline
        T={T}
        at={23.5}
        until={26.5}
        text={<>Prevención del Blanqueo<br />de Capitales</>}
        bg={C.yellow}
        size={50}
        r={1.2}
      />
      {T > 24.1 && (
        <At x={540} y={1110} s={pop(T, 24.6)} r={-3} z={23}>
          <Card pad="10px 26px" bg={C.paper}>
            <div style={{ fontSize: 36, fontWeight: 800 }}>Origen verificado</div>
          </Card>
        </At>
      )}
    </>
  );
};
