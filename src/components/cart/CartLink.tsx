"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { getItemCount } from "@/lib/cart";
import { useCartItems } from "@/lib/cart-store";

export function CartLink({ onClick }: { onClick?: () => void }) {
  const items = useCartItems();
  const count = items ? getItemCount(items) : 0;
  return (
    <Link
      href="/cart"
      onClick={onClick}
      aria-label={count ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
      className="text-brown hover:bg-brown/5 relative grid size-11 place-items-center rounded-full transition-colors"
    >
      <ShoppingBag className="size-5" aria-hidden />
      {count > 0 && (
        <span
          aria-hidden
          className="bg-gold text-brown-dark absolute top-1 right-0.5 grid min-w-5 place-items-center rounded-full px-1 text-[11px] leading-5 font-semibold tabular-nums"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
