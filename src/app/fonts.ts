import localFont from "next/font/local";

/**
 * The two brand faces, self-hosted variable fonts (100–900). Montserrat sets English and the Latin
 * runs inside Arabic; Alexandria sets Arabic. Alexandria's Arabic and Latin files are two faces
 * so each page only downloads the glyphs it shows.
 */
export const montserrat = localFont({
  src: "./fonts/montserrat-latin.v1.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-montserrat",
});

export const alexandriaArabic = localFont({
  src: "./fonts/alexandria-arabic.v1.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-alexandria-ar",
  // No generated fallback face here: it would also catch Latin letters before Alexandria Latin can.
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFF, U+200C-200E" }],
});

export const alexandriaLatin = localFont({
  src: "./fonts/alexandria-latin.v1.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-alexandria",
  preload: false,
});
