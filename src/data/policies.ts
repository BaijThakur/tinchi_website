import { brand } from "@/config/brand";
import { business } from "@/config/business";

/**
 * DRAFT POLICY TEXT — general wording for a small business taking orders on WhatsApp.
 * The business must review it (ideally with a legal adviser) and fill in the
 * items under `toConfirm` before launch. Edit the text here; the pages update automatically.
 */
export type PolicySection = { heading: string; paragraphs: string[] };

export type Policy = {
  slug: string;
  navLabel: string;
  title: string;
  summary: string;
  sections: PolicySection[];
  /** Details only the business can supply. Shown on the page until removed. */
  toConfirm: string[];
  /** Shows the business and grievance contact details table. */
  showBusinessDetails?: boolean;
};

const seller = business.legalEntityName ?? brand.fullName;

export const policies: Policy[] = [
  {
    slug: "privacy",
    navLabel: "Privacy Policy",
    title: "Privacy Policy",
    summary: `How ${brand.name} collects, uses and protects the personal details you share when you order or enquire.`,
    sections: [
      {
        heading: "What we collect",
        paragraphs: [
          "When you order or send an enquiry, you share details such as your name, mobile number, delivery address and the items you want. You send these to us yourself through WhatsApp.",
          "The order and enquiry forms on this website do not send your details to our servers. They only prepare a WhatsApp message, which you can review before you choose to send it.",
          "Your cart is saved in your browser's local storage on your own device, so it is still there when you come back. We cannot see it.",
        ],
      },
      {
        heading: "How we use your details",
        paragraphs: [
          "We use your details to confirm, prepare and deliver your order, reply to your questions and send you updates you have asked for. We do not sell your personal details.",
        ],
      },
      {
        heading: "Who we share them with",
        paragraphs: [
          "We share your name, phone number and address with a delivery partner only when this is needed to deliver your order, or with authorities when the law requires it.",
          "Messages you send us on WhatsApp are also handled by WhatsApp under its own privacy policy.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "This website does not currently use analytics or advertising cookies. If we add them, we will update this policy first.",
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can ask us to show, correct or delete the personal details we hold about you by contacting us on WhatsApp or using the details on our Grievance Redressal page. You can clear your cart at any time by emptying it or clearing your browser's site data.",
        ],
      },
    ],
    toConfirm: [
      "Legal name of the business",
      "Email address for privacy requests",
      "How long order details are kept",
      "Review against the Digital Personal Data Protection Act, 2023",
    ],
  },
  {
    slug: "terms",
    navLabel: "Terms & Conditions",
    title: "Terms & Conditions",
    summary: `The terms that apply when you use this website and order from ${brand.name}.`,
    sections: [
      {
        heading: "About these terms",
        paragraphs: [
          `This website is run by ${seller}. By using it or placing an order, you agree to these terms.`,
        ],
      },
      {
        heading: "Orders",
        paragraphs: [
          "Sending us an order on WhatsApp is a request to buy. Your order is confirmed only after we reply to confirm availability, the final price and any delivery charge.",
          "We may decline or cancel an order, for example if an item is unavailable or we cannot deliver to your address. If you have already paid, we will refund you in full.",
        ],
      },
      {
        heading: "Prices and payment",
        paragraphs: [
          "Prices are in Indian rupees (₹). Prices shown on the website may change, and the final price is confirmed on WhatsApp before you pay. Payment options are shared when we confirm your order.",
        ],
      },
      {
        heading: "Our products",
        paragraphs: [
          "Our sweets and snacks are made in small batches, so their look, size and colour can vary slightly from the photos.",
          "If you have a food allergy or dietary need, please ask us about ingredients and allergens before you order.",
        ],
      },
      {
        heading: "Use of this website",
        paragraphs: [
          `The text, photos and design on this website belong to ${seller}. Please do not copy them for commercial use without our permission.`,
        ],
      },
      {
        heading: "Governing law",
        paragraphs: ["These terms are governed by the laws of India."],
      },
    ],
    toConfirm: [
      "Legal name of the business",
      "Accepted payment methods",
      "City whose courts handle disputes",
      "Any limits of liability you want to state",
    ],
  },
  {
    slug: "shipping",
    navLabel: "Shipping & Delivery",
    title: "Shipping & Delivery",
    summary: "Where we deliver, how long it takes and how delivery charges work.",
    sections: [
      {
        heading: "Where we deliver",
        paragraphs: [
          business.serviceArea
            ? `We currently deliver to ${business.serviceArea}.`
            : "We confirm whether we can deliver to your address when you send your order on WhatsApp.",
        ],
      },
      {
        heading: "Preparation time",
        paragraphs: [
          "Many of our items are made to order, so we prepare them after your order is confirmed. We will tell you when to expect your order when we confirm it.",
        ],
      },
      {
        heading: "Delivery charges",
        paragraphs: [
          "Delivery charges depend on your location and the size of your order. We always tell you the charge before you pay.",
        ],
      },
      {
        heading: "Delays",
        paragraphs: [
          "Delivery times are estimates. Festivals, weather and courier delays can sometimes add time, and we will keep you updated on WhatsApp if this happens.",
        ],
      },
      {
        heading: "Address and receiving your order",
        paragraphs: [
          "Please make sure your address, pincode and phone number are correct. When your order arrives, check that the package is intact and tell us straight away on WhatsApp if anything is wrong.",
        ],
      },
    ],
    toConfirm: [
      "Cities or areas you deliver to",
      "Delivery charges, or how they are worked out",
      "Typical preparation and delivery times",
      "Courier or delivery partners used",
    ],
  },
  {
    slug: "refunds",
    navLabel: "Cancellation & Refunds",
    title: "Cancellation & Refund Policy",
    summary: "How to cancel an order and what happens if something goes wrong with your delivery.",
    sections: [
      {
        heading: "Cancelling an order",
        paragraphs: [
          "Because most items are made to order, please message us on WhatsApp as soon as possible if you need to cancel. We can usually cancel before we start preparing your order. Once preparation has started, we may not be able to cancel it.",
        ],
      },
      {
        heading: "Damaged, missing or wrong items",
        paragraphs: [
          "If your order arrives damaged, has missing items or is not what you ordered, message us on WhatsApp with your order details and photos. After checking, we will offer a replacement or a refund.",
        ],
      },
      {
        heading: "Returns",
        paragraphs: [
          "For food safety reasons, we cannot take back food once it has been delivered, except where it was damaged or wrong as described above.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: ["Approved refunds are paid back using the original payment method where possible."],
      },
    ],
    toConfirm: [
      "Latest time an order can be cancelled",
      "How soon after delivery problems must be reported",
      "How long refunds take",
    ],
  },
  {
    slug: "grievance",
    navLabel: "Grievance Redressal",
    title: "Contact & Grievance Redressal",
    summary: "Who to contact if you have a complaint, and the details of our business.",
    sections: [
      {
        heading: "How to raise a complaint",
        paragraphs: [
          "Most questions are quickest to sort out on WhatsApp. If you are not happy with our reply, contact our grievance officer using the details on this page.",
          "We will acknowledge your complaint within 48 hours and aim to resolve it within one month, as required by the Consumer Protection (E-Commerce) Rules, 2020.",
        ],
      },
      {
        heading: "Food labelling",
        paragraphs: [
          "Ingredients, allergens, best-before dates and our FSSAI number will appear on product labels and product pages once confirmed.",
        ],
      },
    ],
    toConfirm: [
      "Legal name of the business",
      "Grievance officer's name, email and phone number",
      "Business address",
      "FSSAI registration or licence number",
    ],
    showBusinessDetails: true,
  },
];

export const getPolicyBySlug = (slug: string) => policies.find((p) => p.slug === slug);
