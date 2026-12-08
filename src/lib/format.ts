const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return inr.format(amount);
}

export function getStartingPrice(priceByWeight: Record<string, number>): number | null {
  const values = Object.values(priceByWeight);
  return values.length ? Math.min(...values) : null;
}
