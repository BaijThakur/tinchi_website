import { business } from "@/config/business";
import { type CartLine, getSubtotal } from "@/lib/cart";
import { type Enquiry, formatEnquiryDate } from "@/lib/enquiry";
import { formatPrice } from "@/lib/format";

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

export type OrderCustomer = {
  name: string;
  address: string;
  instructions?: string;
};

/** WhatsApp message listing every cart line, the subtotal and the customer's delivery details. */
export function buildOrderMessage(
  brandName: string,
  lines: CartLine[],
  customer: OrderCustomer,
): string {
  const items = lines.map(
    (line, i) =>
      `${i + 1}. ${line.product.name} (${line.weight}) × ${line.quantity} = ${formatPrice(line.lineTotal)}`,
  );
  const instructions = customer.instructions?.trim();
  return [
    `Hello ${brandName} 👋,`,
    "",
    "I'd like to place an order.",
    "",
    "🛒 *Order Details*",
    ...items,
    "",
    `💰 *Subtotal:* ${formatPrice(getSubtotal(lines))}`,
    "",
    "👤 *Customer Details*",
    `Name: ${customer.name.trim()}`,
    `Delivery Address: ${customer.address.trim()}`,
    ...(instructions ? [`Special Instructions: ${instructions}`] : []),
    "",
    "📦 *Note:* Delivery charges, if applicable, will be confirmed separately.",
    "",
    "Thank you!",
  ].join("\n");
}

export function buildGeneralEnquiryMessage(brandName: string): string {
  return `Hello ${brandName}, I'd like to place an order enquiry.`;
}

/** WhatsApp message for a general or bulk-order enquiry; empty optional fields are left out. */
export function buildEnquiryMessage(brandName: string, enquiry: Enquiry): string {
  const field = (label: string, value: string) => (value.trim() ? [`*${label}:* ${value.trim()}`] : []);
  const bulk = enquiry.type === "bulk";
  return [
    `Hello ${brandName}, I have a ${bulk ? "bulk order enquiry" : "question"}.`,
    "",
    ...field("Name", enquiry.name),
    ...field("Phone", enquiry.phone),
    ...field("City", enquiry.city),
    ...(bulk
      ? [
          ...field("Occasion", enquiry.occasion),
          ...field("Approx. quantity", enquiry.quantity),
          ...field("Needed by", enquiry.date ? formatEnquiryDate(enquiry.date) : ""),
        ]
      : []),
    ...field(bulk ? "Details" : "Message", enquiry.message),
  ].join("\n");
}
