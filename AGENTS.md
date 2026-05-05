# AGENTS.md

This file describes the project architecture and conventions for AI agents working on this codebase.

## Project Overview

A single-page marketing website for **Pristine Touch Cleaning Services** — a professional cleaning business serving Oklahoma County and Canadian County, Oklahoma. Built with TanStack Start (React + Vite) and deployed on Netlify.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables + inline styles |
| Fonts | Cormorant Garamond (headings) + Plus Jakarta Sans (body) via Google Fonts |
| Forms | Netlify Forms (AJAX fetch + static HTML skeleton) |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
public/
  booking-form.html   # Static Netlify Forms skeleton — must stay in sync with BookingForm component
  favicon.ico
src/
  routes/
    __root.tsx         # Root layout: HTML shell, Google Fonts links, SEO meta tags
    index.tsx          # Entire landing page (single file, multiple section components)
  styles.css           # Global CSS: variables, animations, utility classes
  data/
    products.ts        # Unused template file (safe to remove)
README.md              # Developer setup guide
AGENTS.md              # This file
netlify.toml           # Build: vite build → dist/client
```

## Architecture Decisions

### Single-Route Design
The entire website is one page (`src/routes/index.tsx`). All sections (hero, pricing, reviews, booking, etc.) are rendered as a scrollable single-page app. Navigation uses anchor links (`#book-now`, `#pricing`, etc.).

The `src/routes/products/` directory is a leftover from the original template and is unused.

### Netlify Forms Integration
Booking submissions use Netlify Forms via AJAX. Two files must stay in sync:
1. `public/booking-form.html` — static HTML skeleton Netlify detects at build time
2. `BookingForm` component in `src/routes/index.tsx` — React form that POSTs to `/booking-form.html`

The `form-name` value in the React fetch body (`'booking'`) must exactly match the `name` attribute in the static HTML file. Every field name must appear in both.

### CSS Architecture
- `styles.css` defines CSS custom properties for all brand colors (`--navy`, `--gold`, `--cream`)
- Tailwind 4 is imported for utility classes (spacing, grid, responsive)
- Component-level styling uses inline `style` props for co-location with JSX
- Google Fonts are declared via `<link>` tags in the `head()` config in `__root.tsx`

### No External Images
The before/after gallery uses CSS gradients (not photos) rendered in a React drag-slider component (`BeforeAfterCard`) that uses `clipPath` to reveal the "after" state. This avoids broken image URL dependencies.

### Inline SVG Icons
All icons are small inline SVG components at the top of `index.tsx` — no icon library dependency.

## Business Content Reference

| Item | Value |
|---|---|
| Business Name | Pristine Touch Cleaning Services |
| Phone | 405-803-1234 |
| Service Areas | Oklahoma County, Canadian County, OK |
| First-time Discount | $20 off |
| Minimum Booking | 2–3 hours |
| Payment Methods | Square, Cash App, Apple Pay, Google Pay, Zelle |
| Supplies | All included — clients provide nothing |

## Conventions

### Naming
- Components: PascalCase
- Routes: file-based, kebab-case
- CSS variables: `--kebab-case`

### TypeScript
- Strict mode enabled
- `@/` alias maps to `src/`
- Type-only imports with `type` keyword

### State Management
- React `useState` for local component state (form, slider)
- No global state library needed currently
