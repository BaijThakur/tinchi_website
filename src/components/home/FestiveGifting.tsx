import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { business } from "@/config/business";
import { ButtonLink } from "@/components/common/ButtonLink";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SampleBadge } from "@/components/common/SampleBadge";
import { SectionHeading } from "@/components/common/SectionHeading";

const festivals = [
  { name: "Chhath Puja", text: "Thekua and traditional prasad sweets for the festival." },
  { name: "Diwali", text: "Gift boxes of assorted sweets for family, friends and colleagues." },
  { name: "Makar Sankranti", text: "Til ladoo, tilkut and winter sweets for the harvest festival." },
  {
    name: "Family celebrations",
    text: "Weddings, housewarmings and gatherings, with bulk orders on request.",
  },
];

export function FestiveGifting() {
  return (
    <section aria-labelledby="gifting-heading" className="bg-cream py-20 sm:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src="/images/products/festive-gift-box.webp"
              alt="Festive gift box of thekua, ladoos and sesame sweets beside a lit diya and marigolds"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {business.usingSampleImages && (
              <SampleBadge className="absolute right-4 bottom-4">Sample image</SampleBadge>
            )}
          </div>
        </Reveal>

        <div className="flex flex-col gap-10">
          <SectionHeading
            id="gifting-heading"
            eyebrow="Festivals & gifting"
            title="Gift the taste of home"
            description="Thoughtfully packed boxes of traditional sweets for the festivals and occasions that matter. Custom and bulk gifting available on enquiry."
          />
          <ul className="grid gap-6 sm:grid-cols-2">
            {festivals.map((f) => (
              <li key={f.name} className="border-gold border-l-2 pl-4">
                <h3 className="text-brown text-xl font-semibold">{f.name}</h3>
                <p className="text-ink-muted mt-1 text-sm leading-relaxed">{f.text}</p>
              </li>
            ))}
          </ul>
          <div>
            <ButtonLink href="/gift-boxes">
              Explore gift boxes
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
