import { brand } from "@/config/brand";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-heading" className="border-brown/10 bg-cream border-y">
      <Container className="py-20 sm:py-28">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <p className="text-gold-dark text-xs font-medium tracking-[0.3em] uppercase">
            Welcome to {brand.name}
          </p>
          <h2
            id="intro-heading"
            className="text-brown text-3xl leading-snug font-medium sm:text-4xl lg:text-[2.75rem]"
          >
            Recipes we grew up with, made the way they have always been made at home —
            <span className="text-gold-dark italic"> slowly, simply and with care.</span>
          </h2>
          <p className="text-ink-muted max-w-2xl text-base leading-relaxed sm:text-lg">
            {brand.name} is inspired by family kitchens and the food heritage of Bihar. We prepare traditional
            sweets and snacks using familiar recipes and ingredients, so every box carries the comfort of
            homemade food — wherever you are.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
