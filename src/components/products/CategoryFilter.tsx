import Link from "next/link";
import type { Product, ProductCategory } from "@/types/product";
import { categories } from "@/data/categories";

type Props = {
  products: Product[];
  active: ProductCategory | null;
};

export function CategoryFilter({ products, active }: Props) {
  const options = [
    { id: null, label: "All", href: "/products", count: products.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label,
      href: `/products?category=${c.id}`,
      count: products.filter((p) => p.category === c.id).length,
    })),
  ];

  return (
    <nav aria-label="Product categories" className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
        {options.map((option) => {
          const isActive = option.id === active;
          return (
            <li key={option.label}>
              <Link
                href={option.href}
                scroll={false}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors ${
                  isActive
                    ? "border-brown bg-brown text-cream"
                    : "border-brown/20 text-brown hover:border-brown hover:bg-brown/5"
                }`}
              >
                {option.label}
                <span className={`text-xs ${isActive ? "text-cream/70" : "text-ink-muted"}`}>
                  {option.count}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
