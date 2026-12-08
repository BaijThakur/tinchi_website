"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import { brand } from "@/config/brand";
import { business } from "@/config/business";
import { formatPrice } from "@/lib/format";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";

export function ProductOrderPanel({ product }: { product: Product }) {
  const [weight, setWeight] = useState(product.availableWeights[0]);
  const price = weight ? product.priceByWeight[weight] : undefined;
  const unavailable = product.availability === "out-of-stock";

  return (
    <div className="flex flex-col gap-6">
      {product.availableWeights.length > 0 && (
        <fieldset>
          <legend className="text-ink mb-3 text-sm font-medium">Choose a size</legend>
          <div className="flex flex-wrap gap-2">
            {product.availableWeights.map((option) => (
              <label key={option} className="cursor-pointer">
                <input
                  type="radio"
                  name="weight"
                  value={option}
                  checked={weight === option}
                  onChange={() => setWeight(option)}
                  className="peer sr-only"
                />
                <span className="border-brown/20 text-brown peer-checked:border-brown peer-checked:bg-brown peer-checked:text-cream peer-focus-visible:ring-gold hover:border-brown inline-flex min-w-20 flex-col items-center rounded-xl border px-4 py-2.5 text-sm transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2">
                  <span className="font-medium">{option}</span>
                  <span className="text-xs opacity-80">{formatPrice(product.priceByWeight[option])}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {price !== undefined && (
        <p className="text-ink">
          <span className="text-3xl font-semibold">{formatPrice(price)}</span>
          <span className="text-ink-muted"> / {weight}</span>
          {business.usingSamplePrices && (
            <span className="text-ink-muted/80 mt-1 block text-[11px] tracking-widest uppercase">
              Sample price
            </span>
          )}
        </p>
      )}

      <a
        href={buildWhatsAppUrl(buildProductEnquiryMessage(product.name, brand.name, weight))}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-brown text-cream hover:bg-brown-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors sm:self-start"
      >
        <WhatsAppIcon className="size-5" />
        {unavailable ? "Ask about availability" : "Order on WhatsApp"}
      </a>
    </div>
  );
}
