export type GiftCollection = {
  id: string;
  name: string;
  occasion: string;
  description: string;
  /** Product slugs from data/products.ts that suit this collection. */
  suggestedProducts: string[];
};

/** Box contents and prices are confirmed on enquiry until the business supplies final collections. */
export const giftCollections: GiftCollection[] = [
  {
    id: "diwali",
    name: "Diwali gift boxes",
    occasion: "Diwali",
    description: "Assorted traditional sweets, packed for family, friends and colleagues.",
    suggestedProducts: ["festive-gift-box", "sattu-ladoo", "til-ladoo"],
  },
  {
    id: "chhath",
    name: "Chhath special collection",
    occasion: "Chhath Puja",
    description: "Thekua and traditional sweets for Chhath Puja, prepared ahead of the festival.",
    suggestedProducts: ["thekua", "traditional-regional-sweets"],
  },
  {
    id: "makar-sankranti",
    name: "Makar Sankranti collection",
    occasion: "Makar Sankranti",
    description: "Til ladoo and sesame-and-jaggery sweets for the winter harvest festival.",
    suggestedProducts: ["til-ladoo", "traditional-regional-sweets"],
  },
  {
    id: "family",
    name: "Family celebration boxes",
    occasion: "Family celebration",
    description: "For weddings, housewarmings, pujas and get-togethers, with sweets and snacks to share.",
    suggestedProducts: ["festive-gift-box", "millet-chivda", "thekua"],
  },
];

export const occasions = [
  "Diwali",
  "Chhath Puja",
  "Makar Sankranti",
  "Wedding",
  "Family celebration",
  "Corporate gifting",
  "Other",
];
