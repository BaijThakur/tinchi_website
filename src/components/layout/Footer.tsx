import Link from "next/link";
import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/config/brand";
import { business, socialLinks } from "@/config/business";
import { mainNav, policyNav } from "@/config/navigation";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

function Placeholder({ label }: { label: string }) {
  return <span className="text-cream/50 italic">{label} — to be added</span>;
}

export function Footer() {
  return (
    <footer className="bg-brown-dark text-cream/85">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <Logo tone="light" />
          <p className="text-cream/90 max-w-sm font-serif text-xl italic">{brand.tagline}</p>
          <p className="text-cream/70 max-w-sm text-sm leading-relaxed">{brand.storySummary}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h2 className="text-gold mb-4 font-sans text-xs font-medium tracking-[0.2em] uppercase">Explore</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Policies" className="lg:col-span-3">
          <h2 className="text-gold mb-4 font-sans text-xs font-medium tracking-[0.2em] uppercase">
            Policies
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            {policyNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="text-gold mb-4 font-sans text-xs font-medium tracking-[0.2em] uppercase">
            Get in touch
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex items-start gap-3">
              <WhatsAppIcon className="text-gold mt-0.5 size-4 shrink-0" />
              <a
                href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream"
              >
                Order on WhatsApp
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="text-gold mt-0.5 size-4 shrink-0" aria-hidden />
              {business.phone ? (
                <a href={`tel:${business.phone}`}>{business.phone}</a>
              ) : (
                <Placeholder label="Phone" />
              )}
            </li>
            <li className="flex items-start gap-3">
              <Mail className="text-gold mt-0.5 size-4 shrink-0" aria-hidden />
              {business.email ? (
                <a href={`mailto:${business.email}`}>{business.email}</a>
              ) : (
                <Placeholder label="Email" />
              )}
            </li>
            <li className="flex items-start gap-3">
              <AtSign className="text-gold mt-0.5 size-4 shrink-0" aria-hidden />
              {socialLinks.instagram ? (
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">
                  @{business.instagramHandle}
                </a>
              ) : (
                <Placeholder label="Instagram" />
              )}
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="text-gold mt-0.5 size-4 shrink-0" aria-hidden />
              {business.address ?? <Placeholder label="Business address" />}
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-cream/10 border-t">
        <Container className="text-cream/60 flex flex-col gap-2 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {business.legalEntityName ?? brand.fullName}. All rights reserved.</p>
          <p>FSSAI Lic. No.: {business.fssaiLicenseNumber ?? <span className="italic">to be added</span>}</p>
        </Container>
      </div>
    </footer>
  );
}
