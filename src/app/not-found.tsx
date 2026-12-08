import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { brand } from "@/config/brand";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="bg-cream">
      <Container className="flex flex-col items-center gap-6 py-24 text-center sm:py-32">
        <p className="text-gold-dark text-xs font-medium tracking-[0.25em] uppercase">Error 404</p>
        <h1 className="text-brown max-w-2xl text-5xl leading-[1.05] font-semibold sm:text-6xl">
          We couldn&rsquo;t find that page
        </h1>
        <p className="text-ink-muted max-w-xl text-base leading-relaxed sm:text-lg">
          The link may be old or mistyped. You can head back home, browse our sweets and snacks, or ask us on
          WhatsApp.
        </p>
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/products" variant="secondary">
            Browse products <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
          <ButtonLink
            href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
            variant="ghost"
            external
          >
            <WhatsAppIcon className="size-4" /> Ask on WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
