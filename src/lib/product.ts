import type { Availability } from "@/types/product";

export const availabilityLabel: Record<Availability, string> = {
  "in-stock": "Available",
  "made-to-order": "Made to order",
  seasonal: "Seasonal",
  "out-of-stock": "Currently unavailable",
};
