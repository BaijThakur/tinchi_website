import Image from "next/image";
import { business } from "@/config/business";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SampleBadge } from "@/components/common/SampleBadge";
import { SectionHeading } from "@/components/common/SectionHeading";

const delicacies = [
  {
    name: "Thekua",
    text: "A crisp sweet of wheat flour and jaggery, often pressed with patterns. It is closely associated with Chhath Puja, when it is prepared at home as an offering.",
  },
  {
    name: "Sattu",
    text: "Roasted gram flour, an everyday staple across Bihar. It is used in drinks, stuffed breads and sweets such as sattu ladoo.",
  },
  {
    name: "Tilkut",
    text: "Sesame pounded with jaggery or sugar, a winter sweet widely enjoyed around Makar Sankranti.",
  },
  {
    name: "Laai",
    text: "Sweets made by binding puffed grains with jaggery — simple, light and part of many festive occasions.",
  },
];

export function Heritage() {
  return (
    <section aria-labelledby="heritage-heading" className="bg-brown text-cream">
      <Container className="grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] lg:sticky lg:top-28">
            <Image
              src="/images/sections/ingredients.webp"
              alt="Jaggery, wheat flour, sattu, sesame seeds, cardamom and ghee on a rustic wooden table"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            {business.usingSampleImages && (
              <SampleBadge className="absolute right-4 bottom-4">Sample image</SampleBadge>
            )}
          </div>
        </Reveal>

        <div className="flex flex-col gap-12 lg:col-span-7 lg:py-6">
          <div className="[&_h2]:text-cream [&_p]:text-cream/75">
            <SectionHeading
              id="heritage-heading"
              eyebrow="Our heritage"
              title="The sweets and snacks of Bihar"
              description="Bihar's kitchens have a rich tradition of sweets and snacks built on a few humble ingredients — wheat, gram, sesame, jaggery and ghee. Many of them are tied to the seasons and festivals they are made for."
            />
          </div>

          <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {delicacies.map((item, i) => (
              <Reveal key={item.name}>
                <div className="border-cream/15 flex flex-col gap-3 border-t pt-6">
                  <dt className="text-gold font-serif text-3xl font-semibold">{item.name}</dt>
                  <dd className="text-cream/75 text-sm leading-relaxed">{item.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
