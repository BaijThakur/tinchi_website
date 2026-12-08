"use client";

import Image from "next/image";
import Link from "next/link";
import { ImageOff, ShoppingBag, Trash2 } from "lucide-react";
import type { Product } from "@/types/product";
import { business } from "@/config/business";
import { getSubtotal, resolveCartLines } from "@/lib/cart";
import { cartActions, useCartItems } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { ButtonLink } from "@/components/common/ButtonLink";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { QuantityStepper } from "@/components/cart/QuantityStepper";

export function CartView({ products }: { products: Product[] }) {
  const items = useCartItems();

  if (items === null) {
    return <div aria-busy="true" className="bg-cream h-64 animate-pulse rounded-2xl" />;
  }

  const lines = resolveCartLines(items, products);

  if (lines.length === 0) {
    return (
      <div className="border-brown/15 flex flex-col items-center rounded-2xl border border-dashed px-6 py-20 text-center">
        <ShoppingBag className="text-gold size-10" aria-hidden />
        <p className="text-brown mt-4 font-serif text-3xl">Your cart is empty</p>
        <p className="text-ink-muted mt-2 max-w-sm text-sm">
          Add a few sweets or snacks and they&apos;ll appear here.
        </p>
        <ButtonLink href="/products" className="mt-8">
          Browse products
        </ButtonLink>
      </div>
    );
  }

  const subtotal = getSubtotal(lines);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <section aria-labelledby="cart-items-heading" className="lg:col-span-7">
        <div className="flex items-baseline justify-between">
          <h2 id="cart-items-heading" className="text-brown text-2xl font-semibold">
            Items
          </h2>
          <button
            type="button"
            onClick={cartActions.clear}
            className="text-ink-muted hover:text-brown text-sm underline-offset-4 hover:underline"
          >
            Clear cart
          </button>
        </div>

        <ul className="divide-brown/10 border-brown/10 mt-4 divide-y border-y">
          {lines.map((line) => {
            const image = line.product.images[0];
            return (
              <li key={line.key} className="flex gap-4 py-5">
                <Link
                  href={`/products/${line.product.slug}`}
                  className="bg-cream relative size-20 shrink-0 overflow-hidden rounded-xl sm:size-24"
                >
                  {image ? (
                    <Image src={image.src} alt={image.alt} fill sizes="96px" className="object-cover" />
                  ) : (
                    <ImageOff className="text-ink-muted absolute inset-0 m-auto size-5" aria-hidden />
                  )}
                </Link>
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${line.product.slug}`}
                        className="text-brown font-serif text-xl font-semibold hover:underline"
                      >
                        {line.product.name}
                      </Link>
                      <p className="text-ink-muted text-sm">
                        {line.weight} · {formatPrice(line.unitPrice)} each
                      </p>
                    </div>
                    <p className="text-ink font-medium tabular-nums">{formatPrice(line.lineTotal)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <QuantityStepper
                      label={`Quantity of ${line.product.name} (${line.weight})`}
                      value={line.quantity}
                      onChange={(q) => cartActions.setQuantity(line.product.slug, line.weight, q)}
                    />
                    <button
                      type="button"
                      onClick={() => cartActions.remove(line.product.slug, line.weight)}
                      aria-label={`Remove ${line.product.name} (${line.weight})`}
                      className="text-ink-muted hover:text-brown inline-flex items-center gap-1.5 text-sm"
                    >
                      <Trash2 className="size-4" aria-hidden />
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <dl className="mt-6 flex items-baseline justify-between">
          <dt className="text-ink">Subtotal</dt>
          <dd className="text-right">
            <span className="text-ink text-2xl font-semibold tabular-nums">{formatPrice(subtotal)}</span>
            {business.usingSamplePrices && (
              <span className="text-ink-muted/80 block text-[11px] tracking-widest uppercase">
                Sample prices
              </span>
            )}
          </dd>
        </dl>
        <p className="text-ink-muted mt-1 text-sm">Delivery charges, if any, are confirmed on WhatsApp.</p>
      </section>

      <section
        aria-labelledby="checkout-heading"
        className="bg-cream h-fit rounded-2xl p-6 sm:p-8 lg:col-span-5"
      >
        <h2 id="checkout-heading" className="text-brown text-2xl font-semibold">
          Delivery details
        </h2>
        <p className="text-ink-muted mt-1 mb-6 text-sm">
          We&apos;ll use these to confirm your order on WhatsApp.
        </p>
        <CheckoutForm lines={lines} />
      </section>
    </div>
  );
}
