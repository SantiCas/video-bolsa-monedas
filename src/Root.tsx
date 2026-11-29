import React from "react";
import { Composition, Still } from "remotion";
import { TOTAL_FRAMES, VentaPropiedad } from "./VentaPropiedad";
import { TOTAL_FRAMES_V4, VentaPropiedadV4 } from "./VentaPropiedadV4";
import { Miniatura01, Miniatura02 } from "./v5/CoverFrames";
import { TOTAL_FRAMES_V5, VentaPropiedadV5 } from "./v5/VentaPropiedadV5";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="VentaPropiedad"
      component={VentaPropiedad}
      durationInFrames={TOTAL_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="VentaPropiedadV4"
      component={VentaPropiedadV4}
      durationInFrames={TOTAL_FRAMES_V4}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="VentaPropiedadV5"
      component={VentaPropiedadV5}
      durationInFrames={TOTAL_FRAMES_V5}
      fps={30}
      width={1080}
      height={1920}
    />
    <Still id="Miniatura01" component={Miniatura01} width={1080} height={1920} />
    <Still id="Miniatura02" component={Miniatura02} width={1080} height={1920} />
  </>
);
