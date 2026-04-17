*MISE — Mall Interactive Sales Experience  |  Project Planning Document*







|<p>**PROJECT PLANNING DOCUMENT**</p><p>**Mall Interactive Sales Experience Platform**</p><p>*Architecture, Modules, Roadmap, Risks, Implementation Phases*</p><p>Screening Assignment - Technical Deep Dive</p>|
| :-: |



|**Project Name**|Mall Interactive Sales Experience (MISE)|
| :- | :- |
|**Subject Property**|American Dream Mall, East Rutherford NJ  (or substitute: Mall of America)|
|**Document Version**|1\.0 — Initial Planning|
|**Date**|April 12, 2026|
|**Assignment**|Liat AI — Screening Assignment|
|**Audience**|Engineering, Design, Product|




# 1\. Executive Summary



This document provides a complete technical blueprint for the Mall Interactive Sales Experience (MISE), a browser-based interactive sales tool targeting world-class shopping malls. The assignment calls for a product that replaces fragmented pitch materials (YouTube videos, PDFs, spreadsheets) with a single, self-contained, cinematic web application.



The tool must simultaneously serve two contexts: a live sales-call screen-share and an autonomous prospect exploration link — making every design and architecture decision accountable to both modes of consumption.


## 1\.1 Chosen Property — American Dream Mall
American Dream (East Rutherford, NJ) is selected as the subject property for the following strategic reasons:



|**Factor**|**Detail**|
| :- | :- |
|**GLA**|3\.0 million sq ft — 6th largest in North America|
|**Visitor Draw**|40M+ annual visitors projected; NYC metro / tri-state area|
|**Uniqueness**|Nickelodeon Universe theme park, DreamWorks Water Park, Big SNOW indoor ski slope|
|**Venue Assets**|Performing Arts Center + 5-screen IMAX + convention-scale halls|
|**Media Assets**|Rich official press kit, aerial drone footage on YouTube, brand site with video|
|**Retail Mix**|500+ tenants: Hermès, Saks, H&M, luxury flagship row|




# 2\. Product Vision & UX Philosophy


## 2\.1 Core Experience Principles

|**Principle**|**Implementation Mandate**|
| :- | :- |
|**Cinematic First**|Full-viewport hero video autoplay on load. Video is storytelling, not decoration.|
|**Non-Linear Navigation**|Persistent side or top nav; any section reachable in one click. No forced slide order.|
|**Luxury Aesthetic**|Apple/Hermès-grade whitespace, typography (Inter + display serif), micro-transitions.|
|**Data as Visual**|All statistics rendered as animated counters or SVG infographics — never plain text tables.|
|**Action Obsession**|Every section ends with a clear, single CTA (Book a Tour, Start Leasing, Explore Venues).|
|**Dual-Mode Parity**|Works identically screen-shared at 1440p or opened solo on a 1024px tablet.|
|**Performance Promise**|Lighthouse ≥ 90 on all axes. LCP < 2.5s on fast 4G. No layout shift on load.|


## 2\.2 Creative Direction
Reference synthesis — combine, do not copy:



|**Reference**|**What to Borrow**|**What to Avoid**|
| :- | :- | :- |
|**DigiDeck (Caruso)**|Non-linear card nav, CTA density, clean grid|*Rigid platform feel, no custom branding*|
|**Apple.com**|Typography hierarchy, whitespace, scroll reveals|*Product-catalog coldness*|
|**thedubaimall.com**|Destination confidence, hero photography, scale|*Flash-era parallax heaviness*|
|**Disneyland.disney.go.com**|Energy, excitement framing, experiential language|*Cartoon aesthetic*|
|**Sphere Las Vegas**|Immersive venue prestige, FOMO copywriting|*Event-centric narrowness*|




# 3\. System Architecture


## 3\.1 Architecture Overview
MISE is a static single-page application (SPA) with zero backend dependencies during runtime. All data is bundled at build time; no database, no server-side rendering required for V1.


