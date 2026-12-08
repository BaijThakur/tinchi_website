export type ProductCategory =
  "ladoos" | "traditional-sweets" | "regional-snacks" | "millet-snacks" | "gift-hampers";

export type Availability = "in-stock" | "made-to-order" | "seasonal" | "out-of-stock";

export type ProductImage = {
  src: string;
  alt: string;
};

/** Weight label such as "250g" or "500g". */
export type WeightOption = string;

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ProductCategory;
  images: ProductImage[];
  availableWeights: WeightOption[];
  /** Price in rupees for each available weight. */
  priceByWeight: Record<WeightOption, number>;
  /** null = not yet supplied by the business. Never guess. */
  ingredients: string[] | null;
  allergens: string[] | null;
  shelfLife: string | null;
  storageInstructions: string | null;
  preparationDetails?: string | null;
  availability: Availability;
  featured: boolean;
};
