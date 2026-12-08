"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { brand } from "@/config/brand";
import { mainNav } from "@/config/navigation";
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { CartLink } from "@/components/cart/CartLink";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage(brand.name));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return setOpen(false);
      if (!open || e.key !== "Tab") return;
      // Keep focus within the header and open menu, since the menu covers the page.
      const focusable = [headerRef.current, menuRef.current]
        .flatMap((el) => Array.from(el?.querySelectorAll<HTMLElement>("a[href], button") ?? []))
        .filter((el) => el.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      const outside = !active || !focusable.includes(active);
      if (e.shiftKey && (active === first || outside)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (active === last || outside)) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open
            ? "bg-cream-light/95 shadow-[0_1px_0_rgba(113,61,40,0.08)] backdrop-blur"
            : "bg-cream-light"
        }`}
      >
        <Container className="flex h-18 items-center justify-between gap-6 lg:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink hover:text-brown text-sm tracking-wide transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <CartLink onClick={() => setOpen(false)} />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brown text-cream hover:bg-brown-dark hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex"
            >
              <WhatsAppIcon />
              Order on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="text-brown hover:bg-brown/5 grid size-11 place-items-center rounded-full lg:hidden"
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </Container>
      </header>
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="bg-cream-light fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto lg:hidden"
      >
        <Container className="flex flex-col gap-2 py-8">
          <nav aria-label="Mobile">
            <ul className="divide-brown/10 flex flex-col divide-y">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-brown block py-4 font-serif text-3xl"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brown text-cream mt-6 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-medium"
          >
            <WhatsAppIcon className="size-5" />
            Order on WhatsApp
          </a>
        </Container>
      </div>
    </>
  );
}
