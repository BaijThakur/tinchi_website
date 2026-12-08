import { BookOpen, HandHeart, Leaf, MapPin } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeading } from "@/components/common/SectionHeading";

/** Keep these limited to claims the business can substantiate. */
const reasons = [
  {
    icon: BookOpen,
    title: "Traditional recipes",
    text: "Familiar home-style recipes, prepared the way they are made in family kitchens.",
  },
  {
    icon: Leaf,
    title: "Carefully selected ingredients",
    text: "Simple, recognisable ingredients chosen with care for every batch.",
  },
  {
    icon: MapPin,
    title: "Authentic regional flavours",
    text: "The tastes of Bihar and eastern India, for those who miss them and those discovering them.",
  },
  {
    icon: HandHeart,
    title: "Thoughtful preparation",
    text: "Made in small batches with attention to detail, from kitchen to packing.",
  },
];

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="why-heading"
          eyebrow="Why choose us"
          title="Made with care, the traditional way"
          align="center"
        />
        <ul className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {reasons.map(({ icon: Icon, title, text }, i) => (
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
  );
}
