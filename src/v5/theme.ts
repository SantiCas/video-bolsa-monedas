import { loadFont } from "@remotion/google-fonts/Inter";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

export const FONT = fontFamily;

// Editorial Concept-Frame + RE/MAX Corporate Palette
export const C = {
  kraft: "#EDF2FA", // Clean architectural ice-paper board
  kraftDark: "#DCE5F3",
  dot: "#B3C3DC", // Subtle slate-navy dot grid
  ink: "#0D1B3E", // Deep editorial RE/MAX navy
  cream: "#F7FAFF",
  paper: "#FFFFFF",
  remaxBlue: "#003DA5", // Official RE/MAX Blue
  remaxRed: "#DC1C2E", // Official RE/MAX Red
  remaxSky: "#DCE8FC",
  yellow: "#F5C20F", // Reserved for gold coins/stars; UI pills map to RE/MAX Blue
  yellowLight: "#DCE8FC",
  white: "#FFFFFF",
  red: "#DC1C2E", // RE/MAX Red
  green: "#1B8A5A",
  greenDark: "#146E47",
  teal: "#003DA5", // Owner shirt -> RE/MAX Blue
  orange: "#DC1C2E", // Buyer shirt -> RE/MAX Red
  blue: "#003DA5",
  skin: "#F4C9A0",
  skinShade: "#E2AA7B",
  grey: "#64748B",
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
