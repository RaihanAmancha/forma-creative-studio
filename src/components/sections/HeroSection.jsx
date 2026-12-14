import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_DATA } from '../../data/studioData';
import { cn } from '../../lib/utils';
import { MagneticButton } from '../ui/MagneticButton';
import { RevealText } from '../ui/RevealText';

/**
 * Renders a bespoke tactile packaging or digital vessel mockup for each featured hero card.
 */
function HeroSpecimenArtwork({ card }) {
  const { id, palette } = card;

  if (id === 'hero-sola') {
    return (
      <svg
        viewBox="0 0 220 200"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label="SOLA Botanicals fluted amber apothecary bottle specimen"
      >
        <defs>
          <linearGradient id="sola-glass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#111506" />
            <stop offset="35%" stopColor="#323522" />
            <stop offset="68%" stopColor="#232617" />
            <stop offset="100%" stopColor="#111506" />
          </linearGradient>
          <linearGradient id="sola-highlight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F3F2E8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F3F2E8" stopOpacity="0.04" />
          </linearGradient>
        </defs>
        {/* Subtle studio pedestal grid */}
        <line x1="20" y1="178" x2="200" y2="178" stroke={palette.fg} strokeOpacity="0.24" strokeWidth="1" />
        <ellipse cx="110" cy="178" rx="44" ry="5" fill="#111506" fillOpacity="0.4" />

        {/* Bottle cap & claret wax seal */}
        <rect x="97" y="16" width="26" height="16" rx="2" fill="#111506" />
        <rect x="94" y="29" width="32" height="11" rx="2" fill="#570F1D" />
        <path
          d="M95 40 H125 V48 C121 51 118 46 114 49 C110 52 106 46 102 49 C98 51 96 47 95 48 Z"
          fill="#570F1D"
        />

        {/* Fluted olive-moss glass neck & shoulder */}
        <path
          d="M96 48 L96 68 C96 76 74 82 74 96 L74 170 C74 175 78 178 84 178 L136 178 C142 178 146 175 146 170 L146 96 C146 82 124 76 124 68 L124 48 Z"
          fill="url(#sola-glass)"
          stroke="#F3F2E8"
          strokeOpacity="0.22"
          strokeWidth="1"
        />

        {/* Vertical glass flutes */}
        {[84, 92, 100, 120, 128, 136].map((x) => (
          <line
            key={x}
            x1={x}
            y1="88"
            x2={x}
            y2="172"
            stroke="url(#sola-highlight)"
            strokeWidth="1.2"
          />
        ))}

        {/* Embossed textured cotton label */}
        <rect
          x="79"
          y="98"
          width="62"
          height="64"
          rx="2"
          fill="#ECECE0"
          stroke="#111506"
          strokeOpacity="0.18"
        />
        <rect
          x="83"
          y="102"
          width="54"
          height="56"
          fill="none"
          stroke="#323522"
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />
        {/* Botanical crest */}
        <circle cx="110" cy="116" r="7" fill="none" stroke="#570F1D" strokeWidth="1.2" />
        <path d="M110 107 V125 M103 116 H117" stroke="#323522" strokeWidth="1" />
        <text
          x="110"
          y="136"
          textAnchor="middle"
          fill="#111506"
          fontSize="11"
          fontWeight="800"
          fontFamily="Syne, sans-serif"
          letterSpacing="1.5"
        >
          SOLA
        </text>
        <text
          x="110"
          y="146"
          textAnchor="middle"
          fill="#323522"
          fontSize="5.2"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.8"
        >
          BITTER APERITIVO
        </text>
        <rect x="92" y="151" width="36" height="3" fill="#570F1D" />
      </svg>
    );
  }

  if (id === 'hero-koji') {
    return (
      <svg
        viewBox="0 0 220 200"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label="KŌJI Pantry kraft gusset pouch specimen"
      >
        <defs>
          <linearGradient id="koji-kraft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D8D6BE" />
            <stop offset="55%" stopColor="#C7C4A8" />
            <stop offset="100%" stopColor="#B8B696" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="180" rx="54" ry="5" fill="#111506" fillOpacity="0.22" />

        {/* Stand-up olive-linen kraft pouch silhouette */}
        <path
          d="M64 26 H156 L163 168 C163 174 157 178 148 178 H72 C63 178 57 174 57 168 Z"
          fill="url(#koji-kraft)"
          stroke="#111506"
          strokeOpacity="0.28"
          strokeWidth="1"
        />
        {/* Heat-seal top border & tear notches */}
        <line x1="63" y1="39" x2="157" y2="39" stroke="#111506" strokeOpacity="0.25" strokeDasharray="3 2" />
        <path d="M57 34 L63 36 L57 38" fill="#ECECE0" />
        <path d="M163 34 L157 36 L163 38" fill="#ECECE0" />

        {/* Gusset fold shading */}
        <path d="M62 176 L76 156 L144 156 L158 176" fill="none" stroke="#111506" strokeOpacity="0.18" />

        {/* Swiss grid front label */}
        <rect x="70" y="52" width="80" height="96" fill="#F3F2E8" stroke="#111506" strokeWidth="1" />
        <line x1="70" y1="74" x2="150" y2="74" stroke="#111506" strokeWidth="0.9" />
        <line x1="122" y1="52" x2="122" y2="74" stroke="#111506" strokeWidth="0.9" />

        <text
          x="76"
          y="67"
          fill="#111506"
          fontSize="11"
          fontWeight="800"
          fontFamily="Syne, sans-serif"
        >
          KŌJI
        </text>
        <rect x="126" y="56" width="20" height="14" fill="#570F1D" />
        <text
          x="136"
          y="66"
          textAnchor="middle"
          fill="#F3F2E8"
          fontSize="7"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          N°4
        </text>

        {/* Umami batch matrix */}
        <text
          x="76"
          y="92"
          fill="#111506"
          fontSize="15"
          fontFamily="Instrument Serif, serif"
          fontStyle="italic"
        >
          Red Miso
        </text>
        <text
          x="76"
          y="104"
          fill="#323522"
          fontSize="6"
          fontFamily="JetBrains Mono, monospace"
        >
          FERMENTED 18 MONTHS
        </text>

        <line x1="70" y1="118" x2="150" y2="118" stroke="#111506" strokeOpacity="0.22" />
        <rect x="76" y="125" width="28" height="15" fill="#111506" />
        <text
          x="90"
          y="135"
          textAnchor="middle"
          fill="#F3F2E8"
          fontSize="6.5"
          fontFamily="JetBrains Mono, monospace"
        >
          340G
        </text>
        <text
          x="144"
          y="135"
          textAnchor="end"
          fill="#570F1D"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          LOT 092
        </text>
      </svg>
    );
  }

  if (id === 'hero-velo') {
    return (
      <svg
        viewBox="0 0 220 200"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        role="img"
        aria-label="VÉLO Electrolyte brushed aluminum tin specimen"
      >
        <defs>
          <linearGradient id="velo-metal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9E9E8B" />
            <stop offset="28%" stopColor="#DFDFD0" />
            <stop offset="56%" stopColor="#B8B8A2" />
            <stop offset="82%" stopColor="#ECECE0" />
            <stop offset="100%" stopColor="#7A7A68" />
          </linearGradient>
          <linearGradient id="velo-lid" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#111506" />
            <stop offset="45%" stopColor="#323522" />
            <stop offset="100%" stopColor="#111506" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="176" rx="52" ry="6" fill="#111506" fillOpacity="0.65" />

        {/* Brushed olive-titanium cylinder body */}
        <rect
          x="65"
          y="48"
          width="90"
          height="122"
          rx="12"
          fill="url(#velo-metal)"
          stroke="#F3F2E8"
          strokeOpacity="0.35"
        />
        {/* Anodized precision lid */}
        <rect x="63" y="32" width="94" height="24" rx="7" fill="url(#velo-lid)" />
        <line x1="65" y1="56" x2="155" y2="56" stroke="#111506" strokeWidth="1.5" />

        {/* Precision dosage markings */}
        {[72, 82, 92, 102, 112, 122, 132].map((y, idx) => (
          <line
            key={y}
            x1="73"
            y1={y}
            x2={idx % 2 === 0 ? '85' : '79'}
            y2={y}
            stroke="#111506"
            strokeOpacity="0.6"
            strokeWidth="1.1"
          />
        ))}

        {/* Debossed brand block */}
        <text
          x="114"
          y="88"
          textAnchor="middle"
          fill="#111506"
          fontSize="16"
          fontWeight="800"
          fontFamily="Syne, sans-serif"
          letterSpacing="1.2"
        >
          VÉLO
        </text>
        <text
          x="114"
          y="101"
          textAnchor="middle"
          fill="#323522"
          fontSize="6"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1"
        >
          MINERAL 01 // CITRUS
        </text>

        <rect x="88" y="114" width="52" height="22" rx="3" fill="#340A0E" />
        <text
          x="114"
          y="128"
          textAnchor="middle"
          fill="#F3F2E8"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
        >
          800MG Na+
        </text>

        <text
          x="114"
          y="156"
          textAnchor="middle"
          fill="#323522"
          fontSize="5.8"
          fontFamily="JetBrains Mono, monospace"
        >
          30 REFILL SACHETS
        </text>
      </svg>
    );
  }

  // hero-mere: editorial storefront frame
  return (
    <div
      className="flex h-full w-full items-center justify-center p-1"
      aria-label="MERE Apothecary editorial ecommerce storefront mockup"
    >
      <div className="flex aspect-[16/10] w-full max-w-[260px] flex-col justify-between overflow-hidden rounded-xl border border-ink/15 bg-paper shadow-md">
        <div className="flex items-center justify-between border-b border-ink/10 bg-bone-soft px-3 py-1.5">
          <span className="font-display text-[9px] font-bold tracking-[0.08em] text-ink">
            MERE
          </span>
          <span className="font-mono text-[8px] tracking-wider text-ink-muted">
            mereapothecary.com
          </span>
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-2.5 p-2.5">
          <div className="col-span-5 flex min-w-0 items-center justify-center self-stretch rounded-lg bg-moss/12 p-1.5">
            <svg
              viewBox="0 0 60 88"
              preserveAspectRatio="xMidYMid meet"
              className="aspect-[3/4] w-full max-w-[54px]"
              aria-hidden="true"
            >
              <rect x="24" y="6" width="12" height="10" rx="2" fill="#111506" />
              <rect x="21" y="16" width="18" height="8" rx="1.5" fill="#323522" />
              <rect x="13" y="24" width="34" height="56" rx="5" fill="#ECECE0" stroke="#111506" strokeOpacity="0.25" />
              <rect x="17" y="34" width="26" height="32" fill="#F3F2E8" />
              <text
                x="30"
                y="50"
                textAnchor="middle"
                fill="#111506"
                fontSize="6.5"
                fontWeight="700"
                fontFamily="Syne, sans-serif"
              >
                MERE
              </text>
              <line x1="22" y1="56" x2="38" y2="56" stroke="#570F1D" strokeWidth="1.2" />
            </svg>
          </div>

          <div className="col-span-7 flex min-w-0 flex-col justify-between self-stretch py-0.5 text-left">
            <div className="min-w-0">
              <p className="font-mono text-[8px] uppercase tracking-wider text-moss">
                Regimen 02
              </p>
              <p className="mt-0.5 font-serif text-sm leading-tight italic text-ink">
                Botanical Barrier Serum
              </p>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border border-ink/25 bg-[#ECECE0]" />
                <span className="h-3 w-3 rounded-full border border-ink/25 bg-[#81815D]" />
                <span className="h-3 w-3 rounded-full border border-ink/25 bg-[#570F1D]" />
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between rounded-full bg-oxblood px-2.5 py-1 text-[9px] font-semibold text-paper">
              <span>Add Ritual</span>
              <span className="font-mono">$68</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const DARK_SURFACES = new Set(['#340A0E', '#570F1D', '#6F2B34', '#111506', '#323522']);

/**
 * Interactive tactile showcase card with GPU-composited 3D pointer tilt.
 */
function HeroSpecimenCard({ card, index, className }) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-6, 6]), springConfig);

  const isDarkSurface = DARK_SURFACES.has(card.palette.bg);
  const chipClass = isDarkSurface ? 'glass-dark text-paper' : 'glass-light text-ink';
  const secondaryColor = isDarkSurface ? 'rgba(243, 242, 232, 0.84)' : '#111506';

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(xRatio);
    pointerY.set(yRatio);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.72,
        delay: prefersReducedMotion ? 0 : 0.14 + index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      style={
        prefersReducedMotion
          ? { backgroundColor: card.palette.bg, color: card.palette.fg }
          : {
              backgroundColor: card.palette.bg,
              color: card.palette.fg,
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
      }
      className={cn(
        'group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 sm:p-5',
        isDarkSurface ? 'border-paper/14' : 'border-ink/14',
        'shadow-[0_18px_40px_-22px_rgba(17,21,6,0.32)]',
        className,
      )}
    >
      {/* Top Floating Glass Metadata Chips */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium tracking-tight',
            chipClass,
          )}
        >
          {card.category}
        </span>

        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold tabular-nums',
            chipClass,
          )}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: card.palette.accent }}
            aria-hidden="true"
          />
          {card.stat}
        </span>
      </div>

      {/* Tactile Specimen Artwork */}
      <div className="relative my-3 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <HeroSpecimenArtwork card={card} />
      </div>

      {/* Bottom Brand & Motif Caption */}
      <div
        className="relative z-10 flex items-end justify-between gap-3 border-t pt-3"
        style={{
          borderColor: isDarkSurface
            ? 'rgba(243, 242, 232, 0.16)'
            : 'rgba(17, 21, 6, 0.16)',
        }}
      >
        <div className="min-w-0">
          <h3 className="font-display text-base font-bold tracking-[-0.02em] sm:text-lg">
            {card.brand}
          </h3>
          <p
            className="mt-0.5 truncate text-xs sm:text-sm"
            style={{ color: secondaryColor }}
          >
            {card.tagline}
          </p>
        </div>
        <span
          className="shrink-0 font-mono text-xs tabular-nums"
          style={{ color: secondaryColor }}
        >
          {card.year}
        </span>
      </div>
    </motion.article>
  );
}

