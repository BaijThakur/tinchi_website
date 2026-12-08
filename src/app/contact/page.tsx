import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AtSign, Mail, MapPin, Phone } from "lucide-react";
import { brand } from "@/config/brand";
import { business, socialLinks } from "@/config/business";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

const description = `Contact ${brand.name} on WhatsApp, phone or email for orders, questions and bulk gifting enquiries.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact | ${brand.name}`, description },
};

function ContactItem({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="border-brown/10 flex items-start gap-4 border-b py-5 last:border-b-0">
      <span className="border-gold/50 text-brown grid size-11 shrink-0 place-items-center rounded-full border">
        {icon}
      </span>
      <div className="flex flex-col gap-0.5">
        <p className="text-ink-muted text-xs font-medium tracking-[0.15em] uppercase">{label}</p>
        <div className="text-ink text-base">{children}</div>
      </div>
    </li>
  );
}

const ToBeAdded = () => <span className="text-ink-muted italic">To be added</span>;

const iconClass = "size-5";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="The quickest way to reach us is WhatsApp — for orders, questions about our sweets and snacks, or bulk and festive gifting."
      />
      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <section aria-labelledby="contact-details-heading" className="lg:col-span-5">
          <h2 id="contact-details-heading" className="text-brown text-3xl font-semibold">
            Contact details
          </h2>
          <ButtonLink
            href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
            external
            className="mt-6"
          >
            <WhatsAppIcon />
            Chat on WhatsApp
          </ButtonLink>
          <ul className="mt-6">
            <ContactItem icon={<Phone className={iconClass} aria-hidden />} label="Phone">
              {business.phone ? (
                <a href={`tel:${business.phone}`} className="hover:text-brown">
                  {business.phone}
                </a>
              ) : (
                <ToBeAdded />
              )}
            </ContactItem>
            <ContactItem icon={<Mail className={iconClass} aria-hidden />} label="Email">
              {business.email ? (
                <a href={`mailto:${business.email}`} className="hover:text-brown">
                  {business.email}
                </a>
              ) : (
                <ToBeAdded />
              )}
            </ContactItem>
            <ContactItem icon={<AtSign className={iconClass} aria-hidden />} label="Instagram">
              {socialLinks.instagram ? (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brown"
                >
                  @{business.instagramHandle}
                </a>
              ) : (
                <ToBeAdded />
              )}
            </ContactItem>
            <ContactItem icon={<MapPin className={iconClass} aria-hidden />} label="Location">
              {business.address ?? <ToBeAdded />}
              {business.serviceArea && (
                <p className="text-ink-muted mt-1 text-sm">Delivering to {business.serviceArea}</p>
              )}
            </ContactItem>
          </ul>
        </section>

        <section aria-labelledby="enquiry-heading" className="bg-cream rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <h2 id="enquiry-heading" className="text-brown text-3xl font-semibold">
            Send an enquiry
          </h2>
          <p className="text-ink-muted mt-1 mb-6 text-sm">
            Fill in a few details and we&apos;ll continue the conversation on WhatsApp.
          </p>
          <EnquiryForm />
        </section>
      </Container>
    </>
  );
}
