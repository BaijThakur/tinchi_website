"use client";

import { type FormEvent, useRef, useState } from "react";
import type { CartLine } from "@/lib/cart";
import { brand } from "@/config/brand";
import { business } from "@/config/business";
import { buildOrderMessage, buildWhatsAppUrl, type OrderCustomer } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

type Field = keyof OrderCustomer;
type Errors = Partial<Record<Field, string>>;

const limits = { name: 60, address: 300, instructions: 300 };

export function validateCustomer(customer: OrderCustomer): Errors {
  const errors: Errors = {};
  const name = customer.name.trim();
  const address = customer.address.trim();
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > limits.name) errors.name = `Please keep your name under ${limits.name} characters.`;
  if (address.length < 10 || !/(^|\D)\d{3}[ \u00a0]?\d{3}(\D|$)/.test(address))
    errors.address = "Please enter your full delivery address, including the 6-digit pincode.";
  else if (address.length > limits.address)
    errors.address = `Please keep the address under ${limits.address} characters.`;
  if ((customer.instructions?.trim().length ?? 0) > limits.instructions)
    errors.instructions = `Please keep instructions under ${limits.instructions} characters.`;
  return errors;
}

const inputClass =
  "border-brown/20 bg-cream-light text-ink placeholder:text-ink-muted/60 focus:border-brown w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors aria-invalid:border-red-700";

export function CheckoutForm({ lines }: { lines: CartLine[] }) {
  const [customer, setCustomer] = useState<OrderCustomer>({ name: "", address: "", instructions: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: Field) => (e: { target: { value: string } }) => {
    setCustomer((c) => ({ ...c, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateCustomer(customer);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as Field[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    const message = buildOrderMessage(brand.name, lines, customer, {
      samplePrices: business.usingSamplePrices,
    });
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const describedBy = (field: Field) => (errors[field] ? `${field}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-ink text-sm font-medium">
          Your name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={customer.name}
          onChange={set("name")}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy("name")}
          className={inputClass}
        />
        {errors.name && (
          <p id="name-error" className="text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="address" className="text-ink text-sm font-medium">
          Delivery address
        </label>
        <textarea
          id="address"
          name="address"
          rows={3}
          autoComplete="street-address"
          placeholder="House, street, area, city, pincode"
          value={customer.address}
          onChange={set("address")}
          aria-invalid={errors.address ? true : undefined}
          aria-describedby={describedBy("address")}
          className={inputClass}
        />
        {errors.address && (
          <p id="address-error" className="text-sm text-red-700">
            {errors.address}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="instructions" className="text-ink text-sm font-medium">
          Special instructions <span className="text-ink-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="instructions"
          name="instructions"
          rows={2}
          placeholder="Delivery date, gift note, etc."
          value={customer.instructions}
          onChange={set("instructions")}
          aria-invalid={errors.instructions ? true : undefined}
          aria-describedby={describedBy("instructions")}
          className={inputClass}
        />
        {errors.instructions && (
          <p id="instructions-error" className="text-sm text-red-700">
            {errors.instructions}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="bg-brown text-cream hover:bg-brown-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors"
      >
        <WhatsAppIcon className="size-5" />
        Send order on WhatsApp
      </button>
      <p className="text-ink-muted text-xs leading-relaxed" aria-live="polite">
        {sent
          ? "WhatsApp opened in a new tab with your order. Send the message there to confirm — we'll reply with the final total."
          : "This opens WhatsApp with your order filled in. Nothing is charged here; we confirm the final total and delivery on WhatsApp."}
      </p>
    </form>
  );
}
