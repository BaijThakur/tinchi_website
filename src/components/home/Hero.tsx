import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";
import { business } from "@/config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { SampleBadge } from "@/components/common/SampleBadge";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-cream-light relative overflow-hidden">
      <div
        aria-hidden
        className="bg-gold/15 pointer-events-none absolute -top-24 -left-24 size-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden
        className="bg-brown/10 pointer-events-none absolute -right-24 bottom-0 size-96 rounded-full blur-3xl"
      />
      <Container className="grid items-center gap-10 pt-6 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-10 lg:pb-24">
        <div className="order-2 flex flex-col gap-7 lg:order-1 lg:col-span-5">
          <p className="animate-fade-up text-gold-dark flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] uppercase sm:text-xs sm:tracking-[0.3em]">
            <span aria-hidden className="bg-gold h-px w-8 sm:w-10" />
            Homemade · Traditional
          </p>
          <h1
            id="hero-heading"
            className="animate-fade-up text-brown text-5xl leading-[1.02] font-semibold [animation-delay:100ms] sm:text-6xl xl:text-7xl"
          >
            {brand.tagline}
          </h1>
          <p className="animate-fade-up text-ink-muted max-w-md text-lg leading-relaxed [animation-delay:200ms]">
            {brand.shortDescription}
          </p>
          <div className="animate-fade-up flex flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <ButtonLink href="/products">
              Explore Products
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
              external
              variant="secondary"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="bg-cream ring-gold/30 shadow-brown/20 relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl ring-1 sm:aspect-[3/2] lg:aspect-[5/4] lg:rounded-[2.5rem]">
            <Image
              src="/images/hero/hero.webp"
              alt="Thekua on a brass plate with sattu and til ladoos in a clay bowl, jaggery and a banana leaf on a wooden table"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
            {business.usingSampleImages && (
              <SampleBadge className="absolute right-4 bottom-4">Sample image</SampleBadge>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
