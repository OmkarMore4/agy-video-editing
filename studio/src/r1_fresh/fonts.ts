import { loadFont as loadBarlowCondensed } from "@remotion/google-fonts/BarlowCondensed";
import { loadFont as loadCormorantGaramond } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadPlusJakartaSans } from "@remotion/google-fonts/PlusJakartaSans";

const barlowCondensed = loadBarlowCondensed("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});

const cormorantItalic = loadCormorantGaramond("italic", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

const plusJakarta = loadPlusJakartaSans("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
});

export const FRESH_FONTS = {
  condensed: barlowCondensed.fontFamily,
  editorialItalic: cormorantItalic.fontFamily,
  sans: plusJakarta.fontFamily,
};

export const waitForFreshFonts = async (): Promise<void> => {
  await Promise.all([
    barlowCondensed.waitUntilDone(),
    cormorantItalic.waitUntilDone(),
    plusJakarta.waitUntilDone(),
  ]);
};
