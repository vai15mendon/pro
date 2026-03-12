# Maison Atelier — Luxury E-Commerce Storefront

> React 19 · TypeScript · Vite 6 · Zero external UI libraries

---

## Quick Start (copy into existing Vite project)

```bash
# 1. Create a fresh Vite + React + TS project
npm create vite@latest maison-atelier -- --template react-ts
cd maison-atelier

# 2. Install dependencies
npm install

# 3. Replace the src/ folder with the files provided
#    Also replace index.html and add vite.config.ts as provided

# 4. Run dev server
npm run dev

# 5. Build for production
npm run build
```

---

## File Structure & Commit Order

Each file = one commit. Commit in this order (foundation first):

```
Commit 1  →  index.html                        feat: add HTML entry with Google Fonts
Commit 2  →  src/styles/globals.css            feat: add CSS design tokens and keyframes
Commit 3  →  src/types/product.ts              feat: add Product TypeScript types
Commit 4  →  src/hooks/useProducts.ts          feat: add useProducts data-fetching hook
Commit 5  →  src/components/Navbar.tsx         feat: add Navbar component
Commit 6  →  src/components/MarqueeBanner.tsx  feat: add MarqueeBanner ticker
Commit 7  →  src/components/HeroSection.tsx    feat: add HeroSection headline
Commit 8  →  src/components/CategoryFilter.tsx feat: add CategoryFilter tab strip
Commit 9  →  src/components/SortSelect.tsx     feat: add SortSelect dropdown
Commit 10 →  src/components/StarRating.tsx     feat: add StarRating SVG component
Commit 11 →  src/components/SkeletonCard.tsx   feat: add SkeletonCard shimmer loader
Commit 12 →  src/components/ProductCard.tsx    feat: add ProductCard with hover effects
Commit 13 →  src/components/ProductGrid.tsx    feat: add ProductGrid layout component
Commit 14 →  src/components/Footer.tsx         feat: add Footer component
Commit 15 →  src/pages/StorePage.tsx           feat: add StorePage composing all components
Commit 16 →  src/App.tsx                       feat: add App root
Commit 17 →  src/main.tsx                      feat: add main entry point
```

---

## Why No CSS @import in globals.css?

Vite warns when you use `@import url(...)` for Google Fonts inside CSS files 
because it cannot process external URLs during build. Instead, the fonts are 
loaded via `<link>` tags directly in `index.html` — the correct Vite pattern.

---

## Design Tokens

| Token          | Value     | Used for                   |
|----------------|-----------|----------------------------|
| `--cream`      | #f9f6f1   | Page background             |
| `--parchment`  | #f0ebe2   | Card image backgrounds      |
| `--linen`      | #e8e0d3   | Borders, dividers           |
| `--obsidian`   | #0e0e0e   | Primary text, nav, footer   |
| `--charcoal`   | #2a2a2a   | Card title text             |
| `--slate`      | #6b6560   | Secondary / muted text      |
| `--gold`       | #b8965a   | Accent — stars, logo, badge |
| `--gold-light` | #d4b07a   | Marquee announcement text   |
