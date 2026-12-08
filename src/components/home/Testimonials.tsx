import { Quote } from "lucide-react";
import { brand } from "@/config/brand";
import { testimonials } from "@/data/testimonials";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export function Testimonials() {
  if (testimonials.length === 0) {
    return (
      <section aria-labelledby="testimonials-heading" className="py-20 sm:py-28">
        <Container className="flex flex-col items-center gap-8 text-center">
          <Quote className="text-gold size-10" strokeWidth={1.25} aria-hidden />
          <SectionHeading
            id="testimonials-heading"
            title="Tried our sweets? We'd love to hear from you."
            description="We'll share stories from our customers here soon. Tell us about your experience on WhatsApp."
            align="center"
          />
          <ButtonLink
            href={buildWhatsAppUrl(`Hello ${brand.name}, I'd like to share feedback about my order.`)}
            external
            variant="secondary"
          >
            <WhatsAppIcon />
            Share your feedback
          </ButtonLink>
        </Container>
      </section>
    );
  }

  return (
    <section aria-labelledby="testimonials-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="testimonials-heading"
          eyebrow="Kind words"
          title="From our customers"
          align="center"
        />
        <ul className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.id}>
              <figure className="border-brown/10 bg-cream flex h-full flex-col gap-6 rounded-2xl border p-8">
                <Quote className="text-gold size-6" aria-hidden />
                <blockquote className="text-ink font-serif text-xl leading-relaxed">“{t.quote}”</blockquote>
                <figcaption className="text-ink-muted mt-auto text-sm">
                  <span className="text-brown font-medium">{t.name}</span>
                  {t.location && <>, {t.location}</>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
