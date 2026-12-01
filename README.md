<div align="center">

<img src="public/brand-logo.png" alt="SarvaDhenu logo" width="110" />

# SarvaDhenu

**A premium marketplace for cow-based dairy, farm-care and traditional living products.**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4.21-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.18.2-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![React Router](https://img.shields.io/badge/React_Router-6.30.6-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?logo=javascript&logoColor=black)](#tech-stack)
[![GitHub](https://img.shields.io/badge/GitHub-SarvaDhenu-181717?logo=github&logoColor=white)](https://github.com/tadiboinaganeshkumar/SarvaDhenu)

[Overview](#overview) · [Features](#features) · [Pages](#pages-and-routes) · [Tech Stack](#tech-stack) · [Getting Started](#getting-started) · [Screenshots](#screenshots) · [Deployment](#deployment)

</div>

---

## Overview

SarvaDhenu is a responsive React single-page application that brings the **whole-cow philosophy** into a modern shopping experience. Instead of treating dairy as an isolated product line, the marketplace groups everything the cow contributes into one shelf: milk, ghee, paneer, curd, butter, milkshakes, cow-dung compost, dhoop sticks, plant tonic, cattle feed and herbal oil.

The project combines:

- An editorial brand story centred on dairy, farm and soil care, traditional living, and cattle care.
- A working marketplace prototype with **100 products**, **11 categories**, **12 brands**, filtering, sorting, search, product details, a persistent cart and a wishlist.
- A calm visual identity built on forest green, cream and sage, with Playfair Display headings, rounded cards, local photography and Framer Motion transitions.

> **Demo notice:** This is a storefront prototype. Product names, brands, prices, ratings, review counts and availability are demonstration data. Checkout, payments, user accounts and order fulfilment are not implemented.

## Objectives

The application is designed to:

1. Present cow-based products as one connected, premium range rather than unrelated commodities.
2. Make a large catalogue easy to explore through search, category navigation, filters and sorting.
3. Explain the brand's whole-cow philosophy without inventing certifications, awards or operational claims.
4. Provide a polished, responsive experience across desktop, tablet and mobile.
5. Keep the codebase approachable: React, Vite, plain CSS, React Router and Framer Motion, with no backend or database requirement.

---

## Features

### Storefront and navigation

- Fixed navbar that changes appearance on scroll.
- Responsive mobile navigation menu.
- Live cart-count badge in the navbar.
- Shared footer and toast notification system.
- Client-side routing with deep-linkable category filters.

### Home page

- Animated hero with a layered cow stage and floating product cards.
- Featured collection of product cards.
- Two-row partner-brand marquee with 12 CSS-recreated brand wordmarks.
- "Become a Partner" modal with a client-side form and confirmation alert.
- Framer Motion entrance and scroll-triggered animations.

### Products page

- Auto-advancing featured carousel with eight slides.
- Manual previous/next controls, pause/play control, keyboard-friendly buttons and slide indicators.
- Parallax image movement and animated copy transitions.
- Ten editorial product showcases covering dairy, compost, dhoop, plant tonic, cattle feed and herbal oil.
- Category-specific calls to action that link into the Order Now marketplace.

### About page

- Editorial hero using a local cow-pasture photograph.
- Brand statement band and four philosophy pillars: Dairy & Nutrition, Farm & Soil Care, Traditional Living, and Cattle Care.
- Three-step marketplace journey.
- All 11 category cards, each linked to its marketplace category.
- Brand wall of 12 fictional labels, explicitly labelled as fictional.
- Accessible FAQ accordion.
- Closing call to action.
- Scroll reveals and reduced-motion support via Framer Motion.

### Order Now marketplace

- 100 products across 11 categories and 12 brands.
- Category navigation with live product counts.
- Search across product name, brand, category, type and description.
- Filters for category, multiple brands, price range, minimum rating, size and in-stock status.
- Five sort modes: Recommended, Price low-to-high, Price high-to-low, Customer Rating and Newest First.
- Removable active-filter chips and a one-click "clear all" action.
- Responsive filter sidebar that becomes a mobile drawer.
- Product detail modal with rating, size, stock state, description, quantity control and add-to-cart.
- Cart drawer with quantity controls, item removal, subtotal, discount savings and empty state.
- Wishlist toggles on product cards and in the detail modal.
- Cart and wishlist persisted in `localStorage`.
- Maximum quantity of 20 per product line.
- Category deep links through `/order?category=<slug>`.
- Demo checkout button that clearly reports that payments are disabled.

### Quality and accessibility details

- Semantic landmarks, labelled navigation and breadcrumb navigation.
- Keyboard support for modals and drawers, including `Escape` to close the cart.
- `aria-pressed`, `aria-expanded`, `aria-live` and `aria-current` used in interactive controls.
- `prefers-reduced-motion` respected on the About page.
- Lazy-loaded images on the marketplace grid.
- Image fallback handling for product cards.
- Responsive layouts from small phones through wide desktops.

---

## Pages and Routes

| Route | Page | Status | What it contains |
| --- | --- | --- | --- |
| `/` | Home | Implemented | Hero, featured products, partner marquee, partner modal |
| `/products` | Products | Implemented | Featured carousel and ten editorial product showcases |
| `/about` | About Us | Implemented | Brand story, philosophy pillars, categories, brands, FAQ |
| `/order` | Order Now | Implemented | Full marketplace with filters, search, sorting, cart and wishlist |
| `/order?category=<slug>` | Category view | Implemented | Pre-filtered marketplace view |
| `/cart` | Cart | Placeholder | Static placeholder page; the real cart is the global drawer |
| `/profile` | Profile | Placeholder | Static placeholder page; accounts are not implemented |

---

## Marketplace Functionality

The marketplace is driven entirely by `src/data/products.js`. Filtering and sorting happen client-side.

### Available filters

| Filter | Behaviour |
| --- | --- |
| Search | Matches product name, brand, category label, product type and description |
| Category | Single active category; also reflected in the URL query string |
| Brand | Multi-select checkboxes with per-brand counts |
| Price | Range slider from ₹20 to ₹1,700 |
| Rating | Minimum rating selection |
| Size | Single pack-size selection |
| Availability | In-stock-only toggle |

### Sorting options

- Recommended
- Price: Low to High
- Price: High to Low
- Customer Rating
- Newest First

### Cart and wishlist

- Cart and wishlist state live in `CartContext`.
- Both are stored under versioned `localStorage` keys (`sarvadhenu:cart:v1` and `sarvadhenu:wishlist:v1`).
- Stored entries are validated against the current product catalogue on load.
- Cart quantities are capped at 20 per product.
- The cart drawer shows the item count, subtotal and total savings against original prices.
- Checkout is intentionally a demo action and does not collect payment details.

---

## Product Categories

The catalogue currently contains **100 products** across **11 categories**.

| Category | Slug | Products |
| --- | --- | ---: |
| Milk | `milk` | 12 |
| Ghee | `ghee` | 10 |
| Paneer | `paneer` | 9 |
| Milkshake | `milkshake` | 11 |
| Curd | `curd` | 11 |
| Butter | `butter` | 8 |
| Cow Dung Compost | `compost` | 10 |
| Dhoop Sticks | `dhoop` | 9 |
| Plant Tonic | `plant-tonic` | 1 |
| Cattle Feed | `cattle-feed` | 7 |
| Herbal Oil | `oil` | 12 |
| **Total** | | **100** |

The 12 demonstration brands are: `DairyDew`, `DesiRoots`, `EarthBloom`, `FarmCare`, `FreshFields`, `GoldenGraze`, `GreenPastures`, `MooHarvest`, `MooVeda`, `NatureCow`, `OrganicRoots` and `PureMoo`.

Each product record includes an ID, name, brand, category, product type, price, original price, discount, size, source image, thumbnail, rating, review count, description, stock status, added date and featured rank.

---

## Tech Stack

Versions below are the installed versions resolved by the current `package-lock.json`; `package.json` declares compatible semver ranges.

| Technology | Version | Used for |
| --- | --- | --- |
| [React](https://react.dev/) | 18.3.1 | Component-based UI |
| [React DOM](https://react.dev/) | 18.3.1 | Browser rendering |
| [Vite](https://vitejs.dev/) | 5.4.21 | Development server and production build |
| [React Router](https://reactrouter.com/) | 6.30.6 | Client-side routing and URL query state |
| [Framer Motion](https://www.framer.com/motion/) | 11.18.2 | Page, scroll and carousel animations |
| [Lucide React](https://lucide.dev/) | 0.468.0 | Icon set |
| [@vitejs/plugin-react](https://www.npmjs.com/package/@vitejs/plugin-react) | 4.7.0 | React support for Vite |
| CSS | Native | Styling, design tokens, responsive layouts |
| Web APIs | Native | `localStorage`, `matchMedia`, `IntersectionObserver`-driven Framer Motion viewports |

Fonts are loaded from Google Fonts in `index.html`: **Playfair Display** for headings and **Inter** for body text.

No Three.js, WebGL, state-management library, CSS framework, test runner, linter or backend is included in the project.

---

## Project Structure

```text
CowProducts/
├── public/
│   ├── about/
│   │   └── cow-pasture.jpg          # About-page hero photograph
│   ├── products/
│   │   ├── Butter/                  # Original category imagery
│   │   ├── CowDung/
│   │   ├── Curd/
│   │   ├── DhoopSticks/
│   │   ├── Feed/
│   │   ├── Ghee/
│   │   ├── Milk/
│   │   ├── MilkShake/
│   │   ├── Oil/
│   │   ├── Paneer/
│   │   ├── thumbs/                  # 100 optimized 900 × 900 JPG thumbnails
│   │   └── *.png, *.jpg             # Category and showcase artwork
│   ├── brand-logo.png
│   ├── brand-logo-circle.png
│   ├── favicon.svg
│   └── icons.svg
├── scripts/
│   ├── generate-products.mjs        # Rebuilds product data from image folders
│   ├── image-manifest.json          # Generated source-to-thumbnail manifest
│   └── optimize-product-images.ps1  # Generates cream-backed JPG thumbnails
├── src/
│   ├── assets/                      # Local design assets
│   ├── components/
│   │   ├── order/
│   │   │   ├── CartDrawer.jsx
│   │   │   ├── CategoryNavigation.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── FilterSidebar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductDetails.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── SortDropdown.jsx
│   │   │   └── *.css
│   │   ├── Footer.jsx / Footer.css
│   │   ├── Navbar.jsx / Navbar.css
│   │   └── ProductShowcase.jsx / ProductShowcase.css
│   ├── context/
│   │   ├── CartContext.jsx          # Cart, wishlist and persistence
│   │   ├── ToastContext.jsx         # Global toast notifications
│   │   └── Toast.css
│   ├── data/
│   │   └── products.js              # Products, categories, brands, sizes, price bounds
│   ├── pages/
│   │   ├── AboutUs.jsx / AboutUs.css
│   │   ├── Home.jsx / Home.css
│   │   ├── OrderNow.jsx / OrderNow.css
│   │   └── Products.jsx / Products.css
│   ├── App.jsx                      # Route composition
│   ├── index.css                    # Design tokens and global styles
│   └── main.jsx                     # App entry point and providers
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js 18 or newer** (required by Vite 5)
- **npm** (included with Node.js)
- A modern browser
- PowerShell is only needed if you want to regenerate product thumbnails on Windows

### Installation

```bash
git clone https://github.com/tadiboinaganeshkumar/SarvaDhenu.git
cd SarvaDhenu
npm install
```

### Run locally

```bash
npm run dev
```

Vite starts on the URL printed in the terminal, normally:

```text
http://localhost:5173/
```

Open `/about`, `/products` or `/order` from the navigation, or visit them directly.

### Production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/` and can be previewed locally with `vite preview`.

### Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Serve the production build locally |

### Data and image maintenance

`src/data/products.js` is auto-generated from the image folders. The committed file is the source of truth at runtime, but regenerating it will overwrite manual edits.

```bash
# 1. Rebuild products.js and image-manifest.json from public/products/<Category>/
node scripts/generate-products.mjs

# 2. Rebuild the square, cream-backed thumbnails (Windows PowerShell)
powershell -ExecutionPolicy Bypass -File scripts/optimize-product-images.ps1

# Force regeneration of existing thumbnails
powershell -ExecutionPolicy Bypass -File scripts/optimize-product-images.ps1 -Force
```

The image manifest stores local source paths, so regenerate it on your own machine before running the thumbnail script.

---

## Screenshots

The captures below are placeholders. Add real screenshots to a `docs/screenshots/` folder and replace each placeholder with the matching Markdown image.

| Preview | Page | Suggested file |
| --- | --- | --- |
| _Screenshot placeholder_ | Home — hero and featured collection | `docs/screenshots/01-home.png` |
| _Screenshot placeholder_ | Products — featured carousel | `docs/screenshots/02-products.png` |
| _Screenshot placeholder_ | About Us — editorial hero | `docs/screenshots/03-about.png` |
| _Screenshot placeholder_ | Order Now — marketplace grid and filters | `docs/screenshots/04-order.png` |
| _Screenshot placeholder_ | Product details modal | `docs/screenshots/05-product-details.png` |
| _Screenshot placeholder_ | Cart drawer | `docs/screenshots/06-cart.png` |
| _Screenshot placeholder_ | Mobile navigation and layout | `docs/screenshots/07-mobile.png` |

Recommended viewport: **1440 × 900** for desktop and **390 × 844** for mobile.

Once the files exist, use this pattern:

```markdown
![SarvaDhenu home page](docs/screenshots/01-home.png)
```

---

## Deployment

The project is a static Vite SPA and can be deployed to any static host.

### Vercel

1. Import the GitHub repository into Vercel.
2. Use the **Vite** framework preset.
3. Build command: `npm run build`
4. Output directory: `dist`
5. Add an SPA rewrite so every route resolves to `index.html`:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Netlify

1. Connect the repository.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add a `public/_redirects` file containing:

```text
/* /index.html 200
```

### GitHub Pages

GitHub Pages requires additional configuration:

- Set Vite's `base` option to the repository path.
- Provide a `404.html` fallback or use hash routing.
- The repository does not currently include a Vite config or GitHub Pages workflow, so this setup is not preconfigured.

### Static hosts

Upload the contents of `dist/` to any static host that supports SPA fallback routing. Without a fallback rewrite, direct visits to `/about`, `/products` or `/order` will return a 404.

---

## Accessibility and Performance Notes

- Interactive controls include visible labels or accessible names.
- Modals and the cart drawer lock background scrolling while open.
- The cart drawer closes with `Escape`.
- About-page animations respect `prefers-reduced-motion`.
- Marketplace images use `loading="lazy"`; thumbnails are pre-sized at 900 × 900 to limit layout shift.
- Product filtering and sorting are memoized with `useMemo`.
- The product grid uses memoized cards to reduce unnecessary re-renders.
- Animations favour `opacity`, `x`, `y` and `scale` transforms.
- There is no automated accessibility audit or test suite in the repository.

---

## Known Limitations

- Checkout and payment are not implemented; the checkout button displays a demo notice.
- `/cart` and `/profile` are placeholder routes. The functioning cart is the global drawer.
- There are no user accounts, authentication or server-side persistence.
- Cart and wishlist data are stored only in the browser and do not sync across devices.
- The partner form is client-side only and shows a browser alert on submit.
- Product brands, names, prices, ratings and availability are demonstration data.
- Home and Products pages load some imagery from Unsplash, so those sections need network access.
- No license file is included in the repository. Reuse terms have not been specified.
- No ESLint, Prettier, Vitest, Playwright or CI workflow is configured.

---

## Acknowledgements

- Product and brand data are generated and presented for demonstration purposes.
- Icons are provided by [Lucide](https://lucide.dev/).
- Some lifestyle and product photography is served from [Unsplash](https://unsplash.com/).
- Typography is provided by [Google Fonts](https://fonts.google.com/).

---

<div align="center">

**SarvaDhenu** — everything from the cow, all in one place.

</div>
