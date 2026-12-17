/** Site-wide constants that aren't copy. */
export const site = {
  /**
   * The year in the footer's ©. A constant, because Cache Components prerenders the footer and
   * `new Date()` there would make every page dynamic. Update it each January.
   */
  copyrightYear: 2026,
} as const;