## 3\.2 Technology Stack

|**Layer**|**Choice**|**Rationale**|
| :- | :- | :- |
|**Framework**|Next.js 14 (App Router)|Static export (`next export`), RSC for metadata, Vercel-native deployment|
|**Styling**|Tailwind CSS + CSS Variables|Utility-first, design tokens for luxury palette, purge for performance|
|**Animation**|GSAP 3 + ScrollTrigger|Cinema-grade timeline control; scroll-snapping; counter animations|
|**Video**|Native <video> + Cloudinary CDN|Autoplay muted loop; HLS fallback; lazy-loaded poster frames|
|**State Management**|Zustand (minimal)|Section active state, modal open, contact form — no Redux overhead|
|**Forms / CTA**|React Hook Form + Resend API|Zero-CLS forms; serverless email via Resend (no backend needed)|
|**Data / Content**|JSON + TypeScript types|Bundled at build; CMS-ready interface for V2|
|**Icons**|Lucide React|SVG tree-shaken; consistent luxury weight|
|**Testing**|Vitest + Playwright|Unit on util functions; E2E on critical CTA flows|
|**Deploy**|Vercel (Static)|Edge CDN; preview URLs; instant rollback; Lighthouse CI|


## 3\.3 Repository Structure


|**Path**|**Contents**|
| :- | :- |
|/app|Next.js App Router pages — page.tsx (shell) + section route groups|
|/app/(sections)/|Each section as a route segment: hero, why, retail, luxury, dining, attractions, events|
|/components/ui/|Shared primitives: VideoHero, AnimatedCounter, CTAButton, SectionWrapper|
|/components/modules/|Section-specific components: EventsModule, SponsorshipModule, LeasingPaths|
|/lib/data/|JSON content files: property.json, stats.json, tenants.json, events.json|
|/lib/types/|TypeScript interfaces: Property, Tenant, Venue, Event, SponsorTier|
|/lib/animations/|GSAP timeline factories: heroEntrance, statCountUp, sectionReveal|
|/public/assets/|Optimised images (WebP), poster frames, SVG logos — all ≤ 200KB each|
|/public/video/|Poster-only stubs; actual video served from Cloudinary CDN|
|/styles/|globals.css (design tokens), animations.css|
|/tests/|Vitest unit tests + Playwright e2e specs|
|next.config.js|Static export, image optimisation config, security headers|
|.github/workflows/|CI: Lighthouse budget check + Playwright on every PR|




# 4\. Content Sections & Module Specifications


## 4\.1 Phase 1 — Core Sections (Minimum Deliverable)

### S1: Hero / Opening

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Immediate emotional impact within 3 seconds|
|**Components**|Full-viewport autoplay muted video loop (drone footage) | Animated headline reveal via GSAP SplitText | "Explore" CTA with scroll-triggered pulse | Progress indicator for scroll depth|
|**Technical Notes**|GSAP timeline; IntersectionObserver to pause video when off-screen; <video> preload="none" with poster; WebP poster < 80KB|
|**Primary CTA**|**Scroll to Explore**|


### S2: Why This Property

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Establish scale, location, and demographic authority|
|**Components**|Animated stat counters (sq ft, annual visitors, trade area population) | Interactive map (Mapbox GL JS) showing 50-mile catchment | Side-scrolling transport icons (car, rail, air proximity) | Key demographic rings (HHI, age index, luxury spend index)|
|**Technical Notes**|Mapbox GL JS free tier; counter animation with GSAP to target values; data from JSON; no live API calls|
|**Primary CTA**|**Download Demographic Report**|


### S3: Retail

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Showcase tenant mix and leasing momentum|
|**Components**|Scrolling logo ribbon (marquee) of anchor tenants | Category donut chart (luxury / mid-tier / F&B / entertainment) | Vacancy rate badge ("96% occupancy") | Featured tenant spotlight cards (3 rotating)|
|**Technical Notes**|CSS marquee animation; Chart.js donut; GSAP card entrance stagger|
|**Primary CTA**|**Explore Leasing Opportunities**|


