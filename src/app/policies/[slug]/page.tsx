import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@/config/brand";
import { business } from "@/config/business";
import { getPolicyBySlug, policies } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";

export function generateStaticParams() {
  return policies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const policy = getPolicyBySlug(slug);
  if (!policy) return {};
  return pageMetadata({ title: policy.title, description: policy.summary, path: `/policies/${policy.slug}` });
}

const ToBeAdded = () => <span className="text-ink-muted italic">To be added</span>;

function BusinessDetails() {
  const rows: { label: string; value: ReactNode }[] = [
    { label: "Business name", value: business.legalEntityName ?? <ToBeAdded /> },
    { label: "Grievance officer", value: business.grievanceOfficer ?? <ToBeAdded /> },
    {
      label: "Email",
      value: business.email ? <a href={`mailto:${business.email}`}>{business.email}</a> : <ToBeAdded />,
    },
    {
      label: "Phone",
      value: business.phone ? <a href={`tel:${business.phone}`}>{business.phone}</a> : <ToBeAdded />,
    },
    {
      label: "WhatsApp",
      value: (
        <a
          href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brown underline underline-offset-4"
        >
          Message us on WhatsApp
        </a>
      ),
    },
    { label: "Address", value: business.address ?? <ToBeAdded /> },
    { label: "FSSAI licence / registration no.", value: business.fssaiLicenseNumber ?? <ToBeAdded /> },
  ];
  return (
    <dl className="border-brown/10 bg-cream-light divide-brown/10 divide-y rounded-2xl border">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[14rem_1fr] sm:gap-4">
          <dt className="text-ink-muted text-sm">{row.label}</dt>
          <dd className="text-ink">{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const { slug } = await params;
  const policy = getPolicyBySlug(slug);
  if (!policy) notFound();

  return (
    <>
      <PageHeader eyebrow="Policies" title={policy.title} description={policy.summary} />
      <Container className="grid gap-12 py-14 sm:py-16 lg:grid-cols-12">
        <nav aria-label="Policies" className="lg:col-span-3">
          <ul className="flex flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1">
            {policies.map((p) => {
              const current = p.slug === policy.slug;
              return (
                <li key={p.slug}>
                  <Link
                    href={`/policies/${p.slug}`}
                    aria-current={current ? "page" : undefined}
                    className={`block rounded-full px-4 py-2 text-sm transition-colors lg:rounded-lg ${
                      current ? "bg-brown text-cream" : "text-ink-muted hover:bg-cream hover:text-brown"
                    }`}
                  >
                    {p.navLabel}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <article className="flex max-w-3xl flex-col gap-10 lg:col-span-9">
          <div className="flex flex-col gap-3">
            {!business.policiesReviewed && (
              <p
                role="note"
                className="border-gold/40 bg-gold/10 text-ink rounded-xl border px-5 py-4 text-sm"
              >
                <strong className="font-medium">Draft:</strong> this policy is general wording that{" "}
                {brand.name} has not reviewed yet. It will be updated before the shop launches.
              </p>
            )}
            <p className="text-ink-muted text-sm">
              Last updated: {business.policiesLastUpdated ?? <span className="italic">to be added</span>}
            </p>
          </div>

          {policy.showBusinessDetails && <BusinessDetails />}

          {policy.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-brown text-3xl font-semibold">{section.heading}</h2>
              {section.paragraphs.map((text) => (
                <p key={text} className="text-ink leading-relaxed">
                  {text}
                </p>
              ))}
            </section>
          ))}

          {policy.toConfirm.length > 0 && (
            <aside className="border-brown/15 rounded-2xl border border-dashed p-6">
              <h2 className="text-brown text-xl font-semibold">Still to be confirmed by {brand.name}</h2>
              <ul className="text-ink-muted mt-3 list-disc space-y-1.5 pl-5 text-sm">
                {policy.toConfirm.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          )}
        </article>
      </Container>
    </>
  );
}
