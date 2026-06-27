# FitForce Store ⚡ Vite

Premium fitness ecommerce — built with **Vite** (vanilla JS + ES modules).

## 🚀 Quick Start

```bash
npm install
npm run dev        # localhost:3000
npm run build      # production build → dist/
npm run preview    # preview dist/ locally
```

## ☁️ Deploy to Vercel (3 steps)

### Option A — GitHub (recommended)
1. Push this folder to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new) → Import repo
3. Vercel auto-detects Vite → click **Deploy** ✅

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option C — Drag & Drop
1. Run `npm run build` locally
2. Drag the `dist/` folder to [vercel.com/new](https://vercel.com/new)

> The `vercel.json` is pre-configured with `buildCommand`, `outputDirectory`, and `installCommand`.

## 📁 Structure

```
fitforce/
├── index.html              # Entry point (Vite reads this)
├── vite.config.js          # Vite config
├── vercel.json             # Vercel deploy config
├── package.json
├── public/                 # Static assets (copied as-is to dist/)
│   ├── favicon.svg         # SVG favicon (modern browsers)
│   ├── favicon.ico         # ICO fallback
│   ├── favicon-32.png
│   ├── apple-touch-icon.png
│   ├── favicon-512.png
│   ├── og-image.jpg        # 1200×630 OG image for social sharing
│   └── site.webmanifest    # PWA manifest
└── src/
    ├── css/
    │   └── main.css
    ├── data/
    │   └── products.js     # Products, categories, testimonials
    └── js/
        ├── main.js         # Entry — wires everything together
        ├── render.js       # Products, categories, testimonials rendering
        ├── cart.js         # Shopping cart (localStorage)
        ├── leads.js        # Lead tracker (localStorage + CSV export)
        ├── chat.js         # FitCoach AI chatbot
        ├── admin.js        # Floating admin panel
        └── utils.js        # Toast, stars, helpers
```

## ✨ Features

- **Vite** — lightning-fast dev server & optimized production build
- **ES Modules** — clean import/export, tree-shaking
- **Shopping Cart** — add/remove/quantity, localStorage persistence
- **FitCoach AI Chat** — contextual fitness recommendations
- **Floating Admin Panel** — live content editing, SEO manager, leads tracker, product manager
- **Lead Tracker** — captures newsletter, cart, chat, wishlist; CSV export
- **SEO** — OG tags, Twitter Card, Schema.org JSON-LD, favicon suite
- **Multi-language** — EN, ES, FR, DE, PT
- **Responsive** — mobile-first, works on all screens
- **Scroll animations** — IntersectionObserver fade-in

## 🎨 Customization

- **Products** → `src/data/products.js`
- **Colors** → `src/css/main.css` (`:root` variables)
- **AI replies** → `src/js/chat.js` (`REPLIES` object)
- **OG image** → replace `public/og-image.jpg` (keep 1200×630)
