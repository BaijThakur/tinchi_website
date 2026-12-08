type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  id?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "left", id }: Props) {
  const alignment = align === "center" ? "mx-auto text-center items-center" : "items-start";
  return (
    <div className={`flex max-w-2xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <p className="text-gold-dark flex items-center gap-3 text-xs font-medium tracking-[0.25em] uppercase">
          <span aria-hidden className="bg-gold h-px w-8" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="text-brown text-4xl leading-[1.1] font-semibold sm:text-5xl">
        {title}
      </h2>
      {description && <p className="text-ink-muted text-base leading-relaxed sm:text-lg">{description}</p>}
    </div>
  );
}
