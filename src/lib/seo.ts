import type { Metadata } from "next";
import type { Availability, Product } from "@/types/product";
import { brand } from "@/config/brand";
import { business, socialLinks } from "@/config/business";
import { getCategoryLabel } from "@/data/categories";

export const absoluteUrl = (path: string) => new URL(path, business.siteUrl).toString();

const defaultImage = {
  url: "/images/hero/hero.webp",
  width: 1536,
  height: 1024,
  alt: "Traditional Bihari sweets and snacks",
};

export const baseOpenGraph = {
  type: "website",
  siteName: brand.fullName,
  locale: "en_IN",
} as const;

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
  /** Use the title as-is instead of appending the brand name (homepage). */
  absoluteTitle?: boolean;
};

/**
 * Title, description, canonical URL and a complete Open Graph block for a page.
 * Open Graph is rebuilt in full because Next.js replaces (not merges) the layout's block.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultImage,
  absoluteTitle,
}: PageMetadataOptions): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: absoluteTitle ? title : `${title} | ${brand.name}`,
      description,
      url: path,
      images: [image],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.fullName,
    alternateName: brand.name,
    url: absoluteUrl("/"),
    description: brand.shortDescription,
    slogan: brand.tagline,
    ...(brand.logo.src && { logo: absoluteUrl(brand.logo.src) }),
    ...(business.legalEntityName && { legalName: business.legalEntityName }),
    ...(business.email && { email: business.email }),
    ...(business.phone && { telephone: business.phone }),
    ...(business.address && { address: business.address }),
    ...(socialLinks.instagram && { sameAs: [socialLinks.instagram] }),
  };
}

const schemaAvailability: Record<Availability, string> = {
  "in-stock": "https://schema.org/InStock",
  "made-to-order": "https://schema.org/MadeToOrder",
  seasonal: "https://schema.org/LimitedAvailability",
  "out-of-stock": "https://schema.org/OutOfStock",
};

/** Prices are left out while they are samples, so search engines never show them. */
export function productJsonLd(product: Product) {
  const prices = Object.values(product.priceByWeight);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((image) => absoluteUrl(image.src)),
    sku: product.id,
    category: getCategoryLabel(product.category),
    brand: { "@type": "Brand", name: brand.name },
    ...(!business.usingSamplePrices && prices.length > 0
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: business.currency,
            lowPrice: Math.min(...prices),
            highPrice: Math.max(...prices),
            offerCount: prices.length,
            availability: schemaAvailability[product.availability],
            url: absoluteUrl(`/products/${product.slug}`),
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
