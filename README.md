# FORMA Studio — CPG Branding, Packaging & Digital Flagships

A tactile, editorial showcase and conversion experience for **FORMA Studio**, an independent creative studio spanning New York and Copenhagen specializing in consumer packaged goods (CPG) brand identity, structural packaging engineering, and Shopify Plus / headless digital flagships.

## Concept & Editorial Direction

FORMA bridges two physical-digital moments: holding a custom-embossed vessel in the hand and tapping through a sub-second editorial storefront at midnight. The interface pairs warm uncoated paper tones with deep obsidian studio sections, 1px architectural hairlines, bespoke vector packaging art, and GPU-composited spring physics.

## Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with `@theme` and CSS custom property tokens
- **Motion:** `motion/react` wrapped in `<MotionConfig reducedMotion="user">` paired with CSS `linear()` spring curves
- **Icons:** `lucide-react`
- **Utilities:** `clsx` + `tailwind-merge` (`src/lib/utils.js`)
- **Linting:** `oxlint`

## Design Tokens

Defined in `src/index.css`:

- **Core 6-Color Palette:** Oxblood `#340A0E`, Claret `#570F1D`, Merlot `#6F2B34`, Forest `#111506`, Moss `#323522`, Lichen `#81815D`
- **Harmonized Surfaces:** Bone `#ECECE0`, Bone Soft `#E1E1D1`, Paper `#F3F2E8`, Obsidian (`--color-obsidian` -> `#111506`), Obsidian Soft `#1C2010`
- **Ink:** Ink `#111506`, Ink Muted `#323522`, Paper Muted `#C5C5AC`
- **Semantic Accents:** `--color-vermilion` (`#570F1D` Claret), `--color-sage` (`#323522` Moss)
- **Typography:** `Syne` (display), `Instrument Serif` (editorial italic), `Plus Jakarta Sans` (body), `JetBrains Mono` (indices, tolerances, and tabular metrics)
- **Spring Easings:** `--ease-spring`, `--ease-spring-snappy`, and `--ease-editorial` via CSS `linear()`

## Project Architecture

```text
src/
├── App.jsx                                  # MotionConfig root, modal state & full page assembly
├── index.css                                # Tailwind v4 theme tokens, glass surfaces & keyframes
├── lib/utils.js                             # cn() class-merging utility
├── data/studioData.js                       # Structured studio copy, services, cases, stats & quotes
└── components/
    ├── Navbar.jsx                           # Floating glass pill navbar & fullscreen index overlay
    ├── ContactModal.jsx                     # Accessible inquiry modal with scope chips & validation
    ├── CaseStudyModal.jsx                   # Project deep-dive modal with metrics & inquiry handoff
    ├── Footer.jsx                           # Architectural studio directory & edge-to-edge wordmark
    ├── ui/
    │   ├── CountUpStat.jsx                  # Scroll-triggered tabular-nums counter
    │   ├── MagneticButton.jsx               # Pointer-responsive spring button/link
    │   ├── Marquee.jsx                      # Pause-on-hover GPU-composited infinite marquee
    │   └── RevealText.jsx                   # Reduced-motion-aware editorial text reveal
    └── sections/
        ├── HeroSection.jsx                  # Kinetic headline, 3-beat positioning & tactile card collage
        ├── ManifestoSection.jsx             # Editorial transition statement
        ├── ServicesSection.jsx              # 4 numbered service stacks with deliverable toggles & marquees
        ├── WorkShowcaseSection.jsx          # Filterable asymmetric case-study grid
        ├── StatsMarqueeSection.jsx          # Studio metrics + studio craft drawdown marquee
        ├── TestimonialsSection.jsx          # Client quote marquee
        ├── CapabilitiesDeckSection.jsx      # Validated email capture & instant deck preview
        └── FinalCtaSection.jsx              # Obsidian closing banner with tactile SVG packaging art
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