### S4: Luxury Wing

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Justify premium positioning and justify luxury flagship interest|
|**Components**|Full-bleed editorial photography slider | Brand logo grid (Hermès, Saks, Louis Vuitton, etc.) | Ambient video background (slow-mo shopping footage) | "Only address in the region" positioning copy|
|**Technical Notes**|CSS scroll-snap carousel; lazy image loading; IntersectionObserver fade-in|
|**Primary CTA**|**Inquire About Flagship Spaces**|


### S5: Dining & Lifestyle

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Position F&B as destination draw, not afterthought|
|**Components**|Interactive cuisine filter (icons by category: fine dining, casual, fast-casual, bar) | Featured restaurant cards with cover photo + one-liner | Stat: "X dining concepts across Y cuisine categories" | Food court vs. elevated dining differentiation|
|**Technical Notes**|Filter state in Zustand; CSS grid masonry layout; images lazy-loaded|
|**Primary CTA**|**View F&B Leasing Packages**|


### S6: Attractions & Entertainment

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Differentiate from every competitor — this is the crown jewel|
|**Components**|Tabbed interface: Theme Park / Water Park / Ski Slope / IMAX / Mini Golf | Each tab: hero image + stats + 30-sec video clip + visitor quote | Annual attendance stat counter per attraction | "No other mall in North America has this" headline|
|**Technical Notes**|Accessible tab component (ARIA); video lazy-load on tab activate; GSAP tab transition|
|**Primary CTA**|**Partner With Our Entertainment Venues**|


### S7: Events & Platform

|**Field**|**Specification**|
| :- | :- |
|**Business Goal**|Position as a global activation platform, not just a venue|
|**Components**|Past events horizontal scroll (concert stills, product launches, red carpets) | Capacity stats per venue type | Brand-name event ticker ("Hosted: Taylor Swift album launch, Amazon Prime activation, WWE event") | Booking inquiry form (name, brand, event type, date, expected attendance)|
|**Technical Notes**|Horizontal scroll with ScrollTrigger; form with React Hook Form + Resend; optimistic UI on submit|
|**Primary CTA**|**Book an Event**|




## 4\.2 Phase 2 — Expandable Sub-Modules


|**Module**|**Priority**|**Key Features**|
| :- | :- | :- |
|**Events Module**|P1 — Build in Phase 2|Venue capacity tables; availability calendar; past event gallery with brand logos; multi-step booking wizard; confirmation email via Resend|
|**Sponsorship Module**|P1 — Build in Phase 2|Tier cards (Platinum/Gold/Silver/Brand); audience data visualisations; activation example gallery; downloadable media kit PDF; lead form|
|**Leasing Paths**|P2 — Design ready|Segmented by category: Luxury Flagship, Standard Retail, F&B, Pop-Up Kiosk, Wellness. Each path: floorplan preview, rate ranges, lease term options, "Request Floor Plan" CTA|
|**Venue-Specific Modules**|P2 — Design ready|Dedicated pages for: Performing Arts Center (seat count, stage specs, AV rider), Expo Hall (sq ft, dock access, setup modes), IMAX (screen specs, booking windows)|
|**Virtual Tour Integration**|P3 — Future|Matterport embed iframe for select venues; 360° hotspot annotations; linked to leasing data|
|**Analytics Dashboard**|P3 — Future|Prospect engagement tracking (section dwell time, CTA clicks) via Vercel Analytics + custom events|




# 5\. Technical Requirements & Implementation Details


## 5\.1 Performance Budget

