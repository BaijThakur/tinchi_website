import Link from "next/link";
import type { Product, ProductCategory } from "@/types/product";
import { getCategoryLabel } from "@/data/categories";
import { CategoryFilter } from "@/components/products/CategoryFilter";
import { ProductCard } from "@/components/products/ProductCard";

type Props = {
  products: Product[];
  activeCategory: ProductCategory | null;
};

export function ProductCatalogue({ products, activeCategory }: Props) {
  const visible = activeCategory ? products.filter((p) => p.category === activeCategory) : products;
  const heading = activeCategory ? getCategoryLabel(activeCategory) : "All products";

  return (
    <div className="flex flex-col gap-10">
      <CategoryFilter products={products} active={activeCategory} />

      <section aria-labelledby="catalogue-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="catalogue-heading" className="text-brown text-3xl font-semibold">
            {heading}
          </h2>
          <p className="text-ink-muted text-sm" aria-live="polite">
            {visible.length} {visible.length === 1 ? "product" : "products"}
          </p>
        </div>

        {visible.length > 0 ? (
          <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="border-brown/15 mt-8 rounded-2xl border border-dashed px-6 py-16 text-center">
            <p className="text-brown font-serif text-2xl">More coming soon</p>
            <p className="text-ink-muted mx-auto mt-2 max-w-md text-sm leading-relaxed">
              We haven&apos;t added products to this category yet.
            </p>
            <Link
              href="/products"
              scroll={false}
              className="text-brown mt-6 inline-block text-sm font-medium underline underline-offset-4"
            >
              View all products
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
