/**
 * Single source of truth for brand identity.
 * Change values here to rebrand the entire site.
 */
export const brand = {
  name: "Tinchi",
  /** Shown beside the name in the logo and in the full brand name. */
  descriptor: "Healthy Bites",
  fullName: "Tinchi – Healthy Bites",
  tagline: "The Goodness of Our Roots",
  shortDescription:
    "Traditional Indian sweets and snacks, thoughtfully prepared with authentic recipes and quality ingredients.",
  positioning:
    "Authentic regional recipes, homemade goodness, traditional Indian flavours and quality ingredients.",
  storySummary: "Inspired by family, traditional recipes and the food heritage of Bihar.",
  logo: {
    /** Path to a logo image in /public. Leave null to use the text monogram. */
    src: null as string | null,
    alt: "Brand logo",
  },
} as const;

export type Brand = typeof brand;
