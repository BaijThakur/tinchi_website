import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/data/products";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCard } from "@/components/products/ProductCard";

export function BestSellers() {
  const products = getFeaturedProducts().slice(0, 4);

  return (
    <section aria-labelledby="bestsellers-heading" className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            id="bestsellers-heading"
            eyebrow="Customer favourites"
            title="From our kitchen"
            description="A few of the traditional sweets and snacks we love making most."
          />
          <ButtonLink href="/products" variant="ghost" className="shrink-0">
            View all products
            <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <li key={product.id}>
              <Reveal className="h-full">
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
