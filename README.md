# YUMIÉ — Frozen Treats & Desserts

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Lucide React. Frontend only, all data is static.

## Install & run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Deploy to Vercel: push to GitHub → Import project in Vercel → Deploy (no config needed).

## Customize
| What | Where |
|---|---|
| Products, prices, badges | `data/products.ts` |
| Bowl bases & sauces (prices) | `data/flavors.ts` |
| Toppings & prices | `data/toppings.ts` |
| Gallery photos | `data/gallery.ts` |
| Reviews | `data/reviews.ts` |
| Address, hours, WhatsApp number, Instagram, Maps link | `data/business.ts` |
| Colors | `tailwind.config.ts` |
| Logo | Text logo in `components/Navbar.tsx` and `Footer.tsx`; swap for an `<img src="/logo.svg">` if you have one |

**WhatsApp number**: use international format without `+` (e.g. `6281234567890`).

## Photos
Put your photos in `public/images/` using the filenames referenced in `data/*.ts` (e.g. `strawberry-bliss.jpg`) or change the `image` path. Until a photo exists, a colored placeholder with an emoji is shown automatically. Hero/story images: `hero-main.jpg`, `hero-blueberry.jpg`, `hero-granola.jpg`, `story-1.jpg`, `story-2.jpg`. Recommended: 4:5 portrait for products, square for toppings.
