# A&F Urban Haven

A curated luxury real-estate landing experience for the modern urbanite.

Built **from scratch** as a fresh Vite + React + TypeScript + Tailwind CSS v4 project. Two reference designs were consulted (an Airbnb-style bento layout and an editorial Urban Haven layout) — this codebase does not depend on either of those archives at runtime.

## Stack

- **Vite 6** + **React 19** + **TypeScript** (strict)
- **Tailwind CSS v4** (via `@tailwindcss/vite`, theme tokens defined inline in `src/index.css`)
- **lucide-react** for icons
- Fonts: **Playfair Display** (serif) + **Montserrat** (sans), loaded from Google Fonts
- No animation library yet — added in a later pass

## Design tokens

| Token | Value | Use |
|---|---|---|
| `--color-luxury-black` | `#1a1a1a` | Primary ink, dark sections |
| `--color-luxury-cream` | `#f8f5f2` | Page background, light surfaces |
| `--color-luxury-gold` | `#c5a059` | Accent, dividers, eyebrows |
| `--font-serif` | Playfair Display | Headings, prices, watermarks |
| `--font-sans` | Montserrat | Body, navigation, labels |

## Project layout

```
src/
  App.tsx               # composes sections
  main.tsx              # React root
  index.css             # Tailwind v4 import + @theme tokens + fonts
  components/
    Logo.tsx
    Navigation.tsx
    Hero.tsx
    Collection.tsx      # bento grid of "havens"
    Amenities.tsx       # 6 amenity cards
    Narrative.tsx       # dark "philosophy" section
    Community.tsx       # horizontal scroll gallery
    Destinations.tsx    # giant "Havens" watermark + city lists
    Footer.tsx
  lib/
    data.ts             # static content
```

## Getting started

```bash
npm install
npm run dev
```

Dev server runs on http://localhost:3000.

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — type-check then production build
- `npm run preview` — preview the production build
- `npm run lint` — type-check only
