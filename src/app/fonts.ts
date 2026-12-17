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
});

export const alexandriaLatin = localFont({
  src: "./fonts/alexandria-latin.v1.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-alexandria",
  preload: false,
});
