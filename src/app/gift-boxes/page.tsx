import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { brand } from "@/config/brand";
import { giftCollections } from "@/data/gifting";
import { getProductBySlug, products } from "@/data/products";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { Reveal } from "@/components/common/Reveal";
import { SampleImage } from "@/components/common/SampleImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ProductCard } from "@/components/products/ProductCard";

const description = `Festive gift boxes of traditional sweets from ${brand.name} for Diwali, Chhath Puja, Makar Sankranti and family celebrations, plus custom bulk gifting.`;

export const metadata: Metadata = {
  title: "Gift Boxes",
  description,
  alternates: { canonical: "/gift-boxes" },
  openGraph: {
    title: `Gift Boxes | ${brand.name}`,
    description,
    images: [
      { url: "/images/products/festive-gift-box.webp", alt: "Festive gift box of traditional sweets" },
    ],
  },
};

const bulkPoints = [
  "Weddings, pujas, housewarmings and family functions",
  "Corporate and festive gifting for teams and clients",
  "Choose the sweets, sizes and number of boxes",
  "Gift notes and packaging options discussed on enquiry",
];

export default function GiftBoxesPage() {
  const giftProducts = products.filter((p) => p.category === "gift-hampers");

  return (
    <>
      <PageHeader
        eyebrow="Festivals & gifting"
        title="Gift the taste of home"
        description="Boxes of traditional sweets and snacks for the festivals and occasions that matter. Order a ready gift box, or ask us for a custom or bulk order."
        aside={
          <SampleImage
            src="/images/products/festive-gift-box.webp"
            alt="Festive gift box of thekua, ladoos and sesame sweets beside a lit diya and marigolds"
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
          />
        }
      />

      <section aria-labelledby="collections-heading" className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="collections-heading"
            eyebrow="Collections"
            title="Festive collections"
            description="Seasonal selections for each festival. Box contents and prices are confirmed when you enquire."
          />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {giftCollections.map((collection) => {
              const suggested = collection.suggestedProducts.flatMap((slug) => getProductBySlug(slug) ?? []);
              return (
                <li key={collection.id}>
                  <Reveal className="border-brown/10 bg-cream-light flex h-full flex-col gap-4 rounded-2xl border p-6 sm:p-8">
                    <p className="text-gold-dark text-xs font-medium tracking-[0.2em] uppercase">
                      {collection.occasion}
                    </p>
                    <h3 className="text-brown text-3xl font-semibold">{collection.name}</h3>
                    <p className="text-ink-muted text-sm leading-relaxed sm:text-base">
                      {collection.description}
                    </p>
                    {suggested.length > 0 && (
                      <div className="mt-auto pt-2">
                        <p className="text-ink mb-2 text-sm font-medium">Popular picks</p>
                        <ul className="flex flex-wrap gap-2">
                          {suggested.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/products/${p.slug}`}
                                className="border-brown/20 text-brown hover:border-brown inline-flex rounded-full border px-3 py-1.5 text-sm transition-colors"
                              >
                                {p.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {giftProducts.length > 0 && (
        <section aria-labelledby="ready-heading" className="bg-cream py-20 sm:py-28">
          <Container>
            <SectionHeading
              id="ready-heading"
              eyebrow="Ready to order"
              title="Gift boxes"
              description="Add a gift box to your cart and send the whole order on WhatsApp."
            />
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {giftProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section id="bulk" aria-labelledby="bulk-heading" className="scroll-mt-24 py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <SectionHeading
              id="bulk-heading"
              eyebrow="Custom & bulk gifting"
              title="Planning something bigger?"
              description="Tell us about your occasion and roughly how many boxes you need. We'll reply on WhatsApp with options and pricing."
            />
            <ul className="flex flex-col gap-3">
              {bulkPoints.map((point) => (
                <li key={point} className="text-ink flex items-start gap-3 text-sm sm:text-base">
                  <Check className="text-gold-dark mt-0.5 size-5 shrink-0" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-cream rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-brown mb-6 text-2xl font-semibold">Bulk order enquiry</h3>
            <EnquiryForm defaultType="bulk" fixedType />
          </div>
        </Container>
      </section>
    </>
  );
}
