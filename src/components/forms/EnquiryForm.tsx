"use client";

import { type FormEvent, useId, useRef, useState, useSyncExternalStore } from "react";
import { brand } from "@/config/brand";
import { occasions } from "@/data/gifting";
import {
  type Enquiry,
  type EnquiryErrors,
  type EnquiryType,
  emptyEnquiry,
  localDateString,
  MAX_BULK_QUANTITY,
  validateEnquiry,
} from "@/lib/enquiry";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { errorId, FormField, inputClass } from "@/components/forms/FormField";

type Props = {
  defaultType?: EnquiryType;
  /** Hide the general/bulk switch (e.g. on the gift boxes page). */
  fixedType?: boolean;
};

const types: { value: EnquiryType; label: string }[] = [
  { value: "general", label: "General enquiry" },
  { value: "bulk", label: "Bulk / gifting order" },
];

const noopSubscribe = () => () => {};

/** Today's local date, or undefined while prerendering (the build has no "today" for the visitor). */
function useToday(): string | undefined {
  return useSyncExternalStore(noopSubscribe, localDateString, () => undefined);
}

export function EnquiryForm({ defaultType = "general", fixedType = false }: Props) {
  const [enquiry, setEnquiry] = useState<Enquiry>(() => emptyEnquiry(defaultType));
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();
  const id = (field: keyof Enquiry) => `${uid}-${field}`;
  const bulk = enquiry.type === "bulk";
  const today = useToday();

  const set = (field: keyof Enquiry) => (e: { target: { value: string } }) => {
    setEnquiry((current) => ({ ...current, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const control = (field: keyof Enquiry) => ({
    id: id(field),
    name: field,
    value: enquiry[field],
    onChange: set(field),
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorId(id(field)) : undefined,
    className: inputClass,
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateEnquiry(enquiry, localDateString());
    const dateInput = formRef.current?.querySelector<HTMLInputElement>('[name="date"]');
    if (dateInput?.validity.badInput) found.date = "Please choose a valid date.";
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Enquiry)[]).find((k) => found[k]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    window.open(buildWhatsAppUrl(buildEnquiryMessage(brand.name, enquiry)), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      {!fixedType && (
        <fieldset className="sm:col-span-2">
          <legend className="text-ink mb-3 text-sm font-medium">What can we help with?</legend>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => (
              <label
                key={t.value}
                className="border-brown/20 text-brown has-checked:border-brown has-checked:bg-brown has-checked:text-cream has-focus-visible:ring-gold cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-focus-visible:ring-2"
              >
                <input
                  type="radio"
                  name="type"
                  value={t.value}
                  checked={enquiry.type === t.value}
                  onChange={() => setEnquiry((c) => ({ ...c, type: t.value }))}
                  className="sr-only"
                />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <FormField id={id("name")} label="Your name" error={errors.name}>
        <input autoComplete="name" {...control("name")} />
      </FormField>
      <FormField id={id("phone")} label="Mobile number" optional error={errors.phone}>
        <input
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="98765 43210"
          {...control("phone")}
        />
      </FormField>

      {bulk && (
        <>
          <FormField id={id("occasion")} label="Occasion" optional error={errors.occasion}>
            <select {...control("occasion")}>
              <option value="">Select an occasion</option>
              {occasions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </FormField>
          <FormField id={id("quantity")} label="Approx. number of boxes / packs" error={errors.quantity}>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_BULK_QUANTITY}
              step={1}
              {...control("quantity")}
            />
          </FormField>
          <FormField id={id("date")} label="Needed by" optional error={errors.date}>
            <input type="date" min={today} {...control("date")} />
          </FormField>
        </>
      )}

      <FormField id={id("city")} label="City" optional error={errors.city}>
        <input autoComplete="address-level2" {...control("city")} />
      </FormField>

      <FormField
        id={id("message")}
        label={bulk ? "Anything else we should know?" : "Your message"}
        optional={bulk}
        error={errors.message}
        className="sm:col-span-2"
      >
        <textarea
          rows={4}
          placeholder={bulk ? "Products you have in mind, budget per box, gift notes…" : "How can we help?"}
          {...control("message")}
        />
      </FormField>

      <div className="flex flex-col gap-3 sm:col-span-2">
        <button
          type="submit"
          className="bg-brown text-cream hover:bg-brown-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors sm:self-start"
        >
          <WhatsAppIcon className="size-5" />
          Send on WhatsApp
        </button>
        <p className="text-ink-muted text-xs leading-relaxed" aria-live="polite">
          {sent
            ? "WhatsApp opened in a new tab with your enquiry. Send the message there and we'll get back to you."
            : "This opens WhatsApp with your details filled in, so you can review them before sending."}
        </p>
      </div>
    </form>
  );
}
