export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  location?: string;
};

/**
 * Only add genuine testimonials supplied by the business, with the customer's consent.
 * The homepage section stays hidden-in-favour-of-an-invitation while this list is empty.
 */
export const testimonials: Testimonial[] = [];
