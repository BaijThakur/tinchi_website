"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ShoppingBag } from "lucide-react";
import type { Product } from "@/types/product";
import { brand } from "@/config/brand";
import { business } from "@/config/business";
import { formatPrice } from "@/lib/format";
import { buildProductEnquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { cartActions } from "@/lib/cart-store";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { QuantityStepper } from "@/components/cart/QuantityStepper";

export function ProductOrderPanel({ product }: { product: Product }) {
  const [weight, setWeight] = useState(product.availableWeights[0]);
  const price = weight ? product.priceByWeight[weight] : undefined;
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState<string | null>(null);
  const unavailable = product.availability === "out-of-stock";

  const addToCart = () => {
    if (!weight) return;
    cartActions.add(product.slug, weight, quantity);
    setAdded(`${quantity} × ${product.name} (${weight}) added to your cart.`);
  };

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

      {!unavailable && weight && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <QuantityStepper label={`Quantity of ${product.name}`} value={quantity} onChange={setQuantity} />
          <button
            type="button"
            onClick={addToCart}
            className="bg-brown text-cream hover:bg-brown-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide transition-colors"
          >
            <ShoppingBag className="size-4" aria-hidden />
            Add to cart
          </button>
        </div>
      )}

      <p aria-live="polite" className="text-leaf -mt-2 text-sm empty:hidden">
        {added && (
          <>
            <Check className="mr-1.5 inline size-4" aria-hidden />
            {added}{" "}
            <Link href="/cart" className="text-brown font-medium underline underline-offset-4">
              View cart
            </Link>
          </>
        )}
      </p>

      <a
        href={buildWhatsAppUrl(buildProductEnquiryMessage(product.name, brand.name, weight))}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors sm:self-start ${
          unavailable
            ? "bg-brown text-cream hover:bg-brown-dark"
            : "border-brown/30 text-brown hover:border-brown border"
        }`}
      >
        <WhatsAppIcon className="size-4" />
        {unavailable ? "Ask about availability" : "Ask a question on WhatsApp"}
      </a>
    </div>
  );
}
