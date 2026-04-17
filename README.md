# MISE — Mall Interactive Sales Experience

> A cinematic, interactive sales tool for **American Dream Mall** (East Rutherford, NJ) — replacing fragmented pitch materials with a single, self-contained web experience.

![License](https://img.shields.io/badge/license-MIT-gold)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 14 (App Router, Static Export) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS + CSS Variables |
| **State** | Zustand |
| **Animations** | CSS animations + IntersectionObserver |
| **Icons** | Lucide React |
| **Forms** | React Hook Form patterns |

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production (static export)
npm run build

# Preview production build
npx serve out
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📐 Architecture

MISE is a **static single-page application** with zero backend dependencies at runtime. All data is bundled as JSON at build time.

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonts, meta, providers)
│   ├── page.tsx            # Main page (all sections composed)
│   ├── not-found.tsx       # Custom 404
│   └── globals.css         # Design tokens & global styles
├── components/
│   ├── ui/                 # Shared primitives
│   │   ├── Navigation.tsx  # Persistent nav with scroll-spy
│   │   ├── SectionWrapper.tsx # IntersectionObserver wrapper
│   │   ├── CTAButton.tsx   # Luxury CTA with shimmer
│   │   ├── AnimatedCounter.tsx # Count-up animation
│   │   └── Footer.tsx      # Site footer
│   └── sections/           # Page sections
│       ├── HeroSection.tsx
│       ├── WhySection.tsx
│       ├── RetailSection.tsx
│       ├── LuxurySection.tsx
│       ├── DiningSection.tsx
│       ├── AttractionsSection.tsx
│       └── EventsSection.tsx
├── lib/
│   ├── data/               # JSON content (CMS-ready)
│   │   ├── property.json
│   │   ├── tenants.json
│   │   ├── attractions.json
│   │   ├── dining.json
│   │   └── events.json
│   ├── types/              # TypeScript interfaces
│   │   └── index.ts
│   └── store.ts            # Zustand state management
```

## 🎨 Design System

### Color Palette
- **Navy** `#0a0f1c` — Primary background
- **Gold** `#c9a84c` — Accent / CTA / Luxury feel
- **Pearl** `#f8f6f2` — Primary text
- **Slate** `#94a3b8` — Secondary text

### Typography
- **Display**: Playfair Display (serif) — Headlines
- **Body**: Inter (sans-serif) — Body copy

### Key Design Patterns
- Glass morphism cards with backdrop blur
- Gold gradient text accents
- Staggered reveal animations on scroll
- Shimmer effect on primary CTA buttons
- Animated SVG data visualizations

## 📱 Responsive Breakpoints

| Width | Target |
|-------|--------|
| ≥1440px | Desktop / Ultrawide |
| 1024–1439px | Laptop / Large Tablet |
| 768–1023px | Tablet |
| <768px | Mobile |

## 🧩 Sections

1. **Hero** — Full-viewport animated gradient with staggered headline reveal
2. **Why This Property** — Animated stat counters, SVG catchment map, demographics
3. **Retail** — Logo marquee, SVG donut chart, occupancy ring, tenant spotlights
4. **Luxury Wing** — Editorial carousel, brand logo grid, positioning statement
5. **Dining & Lifestyle** — Interactive category filter, restaurant cards
6. **Attractions** — Accessible tabbed interface with color-coded attraction panels
7. **Events & Platform** — Past events gallery, venue cards, booking inquiry form

## ♿ Accessibility

- Skip-to-content link
- ARIA roles on tabs
- Keyboard-navigable
- Focus-visible outlines
- `prefers-reduced-motion` support
- Semantic HTML throughout

## 🤖 AI Tools Used

- **Code**: Claude (component scaffolding, architecture)
- **Design Assets**: CSS-only visual treatments (gradient backgrounds, SVG charts)
- **Copy**: Edited for brand voice; avoids clichés

## 📄 License

MIT — Built as a screening assignment for Liat AI.

# Mall_Project
