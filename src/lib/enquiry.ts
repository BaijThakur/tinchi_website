export type EnquiryType = "general" | "bulk";

export type Enquiry = {
  type: EnquiryType;
  name: string;
  phone: string;
  city: string;
  occasion: string;
  quantity: string;
  date: string;
  message: string;
};

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export const emptyEnquiry = (type: EnquiryType): Enquiry => ({
  type,
  name: "",
  phone: "",
  city: "",
  occasion: "",
  quantity: "",
  date: "",
  message: "",
});

export const MAX_BULK_QUANTITY = 10000;
const MAX_MESSAGE = 500;

/** Indian mobile number, optionally prefixed with +91 / 91 / 0. */
export function isValidIndianMobile(phone: string): boolean {
  return /^(?:\+?91|0)?[6-9]\d{9}$/.test(phone.replace(/[\s-]/g, ""));
}

/** `today` is the customer's local date as YYYY-MM-DD, used to reject past dates. */
export function validateEnquiry(enquiry: Enquiry, today: string): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = enquiry.name.trim();
  const phone = enquiry.phone.trim();
  const message = enquiry.message.trim();

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 60) errors.name = "Please keep your name under 60 characters.";

  if (phone && !isValidIndianMobile(phone)) errors.phone = "Please enter a valid 10-digit mobile number.";

  if (enquiry.city.trim().length > 60) errors.city = "Please keep the city under 60 characters.";

  if (message.length > MAX_MESSAGE)
    errors.message = `Please keep your message under ${MAX_MESSAGE} characters.`;

  if (enquiry.type === "general") {
    if (message.length < 10) errors.message ??= "Please tell us a little about your enquiry.";
    return errors;
  }

  const quantity = Number(enquiry.quantity);
  if (!enquiry.quantity.trim()) errors.quantity = "Please enter an approximate number of boxes or packs.";
  else if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_BULK_QUANTITY)
    errors.quantity = `Please enter a whole number between 1 and ${MAX_BULK_QUANTITY.toLocaleString("en-IN")}.`;

  if (enquiry.date && !/^\d{4}-\d{2}-\d{2}$/.test(enquiry.date)) errors.date = "Please choose a valid date.";
  else if (enquiry.date && enquiry.date < today) errors.date = "Please choose a date from today onwards.";

  return errors;
}

/** Formats a YYYY-MM-DD date as e.g. "12 Jan 2027". */
export function formatEnquiryDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function localDateString(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
