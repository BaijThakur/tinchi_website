import type { Metadata } from "next";
import { Suspense } from "react";
import { brand } from "@/config/brand";
import { products } from "@/data/products";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { ProductCatalogueFromUrl } from "@/components/products/ProductCatalogueFromUrl";

const description = `Traditional sweets, ladoos, millet snacks and gift boxes from ${brand.name}, inspired by the food heritage of Bihar.`;

export const metadata: Metadata = {
  title: "Our Products",
  description,
  alternates: { canonical: "/products" },
  openGraph: { title: `Our Products | ${brand.name}`, description },
};

export default function ProductsPage() {
  return (
    <>
      <div className="bg-cream">
        <Container className="py-16 sm:py-20">
          <SectionHeading
            eyebrow="Our products"
            title="Traditional sweets & snacks"
            description="Ladoos, regional sweets, millet snacks and festive gift boxes, prepared in small batches. Choose a category to narrow the list."
          />
        </Container>
      </div>
      <Container className="py-12 sm:py-16">
        <Suspense fallback={<ProductCatalogue products={products} activeCategory={null} />}>
          <ProductCatalogueFromUrl products={products} />
        </Suspense>
      </Container>
    </>
  );
}
