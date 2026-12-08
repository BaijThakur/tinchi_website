import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { BestSellers } from "@/components/home/BestSellers";
import { BrandIntro } from "@/components/home/BrandIntro";
import { FestiveGifting } from "@/components/home/FestiveGifting";
import { Hero } from "@/components/home/Hero";
import { Heritage } from "@/components/home/Heritage";
import { Testimonials } from "@/components/home/Testimonials";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export const metadata: Metadata = {
  title: { absolute: `${brand.name} — ${brand.tagline}` },
  description: brand.shortDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.shortDescription,
    images: [{ url: "/images/hero/hero.webp", width: 1536, height: 1024, alt: "Traditional Bihari sweets" }],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <BestSellers />
      <Heritage />
      <WhyChooseUs />
      <FestiveGifting />
      <Testimonials />
    </>
  );
}
