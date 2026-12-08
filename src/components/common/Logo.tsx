import Image from "next/image";
import Link from "next/link";
import { brand } from "@/config/brand";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "dark" ? "text-brown" : "text-cream";
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 ${color}`}
      aria-label={`${brand.name} home`}
    >
      {brand.logo.src ? (
        <Image src={brand.logo.src} alt={brand.logo.alt} width={40} height={40} />
      ) : (
        <span
          aria-hidden
          className="border-gold text-gold grid size-10 place-items-center rounded-full border font-serif text-xl font-semibold"
        >
          {brand.name.charAt(0)}
        </span>
      )}
      <span className="flex flex-col leading-none">
        <span className="font-serif text-2xl font-semibold tracking-[0.08em]">{brand.name}</span>
        <span className="text-gold mt-1 text-[0.65rem] font-medium tracking-[0.24em] uppercase">
          {brand.descriptor}
        </span>
      </span>
    </Link>
  );
}
