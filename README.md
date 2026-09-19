# Yoga Studio — «Гармония движения»

Website for a yoga studio: class descriptions, weekly schedule, and pricing.
Built with Next.js (App Router) and follows a Feature-Sliced Design (FSD)
project structure.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router, Turbopack)
- React + TypeScript
- Tailwind CSS
- ESLint + Prettier

## Project Structure

The codebase follows FSD layering:

```
src/
  app/         # Next.js routes (pages, layout, global styles)
  widgets/     # Composite blocks made of entities/features (Header, Footer, sections)
  features/    # User-facing actions (e.g. sign up for a class)
  entities/    # Business entities and their UI (activities, price, schedule)
  shared/      # Reusable UI kit, assets, and config
```

## Pages

- `/` — home page (hero, about, contacts)
- `/classes` — list of classes with detailed descriptions in a modal
- `/schedule` — weekly class schedule
- `/price` — pricing and subscriptions

## Getting Started

Install dependencies and run the dev server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — build for production
- `pnpm start` — run the production build
- `pnpm lint` / `pnpm lint:fix` — lint the codebase
- `pnpm format` / `pnpm format:check` — format with Prettier
