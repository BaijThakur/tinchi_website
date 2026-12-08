# tinchi_website

Website for a homemade Indian sweets and traditional snacks brand (working name configured in `src/config/brand.ts`).

Built with Next.js (App Router), TypeScript, Tailwind CSS and Lucide icons. No database or payments in v1 — product data is static and orders are placed as WhatsApp enquiries.

## Getting started

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_WHATSAPP_NUMBER
npm run dev                  # http://localhost:3000
```

| Script                        | Purpose                                |
| ----------------------------- | -------------------------------------- |
| `npm run dev`                 | Development server                     |
| `npm run build` / `npm start` | Production build / serve               |
| `npm run lint`                | ESLint                                 |
| `npm run typecheck`           | TypeScript                             |
| `npm run format`              | Prettier (with Tailwind class sorting) |

## Where to edit content

| What                                                          | File                                        |
| ------------------------------------------------------------- | ------------------------------------------- |
| Brand name, tagline, story summary, logo                      | `src/config/brand.ts`                       |
| Phone, email, Instagram, address, FSSAI, sample-content flags | `src/config/business.ts`                    |
| Navigation and policy links                                   | `src/config/navigation.ts`                  |
| Products (prices, weights, images, ingredients…)              | `src/data/products.ts`                      |
| Customer testimonials (genuine only)                          | `src/data/testimonials.ts`                  |
| Colours and fonts                                             | `src/app/globals.css`, `src/app/layout.tsx` |

Values left as `null` render as clearly labelled "to be added" placeholders. Product images in `public/images` are AI-generated design samples and are labelled "Sample image" on the site until `usingSampleImages` is set to `false`.

See [`docs/PLAN.md`](docs/PLAN.md) for the architecture, design system and staged roadmap.
