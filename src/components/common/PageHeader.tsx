import type { ReactNode } from "react";
import { Container } from "@/components/common/Container";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional media (e.g. an image) shown beside the text on large screens. */
  aside?: ReactNode;
};

export function PageHeader({ eyebrow, title, description, aside }: Props) {
  return (
    <div className="bg-cream">
      <Container
        className={`grid items-center gap-10 py-16 sm:py-20 ${aside ? "lg:grid-cols-2 lg:gap-16 lg:py-16" : ""}`}
      >
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-gold-dark flex items-center gap-3 text-xs font-medium tracking-[0.25em] uppercase">
            <span aria-hidden className="bg-gold h-px w-8" />
            {eyebrow}
          </p>
          <h1 className="text-brown text-5xl leading-[1.05] font-semibold sm:text-6xl">{title}</h1>
          {description && (
            <p className="text-ink-muted text-base leading-relaxed sm:text-lg">{description}</p>
          )}
        </div>
        {aside}
      </Container>
    </div>
  );
}
