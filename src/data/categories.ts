import type { ProductCategory } from "@/types/product";

export const categories: { id: ProductCategory; label: string }[] = [
  { id: "ladoos", label: "Ladoos" },
  { id: "traditional-sweets", label: "Traditional Sweets" },
  { id: "regional-snacks", label: "Regional Snacks" },
  { id: "millet-snacks", label: "Millet Snacks" },
  { id: "gift-hampers", label: "Gift Hampers" },
];

export function isProductCategory(value: string | null | undefined): value is ProductCategory {
  return categories.some((c) => c.id === value);
}

export function getCategoryLabel(id: ProductCategory): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}
