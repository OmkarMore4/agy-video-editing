import { loadFont as loadKanit } from "@remotion/google-fonts/Kanit";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

const kanitItalic = loadKanit("italic", {
  weights: ["800", "900"],
  subsets: ["latin"],
});

const playfairItalic = loadPlayfair("italic", {
  weights: ["800", "900"],
  subsets: ["latin"],
});

const montserratItalic = loadMontserrat("italic", {
  weights: ["700", "800"],
  subsets: ["latin"],
});

export const VOGUE_FONTS = {
  displayItalic: kanitItalic.fontFamily,
  editorialItalic: playfairItalic.fontFamily,
  sansItalic: montserratItalic.fontFamily,
};
