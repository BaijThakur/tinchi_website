import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light";

const variants: Record<Variant, string> = {
  primary:
    "bg-brown text-cream shadow-md shadow-brown/20 hover:-translate-y-0.5 hover:bg-brown-dark hover:shadow-lg hover:shadow-brown/25",
  secondary: "border border-brown/30 text-brown hover:-translate-y-0.5 hover:border-brown hover:bg-brown/5",
  ghost: "text-brown underline-offset-4 hover:underline px-0",
  light: "bg-cream-light text-brown shadow-md shadow-black/10 hover:-translate-y-0.5 hover:bg-cream",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className = "",
  ...rest
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
