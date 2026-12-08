"use client";

import { useSyncExternalStore } from "react";
import { addItem, type CartItem, parseCart, removeItem, setItemQuantity } from "@/lib/cart";

const STORAGE_KEY = "cart:v1";

let items: CartItem[] = [];
let loaded = false;
const listeners = new Set<() => void>();

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    items = parseCart(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    items = [];
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function update(next: (current: CartItem[]) => CartItem[]) {
  ensureLoaded();
  items = next(items);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage can be unavailable (private mode, quota); the cart still works for this page view.
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    items = parseCart(e.newValue);
    emit();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): CartItem[] {
  ensureLoaded();
  return items;
}

/** null on the server and during hydration, so markup never depends on localStorage. */
function getServerSnapshot(): CartItem[] | null {
  return null;
}

export const cartActions = {
  add: (slug: string, weight: string, quantity = 1) => update((c) => addItem(c, slug, weight, quantity)),
  setQuantity: (slug: string, weight: string, quantity: number) =>
    update((c) => setItemQuantity(c, slug, weight, quantity)),
  remove: (slug: string, weight: string) => update((c) => removeItem(c, slug, weight)),
  clear: () => update(() => []),
};

/** Cart items persisted in localStorage, or null until the client has hydrated. */
export function useCartItems(): CartItem[] | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
