import type { Product } from "@/types/product";

/**
 * SAMPLE CATALOGUE — prices, weights and images are placeholders until the
 * business supplies final details. Fields set to null are intentionally left
 * blank rather than guessed (ingredients, allergens, shelf life, storage).
 */
export const products: Product[] = [
  {
    id: "p-sattu-ladoo",
    slug: "sattu-ladoo",
    name: "Sattu Ladoo",
    shortDescription: "Roasted gram flour ladoos, a familiar taste of Bihar.",
    description:
      "Ladoos made with sattu (roasted gram flour), a staple of Bihari kitchens. Full description to be supplied by the business.",
    category: "ladoos",
    images: [
      {
        src: "/images/products/sattu-ladoo.webp",
        alt: "Sattu ladoos on a brass plate beside a bowl of roasted gram flour",
      },
    ],
    availableWeights: ["250g", "500g"],
    priceByWeight: { "250g": 249, "500g": 479 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "made-to-order",
    featured: true,
  },
  {
    id: "p-ragi-gond-laddu",
    slug: "ragi-gond-laddu",
    name: "Ragi Gond Laddu",
    shortDescription: "A laddu made with ragi and gond.",
    description: "A laddu made with ragi and gond. Full description to be supplied by the business.",
    category: "ladoos",
    images: [
      {
        src: "/images/products/ragi-gond-laddu.webp",
        alt: "Homemade ragi gond laddus on a glass plate surrounded by orchid petals",
      },
    ],
    availableWeights: ["250g", "500g"],
    priceByWeight: { "250g": 249, "500g": 479 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "made-to-order",
    featured: false,
  },
  {
    id: "p-thekua",
    slug: "thekua",
    name: "Thekua",
    shortDescription: "Crisp wheat and jaggery sweet, hand-pressed with traditional patterns.",
    description:
      "Thekua is a traditional sweet from Bihar, closely associated with Chhath Puja. Full description to be supplied by the business.",
    category: "traditional-sweets",
    images: [
      {
        src: "/images/products/thekua.webp",
        alt: "Golden thekua with pressed floral patterns on a banana leaf",
      },
    ],
    availableWeights: ["250g", "500g"],
    priceByWeight: { "250g": 199, "500g": 379 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "made-to-order",
    featured: true,
  },
  {
    id: "p-til-ladoo",
    slug: "til-ladoo",
    name: "Til Ladoo",
    shortDescription: "Sesame and jaggery ladoos, a winter and Sankranti favourite.",
    description:
      "Ladoos made with sesame (til) and jaggery. Full description to be supplied by the business.",
    category: "ladoos",
    images: [{ src: "/images/products/til-ladoo.webp", alt: "Sesame til ladoos piled in a terracotta bowl" }],
    availableWeights: ["250g", "500g"],
    priceByWeight: { "250g": 229, "500g": 439 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "seasonal",
    featured: true,
  },
  {
    id: "p-millet-chivda",
    slug: "millet-chivda",
    name: "Millet Chivda",
    shortDescription: "A crunchy, savoury millet snack mix for tea time.",
    description: "A savoury chivda made with millet flakes. Full description to be supplied by the business.",
    category: "millet-snacks",
    images: [
      {
        src: "/images/products/millet-chivda.webp",
        alt: "Millet chivda with peanuts and curry leaves in a brass bowl",
      },
    ],
    availableWeights: ["200g", "400g"],
    priceByWeight: { "200g": 179, "400g": 339 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "in-stock",
    featured: true,
  },
  {
    id: "p-regional-sweets",
    slug: "traditional-regional-sweets",
    name: "Traditional Regional Sweets",
    shortDescription: "Seasonal regional specialities, prepared in small batches.",
    description:
      "A rotating selection of regional sweets. Exact items and details to be supplied by the business.",
    category: "traditional-sweets",
    images: [],
    availableWeights: ["250g"],
    priceByWeight: { "250g": 249 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "seasonal",
    featured: false,
  },
  {
    id: "p-festive-gift-box",
    slug: "festive-gift-box",
    name: "Festive Gift Box",
    shortDescription: "A curated box of traditional sweets for festivals and family occasions.",
    description:
      "A gift box with an assortment of traditional sweets. Box contents and sizes to be supplied by the business.",
    category: "gift-hampers",
    images: [
      {
        src: "/images/products/festive-gift-box.webp",
        alt: "Festive gift box with thekua, ladoos and sesame sweets beside a diya",
      },
    ],
    availableWeights: ["Standard", "Large"],
    priceByWeight: { Standard: 799, Large: 1299 },
    ingredients: null,
    allergens: null,
    shelfLife: null,
    storageInstructions: null,
    availability: "made-to-order",
    featured: false,
  },
];

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Same-category products first, then others, excluding the given product. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const others = products.filter((p) => p.id !== product.id);
  const sameCategory = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
