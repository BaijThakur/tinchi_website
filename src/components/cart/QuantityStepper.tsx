"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/cart";

type Props = {
  value: number;
  onChange: (value: number) => void;
  label: string;
  /** Allow going to 0 (e.g. to remove a cart line). */
  min?: number;
};

export function QuantityStepper({ value, onChange, label, min = 1 }: Props) {
  const button =
    "text-brown hover:bg-brown/5 grid size-9 place-items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-40";
  return (
    <div
      role="group"
      aria-label={label}
      className="border-brown/20 inline-flex items-center rounded-full border p-0.5"
    >
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={button}
      >
        <Minus className="size-4" aria-hidden />
      </button>
      <span aria-live="polite" className="text-ink w-8 text-center text-sm font-medium tabular-nums">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= MAX_QUANTITY}
        aria-label="Increase quantity"
        className={button}
      >
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  );
}
