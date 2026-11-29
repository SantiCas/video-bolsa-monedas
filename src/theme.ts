import { loadFont } from "@remotion/google-fonts/Poppins";

const { fontFamily } = loadFont("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin", "latin-ext"],
});

export const FONT = fontFamily;

// Palette sampled from the approved concept frames
export const C = {
  kraft: "#D6B68E",
  kraftDark: "#C9A57A",
  dot: "#A98559",
  ink: "#1A1208",
  cream: "#F8F3DF",
  paper: "#FFFDF4",
  yellow: "#F5C20F",
  yellowLight: "#FFE07A",
  white: "#FFFFFF",
  red: "#D9483B",
  green: "#2E9E62",
  greenDark: "#1E7848",
  teal: "#2A9D8F",
  orange: "#E76F51",
  blue: "#2F6FDB",
  skin: "#F3C79B",
  skinShade: "#E2A97A",
  grey: "#8A8174",
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
