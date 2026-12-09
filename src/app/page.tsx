import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { BestSellers } from "@/components/home/BestSellers";
import { BrandIntro } from "@/components/home/BrandIntro";
import { FestiveGifting } from "@/components/home/FestiveGifting";
import { Hero } from "@/components/home/Hero";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export const metadata: Metadata = pageMetadata({
  title: `${brand.name} — ${brand.tagline}`,
  description: brand.shortDescription,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Hero />
      <BrandIntro />
      <BestSellers />
      <WhyChooseUs />
      <FestiveGifting />
      <Testimonials />
    </>
  );
}