|**Metric**|**Target**|**Strategy**|
| :- | :- | :- |
|**Lighthouse Performance Score**|**≥ 90**|Code splitting, tree shaking, critical CSS inline|
|**Largest Contentful Paint (LCP)**|**< 2.5s on fast 4G**|Hero poster preloaded via <link rel=preload>; WebP ≤ 80KB|
|**Total Blocking Time (TBT)**|**< 200ms**|Defer non-critical JS; GSAP loaded after LCP|
|**Cumulative Layout Shift (CLS)**|**< 0.05**|Explicit img dimensions; font-display: swap; skeleton loaders|
|**Time to Interactive (TTI)**|**< 3.5s**|Route-based code splitting; Suspense boundaries|
|**Hero Video Initial Load**|**< 500KB poster + buffered**|Cloudinary adaptive streaming; poster replaces video until viewport|
|**Total JS Bundle (gzipped)**|**< 250KB first paint**|Analyze with next-bundle-analyzer; lazy-import GSAP ScrollTrigger|
|**Image per Card**|**< 80KB WebP**|Automated via Cloudinary transformation URLs|


## 5\.2 Responsive Breakpoints

|**Breakpoint**|**Target Device**|**Adaptation**|
| :- | :- | :- |
|**≥ 1440px**|Desktop / Ultrawide|Full horizontal layouts; side-by-side content + video; max-width: 1440px container|
|**1024–1439px**|Laptop / Large Tablet|Same grid, tighter spacing; nav collapses to icon-only|
|**768–1023px**|Tablet (landscape)|Single-column where content-heavy; video 100vw; stat cards 2-col grid|
|**< 768px**|Mobile (bonus)|Stack-only; hamburger nav; video swapped to portrait crop; CTA buttons full-width|


## 5\.3 Animation Architecture (GSAP)
All animations are controlled via GSAP timelines registered in /lib/animations/. Key patterns:



- heroEntrance.ts — Master timeline: video fade-in (0.8s) → headline split reveal (1.2s stagger) → CTA pulse entrance (0.4s)
- statCountUp.ts — IntersectionObserver triggers count-up from 0 to target; easing: power2.out; 1.5s duration
- sectionReveal.ts — ScrollTrigger-driven: opacity 0→1 + translateY 40px→0; staggered for child elements
- tabTransition.ts — Cross-fade between tab content panels; outgoing: scale(0.97) + opacity 0; incoming: scale(1.0) + opacity 1
- marquee.ts — CSS animation via @keyframes translateX; JS only used to pause on hover


## 5\.4 Video Strategy

|**Concern**|**Solution**|
| :- | :- |
|**Autoplay restrictions**|Muted loop only; <video autoplay muted loop playsinline>; no sound unless user gesture|
|**Bandwidth on slow connections**|Cloudinary CDN with auto-quality (q\_auto) and format (f\_auto); poster image fallback|
|**Layout shift on load**|Explicit aspect-ratio: 16/9 on wrapper; poster rendered immediately; video swap transparent|
|**Accessibility**|aria-hidden="true" on decorative video; prefers-reduced-motion media query stops autoplay|
|**SEO / LCP**|poster attribute as WebP ≤ 80KB; <link rel="preload"> in <head> for hero poster only|
|**Multiple sections**|Each section video lazy-loads (IntersectionObserver); off-screen video paused to free decode bandwidth|




# 6\. AI Integration Strategy



AI tools are used in two categories: (1) asset generation to fill gaps in public media availability, and (2) development acceleration to hit a high quality bar faster.


## 6\.1 Asset Generation (Visual AI)

|**Asset Type**|**Tool**|**Use Case**|
| :- | :- | :- |
|**Hero background renders**|Midjourney v6 / DALL·E 3|Supplemental establishing shots when drone footage unavailable|
|**Architectural renderings**|Midjourney v6|Hypothetical "future expansion" assets for events / venue modules|
|**Tenant brand mockups**|DALL·E 3|Lifestyle retail photography where brand photography unattainable|
|**Data visualization icons**|DALL·E 3 + Adobe Firefly|Custom SVG-like icon set for attraction categories|
|**Section poster frames**|Stable Diffusion (img2img)|Enhance/upscale low-res source images to editorial quality|
|**Copywriting assistance**|Claude 3.5 Sonnet|Luxury brand voice for all section headlines and sub-copy|
|**Component scaffolding**|Claude / GitHub Copilot|Boilerplate React components, GSAP animation hooks, TypeScript types|


