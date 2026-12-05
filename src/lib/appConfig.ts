export const themes = {
  "paper-light": "Paper Light",
  "terminal-dark": "Terminal Dark",
  "tactile-pop": "Tactile Pop",
  "editorial-warm": "Editorial Warm",
  "midnight-indigo": "Midnight Indigo",
} as const;

export type Theme = keyof typeof themes;

export const APP_CONFIG = {
  APP_ID: "58",
  APP_SLUG: "landgold",
  APP_NAME: "India Land & Gold Unit Converter",
  APP_SHORT_NAME: "LandGold",
  APP_TAGLINE: "Convert Sq. Yards, Gunta, Acre, Cent, Bigha, Tola, and Grams with instant land plot and gold valuation.",
  CATEGORY: "utilities",
  DEFAULT_THEME: "paper-light" as Theme,
};
