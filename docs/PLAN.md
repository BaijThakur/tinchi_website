# Plan

## Stages

| Stage | Scope                                                                                                     | Status |
| ----- | --------------------------------------------------------------------------------------------------------- | ------ |
| 1     | Project setup, design system, brand/business config, product model + sample data, **homepage**            | Done   |
| 2     | Products page (category filters) and product detail page                                                  | Done   |
| 3     | Cart (weights, quantities, subtotal, localStorage) and WhatsApp order message                             | Done   |
| 4     | Our Story, Gift Boxes and Contact pages (enquiry + bulk-order form with validation)                       | Done   |
| 5     | Policy pages, SEO (sitemap, robots, JSON-LD for products and business), 404                               | Done   |
| 6     | Automated tests (unit: cart maths + WhatsApp message; e2e: navigation, filters, cart), accessibility pass | Next   |
| 7     | Vercel deployment, environment variables, custom domain                                                   |        |

## Architecture

```
src/
  app/                 routes (App Router); one folder per page
  components/
    layout/            Header, Footer
    home/              homepage sections
    products/          ProductCard, catalogue, filters, order panel
    forms/             FormField, EnquiryForm (general + bulk, sent via WhatsApp)
    cart/              CartView, CheckoutForm, QuantityStepper, CartLink
    seo/               JsonLd
    common/            Container, ButtonLink, SectionHeading, Logo, Reveal, badges
  config/              brand.ts, business.ts, navigation.ts — single source of truth
  data/                products.ts, categories.ts, gifting.ts, policies.ts, testimonials.ts
  lib/                 whatsapp.ts, cart.ts, enquiry.ts, seo.ts (metadata + JSON-LD), format.ts
  types/               product.ts
```

- All pages are statically prerendered; no server runtime is needed beyond Next.js on Vercel.
- The WhatsApp number comes from `NEXT_PUBLIC_WHATSAPP_NUMBER`. If unset, links open WhatsApp without a pre-selected contact.
- Scroll animations use CSS scroll-driven animations (no JS); content is always visible in unsupported browsers and with reduced motion.

## Design system

| Token                   | Value                 | Use                                      |
| ----------------------- | --------------------- | ---------------------------------------- |
| `cream` / `cream-light` | `#F5EBDD` / `#FAF5EE` | Section and page backgrounds             |
| `brown`                 | `#713D28`             | Headings, primary buttons, heritage band |
| `gold`                  | `#C99A45`             | Eyebrows, accents, rules                 |
| `ink`                   | `#30251E`             | Body text                                |
| `leaf`                  | `#667456`             | Optional accent (reserved)               |
| Heading font            | Cormorant Garamond    | Serif display headings                   |
| Body font               | DM Sans               | Body copy and UI                         |

## Content needed from the business

- Final brand name and logo (currently "Tinchi – Healthy Bites" with a letter monogram).
- WhatsApp number, phone, email, Instagram handle, business address / service area.
- FSSAI registration or licence number, legal entity name, grievance officer details.
- Real product photographs (current images are AI-generated samples).
- Final product list with prices, weights, ingredients, allergens, shelf life and storage instructions.
- Genuine customer testimonials (with consent).
- Founder / family story details for the Our Story page.
- Delivery areas, charges and timelines; cancellation and refund terms.
- Confirmation that "Why choose us" statements on the homepage are accurate.
