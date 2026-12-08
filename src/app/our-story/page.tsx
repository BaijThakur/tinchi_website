import type { Metadata } from "next";
import { ArrowRight, HeartHandshake, Package, ScrollText, Wheat } from "lucide-react";
import { brand } from "@/config/brand";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { PageHeader } from "@/components/common/PageHeader";
import { Reveal } from "@/components/common/Reveal";
import { SampleImage } from "@/components/common/SampleImage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { Heritage } from "@/components/home/Heritage";

const description = `How ${brand.name} began: family kitchens, the food heritage of Bihar and a commitment to traditional recipes made with care.`;

export const metadata: Metadata = {
  title: "Our Story",
  description,
  alternates: { canonical: "/our-story" },
  openGraph: { title: `Our Story | ${brand.name}`, description },
};

const whyRecipesMatter = [
  {
    title: "They follow the seasons",
    text: "Til sweets in winter, thekua for Chhath, sattu when the days turn hot — traditional food keeps time with the year and its festivals.",
  },
  {
    title: "They are built on simple ingredients",
    text: "Wheat, gram, sesame, jaggery and ghee. Recipes like these show how much flavour comes from a few honest ingredients, prepared patiently.",
  },
  {
    title: "They carry memories",
    text: "For many families, a box of homemade sweets is a reminder of home, of festivals together and of the people who made them.",
  },
];

/** Keep these limited to commitments the business can stand behind. */
const commitments = [
  {
    icon: ScrollText,
    title: "Traditional recipes",
    text: "We prepare familiar home-style recipes rather than reinventing them.",
  },
  {
    icon: Wheat,
    title: "Recognisable ingredients",
    text: "Simple ingredients you would find in a home kitchen, chosen with care.",
  },
  {
    icon: Package,
    title: "Small batches, packed with care",
    text: "Sweets and snacks are made in small batches and packed thoughtfully.",
  },
  {
    icon: HeartHandshake,
    title: "Honest information",
    text: "Ingredients, allergens and shelf life are shared once confirmed — never guessed.",
  },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Food that tastes like home"
        description={`${brand.storySummary} ${brand.name} brings those familiar flavours to your table, wherever you are.`}
        aside={
          <SampleImage
            src="/images/hero/hero.webp"
            alt="Thekua, sattu ladoo and til ladoo on a wooden table with jaggery and a banana leaf"
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
          />
        }
      />

      <section aria-labelledby="beginning-heading" className="py-20 sm:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <SampleImage
              src="/images/products/thekua.webp"
              alt="Patterned thekua on a banana leaf"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5]"
            />
          </Reveal>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <SectionHeading
              id="beginning-heading"
              eyebrow="Where it begins"
              title="Inspired by family kitchens"
            />
            <div className="text-ink-muted flex max-w-2xl flex-col gap-5 text-base leading-relaxed sm:text-lg">
              <p>
                In many homes across Bihar and the Bhojpuri-speaking region, sweets and snacks are made at
                home, in batches, for festivals, guests and everyday cravings. The recipes are rarely written
                down — they are learned by watching and helping.
              </p>
              <p>
                {brand.name} is inspired by that kind of cooking. We want to share these flavours with people
                who grew up with them and now live far from home, and with anyone curious to taste them for
                the first time.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <Heritage />

      <section aria-labelledby="recipes-heading" className="bg-cream py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="recipes-heading"
            eyebrow="Why it matters"
            title="Why traditional recipes matter"
            align="center"
          />
          <ul className="mt-14 grid gap-10 md:grid-cols-3">
            {whyRecipesMatter.map((item) => (
              <li key={item.title}>
                <Reveal className="border-gold flex flex-col gap-3 border-t-2 pt-6">
                  <h3 className="text-brown text-2xl font-semibold">{item.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed sm:text-base">{item.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="commitment-heading" className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="commitment-heading"
            eyebrow="Our commitment"
            title="Quality and care in every box"
            align="center"
          />
          <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {commitments.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <Reveal className="flex flex-col items-center gap-4 text-center">
                  <span className="border-gold/50 text-brown grid size-16 place-items-center rounded-full border">
                    <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="text-brown text-2xl font-semibold">{title}</h3>
                  <p className="text-ink-muted max-w-xs text-sm leading-relaxed">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="story-cta-heading" className="bg-brown text-cream">
        <Container className="flex flex-col items-center gap-6 py-16 text-center sm:py-20">
          <h2 id="story-cta-heading" className="text-cream text-4xl font-semibold sm:text-5xl">
            Taste the goodness of our roots
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/products" variant="light">
              Explore products
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink
              href={buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name))}
              external
              className="border-cream/40 text-cream hover:bg-cream/10 border"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
