import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadTiroMarathi } from "@remotion/google-fonts/TiroDevanagariMarathi";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";

const noto = loadNotoDevanagari("normal", {
  weights: ["600", "700", "800"],
  subsets: ["devanagari", "latin"],
});

const tiro = loadTiroMarathi("normal", {
  weights: ["400"],
  subsets: ["devanagari", "latin"],
});

const poppins = loadPoppins("normal", {
  weights: ["600", "700", "800", "900"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
  weights: ["700"],
  subsets: ["latin"],
});

const playfairBold = loadPlayfair("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const FONTS = {
  caption: `${poppins.fontFamily}, ${noto.fontFamily}, sans-serif`,
  marathiSerif: `${tiro.fontFamily}, ${noto.fontFamily}, serif`,
  displaySans: `${poppins.fontFamily}, ${noto.fontFamily}, sans-serif`,
  editorialItalic: `${playfairItalic.fontFamily}, ${tiro.fontFamily}, serif`,
  editorialSerif: `${playfairBold.fontFamily}, ${tiro.fontFamily}, serif`,
};
