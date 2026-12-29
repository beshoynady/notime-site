/** Site-wide constants that aren't copy. */
export const site = {
  /** The company's name as search results and shared links show it. */
  name: "NO TIME Creative House",
  /** The site's address once it is live (D90). Canonical links and the sitemap use it, on the test site too. */
  url: "https://notimehub.com",
  /**
   * The year in the footer's ©. A constant, because Cache Components prerenders the footer and
   * `new Date()` there would make every page dynamic. Update it each January.
   */
  copyrightYear: 2026,
} as const;