## 6\.2 AI Quality Control Checklist
- All AI images pass a "premium / editorial" visual quality gate before use
- No AI-generated images contain text (notoriously unreliable; all text is overlaid via CSS)
- AI copy is edited for brand voice: avoid clichés ("world-class", "cutting-edge") in favour of specificity
- DALL·E 3 / Midjourney prompts documented in /docs/ai-prompts.md for reproducibility
- Image filenames prefixed ai\_ to distinguish from real photography in the repo




# 7\. Project Roadmap & Milestones


## 7\.1 Development Phases


|**Phase 0 — Foundation**   *Days 1–2*|
| :- |
|**0.1**|Project scaffold: Next.js 14, Tailwind, TypeScript, ESLint, Prettier, Husky|
|**0.2**|Design tokens: CSS variables for palette, typography scale, spacing scale|
|**0.3**|Vercel project created; preview deploy confirmed; GitHub Actions CI scaffold|
|**0.4**|Asset research: download / catalogue all public media assets from American Dream official channels|
|**0.5**|Content JSON stubs: property.json, stats.json, tenants.json, events.json|
|**0.6**|Cloudinary account setup; upload hero video; confirm adaptive streaming URL works|



|**Phase 1A — Shell & Hero**   *Days 3–4*|
| :- |
|**1.1**|Navigation component: logo, section links, CTA button, scroll-spy active state|
|**1.2**|Hero section: full-viewport video, poster fallback, GSAP entrance timeline|
|**1.3**|SectionWrapper reusable component: intersection observer, reveal animation, standardised padding|
|**1.4**|Typography system implementation: Inter for body, display serif for hero headlines|
|**1.5**|Lighthouse CI baseline — establish before animations added|



|**Phase 1B — Core Sections**   *Days 5–8*|
| :- |
|**2.1**|"Why This Property" section: animated counters, Mapbox catchment map, demographics|
|**2.2**|Retail section: marquee, category chart, tenant spotlights|
|**2.3**|Luxury wing section: photo slider, brand logos, ambient video|
|**2.4**|Dining & Lifestyle section: filter, restaurant cards, stats|
|**2.5**|Attractions section: tabbed interface with video per tab|
|**2.6**|Events & Platform section: horizontal scroll gallery, booking form|



|**Phase 1C — Polish & Performance**   *Days 9–10*|
| :- |
|**3.1**|Lighthouse audit: hit ≥ 90 on all axes; fix any regressions|
|**3.2**|Responsive QA: test all breakpoints; fix tablet layout issues|
|**3.3**|Accessibility pass: keyboard navigation, ARIA labels, focus rings, skip-to-content|
|**3.4**|Cross-browser test: Chrome, Firefox, Safari, Edge|
|**3.5**|README: setup instructions, design decisions, AI tools used, deploy guide|
|**3.6**|Production Vercel deploy; custom domain optional; final live URL confirmed|



|**Phase 2 — Sub-Modules (Bonus)**   *Days 11–14 (if time permits)*|
| :- |
|**4.1**|Events Module: venue specs, availability concept, booking multi-step form|
|**4.2**|Sponsorship Module: tier cards, audience data viz, downloadable media kit|
|**4.3**|Leasing Paths: segmented landing sections with floor plan preview modals|
|**4.4**|Optional write-up: 1–2 page PDF rationale document|




# 8\. Risk Register