export function HeroSection({ onOpenContact }) {
  const prefersReducedMotion = useReducedMotion();

  const handlePrimaryClick = () => {
    if (typeof onOpenContact === 'function') {
      onOpenContact();
    }
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip bg-bone pt-28 pb-20 text-ink lg:pt-36 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Studio Spec Rule Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/12 pb-4 sm:mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink-muted">
            {HERO_DATA.eyebrow}
          </p>
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            NEW YORK · COPENHAGEN — 2026
          </p>
        </div>

        {/* Main Hero Split: Editorial Type & Tactile Collage */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Kinetic Headline, Subhead, Dominant CTA */}
          <div className="min-w-0 lg:col-span-6 lg:pt-2">
            <h1
              id="hero-heading"
              className="max-w-[14ch] text-balance text-[clamp(2.4rem,4.3vw,4.35rem)] leading-[0.95] tracking-[-0.035em] text-ink"
            >
              {HERO_DATA.headlineParts.map((part, idx) => (
                <motion.span
                  key={part.text}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.72,
                    delay: prefersReducedMotion ? 0 : idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    'block',
                    part.style === 'serif-italic'
                      ? 'font-serif font-normal italic tracking-[-0.02em] text-claret'
                      : 'font-display font-extrabold',
                  )}
                >
                  {part.text}
                </motion.span>
              ))}
            </h1>

            <RevealText delay={0.2} className="mt-7 max-w-xl">
              <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
                {HERO_DATA.subheadline}
              </p>
            </RevealText>

            {/* Single Dominant CTA + Quiet Text Anchor */}
            <RevealText
              delay={0.28}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <MagneticButton
                onClick={handlePrimaryClick}
                className="h-12 rounded-full bg-oxblood px-7 text-sm font-semibold tracking-tight text-paper shadow-[0_14px_28px_-14px_rgba(17,21,6,0.45)] hover:bg-claret sm:text-base"
              >
                <span>{HERO_DATA.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <a
                href={HERO_DATA.secondaryCta.href}
                className="group inline-flex h-12 items-center gap-2 rounded-full px-3 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:text-claret hover:decoration-claret sm:text-base"
              >
                <span>{HERO_DATA.secondaryCta.label}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </RevealText>

            {/* 3-Beat Positioning Strip (Brands / Packaging / Digital) */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-ink/12 border-y border-ink/12 sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {HERO_DATA.beats.map((beat, idx) => (
                <motion.div
                  key={beat.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: prefersReducedMotion ? 0 : 0.34 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="min-w-0 py-4 sm:px-4 sm:py-5 sm:first:pl-0 sm:last:pr-0"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-medium text-claret tabular-nums">
                      ({beat.index})
                    </span>
                    <h2 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                      {beat.label}
                    </h2>
                  </div>
                  <p className="mt-1.5 text-sm leading-snug text-ink-muted">
                    {beat.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Staggered 2x2 Tactile Visual Collage */}
          <div className="min-w-0 lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 sm:pb-6">
              {HERO_DATA.featuredCards.map((card, index) => (
                <HeroSpecimenCard
                  key={card.id}
                  card={card}
                  index={index}
                  className={cn(
                    index === 1 && 'sm:translate-y-6',
                    index === 3 && 'sm:translate-y-6',
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
