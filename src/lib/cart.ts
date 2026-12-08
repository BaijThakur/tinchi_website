import type { Product } from "@/types/product";

/** What is persisted: a product + size + quantity. Prices are always looked up from the catalogue. */
export type CartItem = {
  slug: string;
  weight: string;
  quantity: number;
};

export type CartLine = {
  key: string;
  product: Product;
  weight: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export const MAX_QUANTITY = 20;

export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

const isSame = (item: CartItem, slug: string, weight: string) => item.slug === slug && item.weight === weight;

export function addItem(items: CartItem[], slug: string, weight: string, quantity = 1): CartItem[] {
  const existing = items.find((i) => isSame(i, slug, weight));
  if (existing) {
    return items.map((i) => (i === existing ? { ...i, quantity: clampQuantity(i.quantity + quantity) } : i));
  }
  return [...items, { slug, weight, quantity: clampQuantity(quantity) }];
}

/** Sets the quantity of a line; a quantity below 1 removes it. */
export function setItemQuantity(
  items: CartItem[],
  slug: string,
  weight: string,
  quantity: number,
): CartItem[] {
  if (quantity < 1) return removeItem(items, slug, weight);
  return items.map((i) => (isSame(i, slug, weight) ? { ...i, quantity: clampQuantity(quantity) } : i));
}

export function removeItem(items: CartItem[], slug: string, weight: string): CartItem[] {
  return items.filter((i) => !isSame(i, slug, weight));
}

/** Joins cart items with catalogue data, dropping items whose product or size no longer exists. */
export function resolveCartLines(items: CartItem[], catalogue: Product[]): CartLine[] {
  return items.flatMap((item) => {
    const product = catalogue.find((p) => p.slug === item.slug);
    const unitPrice = product?.priceByWeight[item.weight];
    if (!product || unitPrice === undefined) return [];
    return [
      {
        key: `${item.slug}:${item.weight}`,
        product,
        weight: item.weight,
        quantity: item.quantity,
        unitPrice,
        lineTotal: unitPrice * item.quantity,
      },
    ];
  });
}

export function getSubtotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export function getItemCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

/** Parses persisted cart JSON, discarding anything malformed. */
export function parseCart(raw: string | null): CartItem[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.flatMap((entry) => {
      if (
        typeof entry?.slug !== "string" ||
        typeof entry?.weight !== "string" ||
        typeof entry?.quantity !== "number" ||
        entry.quantity < 1
      ) {
        return [];
      }
      return [{ slug: entry.slug, weight: entry.weight, quantity: clampQuantity(entry.quantity) }];
    });
  } catch {
    return [];
  }
}
