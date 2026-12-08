import { business } from "@/config/business";

/** Builds a standard WhatsApp click-to-chat URL (https://wa.me/<number>?text=...). */
export function buildWhatsAppUrl(message?: string, number: string | null = business.whatsappNumber): string {
  const digits = number?.replace(/\D/g, "") ?? "";
  const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildProductEnquiryMessage(productName: string, brandName: string, weight?: string): string {
  const item = weight ? `${productName} (${weight})` : productName;
  return `Hello ${brandName}, I'd like to enquire about ${item}.`;
}

export function buildGeneralEnquiryMessage(brandName: string): string {
  return `Hello ${brandName}, I'd like to place an order enquiry.`;
}
