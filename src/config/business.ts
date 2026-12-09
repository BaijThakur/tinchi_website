/**
 * Business and contact details.
 * Values set to null are not yet supplied and render as clearly labelled placeholders.
 * Never put secrets here — this file ships to the browser.
 */
export const business = {
  /** International format without "+" or spaces, e.g. "919876543210". */
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "918904714589",
  phone: "+918904714589" as string | null,
  email: null as string | null,
  instagramHandle: "tinchi_snacks" as string | null,
  address: null as string | null,
  city: "Bengaluru",
  serviceArea: null as string | null,
  fssaiLicenseNumber: null as string | null,
  legalEntityName: null as string | null,
  grievanceOfficer: null as string | null,
  /** Date the policy pages were last reviewed, e.g. "1 January 2027". */
  policiesLastUpdated: null as string | null,
  /** Set to true once the policy pages have been reviewed by the business (and ideally a legal adviser). */
  policiesReviewed: false,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  currency: "INR",
  /** Shown when prices in data/products.ts are still samples. */
  usingSamplePrices: true,
  /** Marks images that are design-stage samples, not real product photography. */
  usingSampleImages: true,
} as const;

export const socialLinks = {
  instagram: business.instagramHandle ? `https://instagram.com/${business.instagramHandle}` : null,
} as const;
