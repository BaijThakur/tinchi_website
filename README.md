# tinchi_website

Website for a homemade Indian sweets and traditional snacks brand (working name configured in `src/config/brand.ts`).

Built with Next.js (App Router), TypeScript, Tailwind CSS and Lucide icons. No database or payments in v1 — product data is static and orders are placed as WhatsApp enquiries.

## Launch the app locally

### Prerequisites

- Node.js and npm
- A terminal opened in the project folder

### Install and start

On Windows PowerShell, run:

```powershell
npm.cmd ci
npm.cmd run dev
```

On macOS or Linux, run:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Leave the terminal running while you use the app; press **Ctrl+C** in that terminal to stop the server.

The WhatsApp contact number is optional for local development. To configure it, copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the number in international format using digits only. On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Restart the development server after changing `.env.local`.

### Troubleshooting

- If PowerShell blocks `npm` because script execution is disabled, use `npm.cmd` as shown above.
- If port 3000 is already in use, start the app on another port with `npm.cmd run dev -- --port 3001` on Windows, or `npm run dev -- --port 3001` on macOS/Linux. Then open `http://localhost:3001`.
- If dependencies are missing or out of sync with the lockfile, run `npm.cmd ci` on Windows or `npm ci` on macOS/Linux.

## Project scripts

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
