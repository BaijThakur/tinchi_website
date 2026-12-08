import type { MetadataRoute } from "next";
import { policies } from "@/data/policies";
import { products } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/products",
    ...products.map((p) => `/products/${p.slug}`),
    "/gift-boxes",
    "/our-story",
    "/contact",
    ...policies.map((p) => `/policies/${p.slug}`),
  ];
  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
