import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ChevronRight, ImageOff } from "lucide-react";
import type { Product } from "@/types/product";
import { business } from "@/config/business";
import { getCategoryLabel } from "@/data/categories";
import { getProductBySlug, getRelatedProducts, products } from "@/data/products";
import { availabilityLabel } from "@/lib/product";
import { breadcrumbJsonLd, pageMetadata, productJsonLd } from "@/lib/seo";
import { Container } from "@/components/common/Container";
import { SampleBadge } from "@/components/common/SampleBadge";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductOrderPanel } from "@/components/products/ProductOrderPanel";
import { JsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const image = product.images[0];
  return pageMetadata({
    title: product.name,
    description: product.shortDescription,
    path: `/products/${product.slug}`,
    image: image ? { url: image.src, alt: image.alt } : undefined,
  });
}

function productDetails(product: Product) {
  return [
    { label: "Ingredients", value: product.ingredients?.join(", ") },
    { label: "Allergens", value: product.allergens?.join(", ") },
    { label: "Shelf life", value: product.shelfLife },
    { label: "Storage", value: product.storageInstructions },
    { label: "Preparation", value: product.preparationDetails },
  ];
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <Suspense fallback={<ProductPageFallback />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

function ProductPageFallback() {
  return (
    <div aria-busy="true">
      <Container className="pt-8">
        <p role="status" className="text-ink-muted text-sm">
          Loading product details…
        </p>
      </Container>
      <Container className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        <div aria-hidden className="bg-cream aspect-square animate-pulse rounded-[2rem]" />
        <div aria-hidden className="flex flex-col gap-6 lg:py-4">
          <div className="bg-cream h-4 w-24 animate-pulse rounded" />
          <div className="bg-cream h-14 w-3/4 animate-pulse rounded" />
          <div className="bg-cream h-6 w-full animate-pulse rounded" />
          <div className="bg-cream h-24 w-full animate-pulse rounded" />
        </div>
      </Container>
    </div>
  );
}

async function ProductPageContent({
  params,
}: Pick<PageProps<"/products/[slug]">, "params">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const image = product.images[0];
  const related = getRelatedProducts(product);

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <Container className="pt-8">
        <nav aria-label="Breadcrumb">
          <ol className="text-ink-muted flex flex-wrap items-center gap-1.5 text-sm">
            <li>
              <Link href="/" className="hover:text-brown">
                Home
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden />
            <li>
              <Link href="/products" className="hover:text-brown">
                Products
              </Link>
            </li>
            <ChevronRight className="size-3.5" aria-hidden />
            <li aria-current="page" className="text-ink">
              {product.name}
            </li>
          </ol>
        </nav>
      </Container>

      <Container className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16 lg:py-14">
        <div className="bg-cream relative aspect-square overflow-hidden rounded-[2rem]">
          {image ? (
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="text-ink-muted flex h-full flex-col items-center justify-center gap-2">
              <ImageOff className="size-8" aria-hidden />
              <span className="text-xs tracking-widest uppercase">Photo coming soon</span>
            </div>
          )}
          {image && business.usingSampleImages && (
            <SampleBadge className="absolute top-4 left-4">Sample image</SampleBadge>
          )}
        </div>

        <div className="flex flex-col gap-6 lg:py-4">
          <p className="text-gold-dark text-xs font-medium tracking-[0.2em] uppercase">
            <Link href={`/products?category=${product.category}`} className="hover:underline">
              {getCategoryLabel(product.category)}
            </Link>{" "}
            · {availabilityLabel[product.availability]}
          </p>
          <h1 className="text-brown text-5xl leading-[1.05] font-semibold sm:text-6xl">{product.name}</h1>
          <p className="text-ink-muted text-lg leading-relaxed">{product.shortDescription}</p>

          <ProductOrderPanel product={product} />

          <div className="border-brown/10 mt-4 border-t pt-8">
            <h2 className="text-brown text-2xl font-semibold">About this product</h2>
            <p className="text-ink-muted mt-3 leading-relaxed">{product.description}</p>

            <dl className="divide-brown/10 border-brown/10 mt-6 divide-y border-y">
              {productDetails(product).map(({ label, value }) => (
                <div key={label} className="grid grid-cols-3 gap-4 py-3 text-sm">
                  <dt className="text-ink font-medium">{label}</dt>
                  <dd className={`col-span-2 ${value ? "text-ink-muted" : "text-ink-muted/70 italic"}`}>
                    {value ?? "To be confirmed"}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="bg-cream py-16 sm:py-20">
          <Container>
            <h2 id="related-heading" className="text-brown text-3xl font-semibold sm:text-4xl">
              You may also like
            </h2>
            <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
