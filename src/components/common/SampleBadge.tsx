/** Small label marking content that is still a placeholder (sample image/price). */
export function SampleBadge({
  children = "Sample",
  className = "",
}: {
  children?: string;
  className?: string;
}) {
  return (
    <span
      className={`bg-cream-light/90 text-ink-muted inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] uppercase backdrop-blur ${className}`}
    >
      {children}
    </span>
  );
}
