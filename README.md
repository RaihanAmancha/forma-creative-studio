# FORMA Studio — CPG Branding, Packaging & Digital Flagships

A tactile, editorial showcase and conversion experience for **FORMA Studio**, an independent creative studio spanning New York and Copenhagen specializing in consumer packaged goods (CPG) brand identity, structural packaging engineering, and Shopify Plus / headless digital flagships.

> **Live Demo:** Local preview ready via `npm run dev` / `npm run preview` · Ready for zero-config static deployment on Vercel.

![FORMA Studio — 10s Interactive Preview: Glass Hover, Spring Motion & Dual-Surface Palette](docs/forma-studio-demo.gif)

## Concept & Editorial Direction

FORMA bridges two physical-digital moments: holding a custom-embossed vessel in the hand and tapping through a sub-second editorial storefront at midnight. The interface pairs warm mineral bone surfaces with deep oxblood and forest studio bands, 1px architectural hairlines, bespoke vector packaging specimens, and GPU-composited spring physics.

## Tech Stack & Design Decisions

- **Stack:** React 19, Vite 8 (Rolldown vendor chunk splitting across React, Motion, and Lucide icons), Tailwind CSS v4 (`@tailwindcss/vite` with `@theme` tokens and `@layer base` / `@layer components` / `@layer utilities` cascade isolation), `motion/react`, and `lucide-react`.
- **Lightweight 60fps GPU Motion:** All `motion/react` transitions and CSS `@keyframes` marquees animate strictly GPU-composited `transform` (`translate3d`, `scale`, `scaleX`, `rotateX`, `rotateY`) and `opacity` — zero layout-thrashing animations on `width`, `height`, `top`, `left`, or `transition: all`.
- **Hybrid Spring Architecture:** Interactive gestures (3D specimen card tilt, `MagneticButton`, `layoutId` portfolio filter pills, `AnimatePresence` liquid-glass modals) use damped `motion/react` springs, while CSS micro-transitions use precomputed `linear()` spring tokens (`--ease-spring`, `--ease-spring-snappy`, `--ease-editorial`) for zero runtime JS overhead.
- **Accessibility & `prefers-reduced-motion`:** App-wide `<MotionConfig reducedMotion="user">` combined with component-level `useReducedMotion()` guards (disabling 3D pointer tilt, magnetic offset, scroll parallax, and count-up interpolation) and CSS `@media (prefers-reduced-motion: reduce)` fallbacks, alongside semantic dialogs, Escape-key/backdrop dismissal, Tab focus trapping, and focus restoration.
- **Dual-Surface 6-Color Palette & Vector Packaging Craft:** Botanical-olive and oxblood-wine system (`#340A0E`, `#570F1D`, `#6F2B34`, `#111506`, `#323522`, `#81815D` paired with `#ECECE0` / `#F3F2E8`) engineered for ≥ 4.5:1 WCAG AA contrast, paired with 36 bespoke inline SVG packaging and storefront specimens (`preserveAspectRatio="xMidYMid meet"`).

## Design Tokens

Defined in `src/index.css`:

- **Core 6-Color Palette:** Oxblood `#340A0E`, Claret `#570F1D`, Merlot `#6F2B34`, Forest `#111506`, Moss `#323522`, Lichen `#81815D`
- **Harmonized Surfaces:** Bone `#ECECE0`, Bone Soft `#E1E1D1`, Paper `#F3F2E8`, Obsidian (`--color-obsidian` → `#111506`), Obsidian Soft `#1C2010`
- **Ink:** Ink `#111506`, Ink Muted `#323522`, Paper Muted `#C5C5AC`
- **Semantic Accents:** `--color-vermilion` (`#570F1D` Claret), `--color-sage` (`#323522` Moss)
- **Typography:** `Syne` (display), `Instrument Serif` (editorial italic), `Plus Jakarta Sans` (body), `JetBrains Mono` (indices, tolerances, and tabular metrics)
- **Spring Easings:** `--ease-spring`, `--ease-spring-snappy`, and `--ease-editorial` via CSS `linear()`

## Project Architecture

```text
docs/
└── forma-studio-demo.gif                    # 10s interactive preview capture (960×540)
src/
├── App.jsx                                  # MotionConfig root, modal state & full page assembly
├── index.css                                # Tailwind v4 theme tokens, @layer cascade, glass & keyframes
├── lib/utils.js                             # cn() class-merging utility
├── data/studioData.js                       # Structured studio copy, services, cases, stats & quotes
└── components/
    ├── Navbar.jsx                           # Floating glass pill navbar & fullscreen index overlay
    ├── ContactModal.jsx                     # Accessible inquiry modal with scope chips & validation
    ├── CaseStudyModal.jsx                   # Project deep-dive modal with metrics & inquiry handoff
    ├── Footer.jsx                           # Architectural studio directory & container-aligned wordmark
    ├── ui/
    │   ├── CountUpStat.jsx                  # Scroll-triggered tabular-nums counter
    │   ├── MagneticButton.jsx               # Pointer-responsive spring button/link
    │   ├── Marquee.jsx                      # Pause-on-hover GPU-composited infinite marquee
    │   └── RevealText.jsx                   # Reduced-motion-aware editorial text reveal
    └── sections/
        ├── HeroSection.jsx                  # Kinetic headline, 3-beat positioning & tactile card collage
        ├── ManifestoSection.jsx             # Oxblood editorial transition statement & scroll rule
        ├── ServicesSection.jsx              # 4 numbered service stacks with deliverable toggles & marquees
        ├── WorkShowcaseSection.jsx          # Filterable asymmetric case-study grid
        ├── StatsMarqueeSection.jsx          # Forest studio metrics + craft drawdown marquee
        ├── TestimonialsSection.jsx          # Client quote marquee
        ├── CapabilitiesDeckSection.jsx      # Validated email capture & instant deck preview
        └── FinalCtaSection.jsx              # Oxblood closing banner with tactile SVG packaging art
```

## Available Scripts

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Run oxlint across the repository
npm run lint

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```
