export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Products", href: "/products" },
  { label: "Our Story", href: "/our-story" },
  { label: "Gift Boxes", href: "/gift-boxes" },
  { label: "Contact", href: "/contact" },
];

export const policyNav: NavItem[] = [
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms & Conditions", href: "/policies/terms" },
  { label: "Shipping & Delivery", href: "/policies/shipping" },
  { label: "Cancellation & Refunds", href: "/policies/refunds" },
  { label: "Grievance Redressal", href: "/policies/grievance" },
];
