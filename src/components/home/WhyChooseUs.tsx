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
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="h-full">
              <Reveal className="group bg-cream-light border-brown/10 hover:border-gold/60 hover:shadow-brown/10 flex h-full flex-col items-center gap-4 rounded-3xl border p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="border-gold/50 bg-cream text-brown group-hover:bg-brown group-hover:text-cream grid size-16 place-items-center rounded-full border transition-colors duration-300">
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
