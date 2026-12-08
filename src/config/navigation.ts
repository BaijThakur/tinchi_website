import { policies } from "@/data/policies";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products" },
  { label: "Our Story", href: "/our-story" },
  { label: "Gift Boxes", href: "/gift-boxes" },
  { label: "Contact", href: "/contact" },
];

export const policyNav: NavItem[] = policies.map((p) => ({ label: p.navLabel, href: `/policies/${p.slug}` }));
