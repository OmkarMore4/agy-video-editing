import { loadFont as loadNotoDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { loadFont as loadTiroMarathi } from "@remotion/google-fonts/TiroDevanagariMarathi";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadBebasNeue } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";

const noto = loadNotoDevanagari("normal", {
  weights: ["600", "700", "800"],
  subsets: ["devanagari", "latin"],
});

const tiro = loadTiroMarathi("normal", {
  weights: ["400"],
  subsets: ["devanagari", "latin"],
});

const poppins = loadPoppins("normal", {
  weights: ["300", "400", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

const playfairBold = loadPlayfair("normal", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

const caveat = loadCaveat("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const anton = loadAnton("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const bebasNeue = loadBebasNeue("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

const oswald = loadOswald("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const FONTS = {
  caption: `${poppins.fontFamily}, ${noto.fontFamily}, sans-serif`,
  marathiSerif: `${tiro.fontFamily}, ${noto.fontFamily}, serif`,
  displaySans: `${poppins.fontFamily}, ${noto.fontFamily}, sans-serif`,
  editorialItalic: `${playfairItalic.fontFamily}, ${tiro.fontFamily}, serif`,
  editorialSerif: `${playfairBold.fontFamily}, ${tiro.fontFamily}, serif`,
  handScript: `${caveat.fontFamily}, cursive`,
  condensedHero: `${anton.fontFamily}, ${bebasNeue.fontFamily}, ${noto.fontFamily}, sans-serif`,
  bebasDisplay: `${bebasNeue.fontFamily}, ${oswald.fontFamily}, ${noto.fontFamily}, sans-serif`,
  oswaldCondensed: `${oswald.fontFamily}, ${noto.fontFamily}, sans-serif`,
  devanagariHero: `${noto.fontFamily}, sans-serif`,
};
