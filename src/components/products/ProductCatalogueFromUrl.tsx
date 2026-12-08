"use client";

import { useSearchParams } from "next/navigation";
import type { Product } from "@/types/product";
import { isProductCategory } from "@/data/categories";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";

/** Reads `?category=` from the URL so filtered views are shareable. */
export function ProductCatalogueFromUrl({ products }: { products: Product[] }) {
  const category = useSearchParams().get("category");
  return (
    <ProductCatalogue products={products} activeCategory={isProductCategory(category) ? category : null} />
  );
}