|**Risk**|**Likelihood**|**Impact**|**Mitigation**|
| :- | :- | :- | :- |
|Video assets unavailable or low-res from public sources|**High**|**High**|Use Cloudinary to upscale + reformat; supplement with AI-generated renders; use CSS-only hero as absolute fallback|
|GSAP animation causes LCP/CLS regression|**Medium**|**High**|Lighthouse CI gate on every PR; defer GSAP after LCP event; keep hero entrance decoupled from layout|
|Mapbox GL JS adds excessive bundle weight|**Medium**|**Medium**|Lazy-import Mapbox only when "Why This Property" section scrolls into view; static SVG map as fallback|
|Autoplay video blocked by browser policy on some devices|**Low**|**Medium**|Poster image always renders first; video enhances but is never required for comprehension|
|Resend API rate limits / email delivery for form submissions|**Low**|**Low**|Form shows optimistic "submitted" state; backend logs to console in dev; Resend free tier is 3000/mo|
|Scope creep into Phase 2 cannibalises Phase 1 polish|**High**|**High**|Hard gate: Phase 1 Lighthouse ≥ 90 and responsive QA MUST pass before any Phase 2 work begins|
|American Dream specific assets restricted / IP claim|**Low**|**Medium**|All images sourced from official press kit or Creative Commons; AI assets labelled and distinct from photography|
|GSAP ScrollTrigger conflicts with Next.js SSR hydration|**Medium**|**Medium**|All GSAP code in "use client" components; trigger registration inside useLayoutEffect or useEffect|
|Time underestimation for animation polish|**Medium**|**High**|Time-box: each section gets max 3h animation polish; ship functional, enhance iteratively|




# 9\. Evaluation Criteria Alignment



The following table maps each evaluation criterion from the assignment brief to specific production decisions:



|**Criterion**|**Weight**|**How This Plan Addresses It**|
| :- | :- | :- |
|**Visual & UX Design**|**30%**|GSAP cinematic animations; Apple/Hermès-inspired typography system; luxury colour palette; non-linear navigation; every interaction designed for delight|
|**Technical Execution**|**25%**|Next.js 14 with static export; Lighthouse ≥ 90 CI gate; TypeScript end-to-end; clean repo structure; Playwright E2E tests; Vercel deploy|
|**AI Integration**|**15%**|Midjourney/DALL·E 3 for supplemental imagery; Claude for copywriting; GitHub Copilot for scaffolding; all AI asset provenance documented in repo|
|**Storytelling & Strategy**|**15%**|Each section ends with a single business CTA; narrative arc follows commercial journey (Why → Retail → Luxury → F&B → Entertainment → Events); copy targets decision-maker psychology|
|**Expandability**|**10%**|Section-based routing; JSON-driven content layer swappable with a CMS; sub-modules live at /modules/\* as independent route segments; TypeScript interfaces enforce data contract|
|**Attention to Detail**|**5%**|Loading states on all async operations; skeleton screens; error boundaries; consistent spacing via 4px grid; README with diagrams; meaningful commit messages|




# 10\. Deployment & Submission Checklist


## 10\.1 Deployment

|[ ] Vercel project linked to GitHub repo|
| :- |
|[ ] next.config.js output: "export" configured|
|[ ] Environment variables set: NEXT\_PUBLIC\_MAPBOX\_TOKEN, RESEND\_API\_KEY|
|[ ] Custom domain (optional): mise.vercel.app or similar|
|[ ] Lighthouse CI ≥ 90 on production URL|
|[ ] robots.txt: allow all (for evaluation bot crawls)|
|[ ] og:image meta tag set (for link previews in email)|
|[ ] 404 page handles unknown routes gracefully|


## 10\.2 Submission Package

|**Deliverable**|**Contents**|
| :- | :- |
|**Live URL**|Vercel / Netlify / GitHub Pages public URL; tested in Chrome, Safari, Firefox|
|**GitHub Repo**|Public repo; clean commit history; meaningful messages; no API keys committed|
|**README.md**|Tech stack; setup instructions (npm install && npm run dev); design decisions; AI tools used; known limitations|
|**Optional Write-Up**|1–2 pages: design rationale; AI usage methodology; what would improve with more time|
|**Email To**|medi@liat.ai — include all three above|





*End of Planning Document — MISE v1.0*
Confidential — Liat AI Screening Assignment  |  Page 
