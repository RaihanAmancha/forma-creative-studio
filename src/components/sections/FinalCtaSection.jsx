import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { MagneticButton } from '../ui/MagneticButton';
import { RevealText } from '../ui/RevealText';

export function FinalCtaSection({ onOpenContact }) {
  const prefersReducedMotion = useReducedMotion();

  const handleStartProject = () => {
    if (typeof onOpenContact === 'function') {
      onOpenContact('New Brand / Packaging / Ecom Inquiry');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="relative overflow-x-clip border-t border-lichen/20 bg-oxblood py-20 text-paper lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: High-impact editorial copy & MagneticButton CTA */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-8 flex flex-wrap items-center gap-3 border-b border-paper/16 pb-4 font-mono text-xs text-paper-muted">
              <span className="inline-flex items-center gap-2 text-paper">
                <span
                  className="h-2 w-2 rounded-full bg-lichen"
                  aria-hidden="true"
                />
                <span>BOOKING Q2–Q3 2026</span>
              </span>
              <span aria-hidden="true">/</span>
              <span>2 STUDIO SLOTS OPEN</span>
              <span aria-hidden="true">/</span>
              <span>NY &amp; COPENHAGEN</span>
            </div>

            <RevealText as="h2" id="final-cta-heading">
              <span className="block text-balance font-display text-[clamp(2.25rem,4.2vw,4rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-paper">
                Ready to command the shelf{' '}
                <span className="font-serif font-normal italic tracking-[-0.02em] text-lichen">
                  &amp; own the scroll?
                </span>
              </span>
            </RevealText>

            <RevealText delay={0.08}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-paper-muted sm:text-lg">
                Tell us what you are launching—from naming and custom structural
                packaging to a flagship Shopify Plus build. Senior directors lead
                every engagement from first sketch to press check.
              </p>
            </RevealText>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={handleStartProject}
                className="h-12 rounded-full bg-lichen px-7 text-base font-semibold text-forest hover:bg-paper hover:text-forest"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </MagneticButton>

              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-paper/24 px-6 text-sm font-medium text-paper transition-colors duration-200 hover:border-lichen hover:bg-forest/50"
              >
                <span className="font-mono text-xs text-paper-muted">DIRECT</span>
                <span>{STUDIO_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right column: Tactile floating packaging/product showcase composition */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto flex aspect-[4/3] w-full max-w-md flex-col justify-between overflow-hidden rounded-2xl border border-lichen/25 bg-forest/85 p-6 sm:p-8 lg:aspect-[3/4]">
              {/* Architectural precision calibration frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-dashed border-lichen/22"
              />

              <div
                aria-hidden="true"
                className="relative z-10 flex justify-between font-mono text-[10px] text-paper-muted"
              >
                <span>SCALE 1:1</span>
                <span>STUDIO PROOF · 2026</span>
              </div>

              {/* Floating tactile composition: Bottle + Tin + Uncoated Swatch Card */}
              <div className="relative flex w-full flex-1 items-center justify-center py-2">
                {/* Back left: Uncoated Cotton Color Swatch Card */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: 18, rotate: -6 }
                  }
                  whileInView={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, y: 0, rotate: -6 }
                  }
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { y: -6, rotate: -3 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                  }}
                  className="absolute top-[10%] left-[2%] z-0 w-[34%] max-w-[136px] rounded-xl border border-ink/15 bg-bone p-2.5 text-ink shadow-[0_22px_40px_-16px_rgba(17,21,6,0.72)] sm:left-[4%] sm:p-3"
                >
                  <div className="aspect-[4/3] w-full rounded-lg bg-moss p-2 text-paper">
                    <span className="block font-mono text-[8px] tracking-wider uppercase sm:text-[9px]">
                      MOSS 323522
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono text-[8px] text-ink-muted sm:text-[9px]">
                    <span>COTTON 350G</span>
                    <span className="text-claret">FOIL</span>
                  </div>
                </motion.div>

                {/* Center hero: Crisp Bespoke Glass Apothecary Vessel SVG */}
                <motion.div
                  initial={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 24 }
                  }
                  whileInView={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -8, scale: 1.02 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                    delay: prefersReducedMotion ? 0 : 0.06,
                  }}
                  className="relative z-10 aspect-[3/4] w-[42%] max-w-[172px] drop-shadow-[0_28px_36px_rgba(17,21,6,0.72)]"
                >
                  <svg
                    viewBox="0 0 180 280"
                    preserveAspectRatio="xMidYMid meet"
                    className="h-full w-full"
                    role="img"
                    aria-label="Bespoke apothecary glass bottle and packaging vessel illustration"
                  >
                    {/* Cork / anodized cap */}
                    <rect
                      x="68"
                      y="10"
                      width="44"
                      height="24"
                      rx="4"
                      fill="#570F1D"
                    />
                    <rect
                      x="72"
                      y="34"
                      width="36"
                      height="24"
                      fill="#323522"
                    />
                    {/* Bottle shoulders & body */}
                    <path
                      d="M72 58C72 72 34 80 34 106V250C34 261.046 42.9543 270 54 270H126C137.046 270 146 261.046 146 250V106C146 80 108 72 108 58H72Z"
                      fill="#323522"
                      stroke="rgba(243,242,232,0.28)"
                      strokeWidth="1.5"
                    />
                    {/* Fluted glass highlight */}
                    <rect
                      x="46"
                      y="98"
                      width="10"
                      height="154"
                      rx="5"
                      fill="rgba(243,242,232,0.12)"
                    />
                    {/* Textured cotton wrap label */}
                    <rect
                      x="42"
                      y="124"
                      width="96"
                      height="112"
                      rx="3"
                      fill="#ECECE0"
                    />
                    <rect
                      x="49"
                      y="131"
                      width="82"
                      height="98"
                      fill="none"
                      stroke="#111506"
                      strokeOpacity="0.18"
                      strokeWidth="1"
                    />
                    {/* Label typography & crest */}
                    <circle cx="90" cy="152" r="10" fill="#570F1D" />
                    <text
                      x="90"
                      y="182"
                      textAnchor="middle"
                      fill="#111506"
                      fontSize="16"
                      fontWeight="800"
                      fontFamily="Syne, sans-serif"
                      letterSpacing="-0.5"
                    >
                      SOLA
                    </text>
                    <text
                      x="90"
                      y="198"
                      textAnchor="middle"
                      fill="#323522"
                      fontSize="7"
                      fontFamily="JetBrains Mono, monospace"
                      letterSpacing="1.4"
                    >
                      APERITIVO N°04
                    </text>
                    <line
                      x1="60"
                      y1="210"
                      x2="120"
                      y2="210"
                      stroke="#111506"
                      strokeOpacity="0.2"
                    />
                    <text
                      x="90"
                      y="222"
                      textAnchor="middle"
                      fill="#323522"
                      fontSize="6.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      750 ML · ZERO PROOF
                    </text>
                  </svg>
                </motion.div>

                {/* Front right: Brushed Metallic Refill Tin */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 0, y: 20, rotate: 7 }
                  }
                  whileInView={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: 1, y: 0, rotate: 7 }
                  }
                  whileHover={
                    prefersReducedMotion ? undefined : { y: -6, rotate: 4 }
                  }
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                    delay: prefersReducedMotion ? 0 : 0.12,
                  }}
                  className="absolute right-[2%] bottom-[8%] z-20 w-[35%] max-w-[140px] rounded-xl border border-lichen/28 bg-forest p-2.5 text-paper shadow-[0_24px_42px_-16px_rgba(17,21,6,0.85)] sm:right-[4%] sm:p-3.5"
                >
                  <div className="flex items-center justify-between font-mono text-[8px] text-paper-muted sm:text-[9px]">
                    <span>VÉLO</span>
                    <span className="text-lichen">TI-01</span>
                  </div>
                  <div className="mt-2.5 border-t border-paper/16 pt-2">
                    <p className="font-display text-xs font-bold tracking-tight text-paper sm:text-sm">
                      ANODIZED
                    </p>
                    <p className="font-mono text-[9px] text-paper-muted sm:text-[10px]">
                      30 STICK REFILL
                    </p>
                  </div>
                  <div className="mt-2.5 flex gap-1">
                    <span className="h-1.5 flex-1 rounded-full bg-claret" />
                    <span className="h-1.5 flex-1 rounded-full bg-merlot" />
                    <span className="h-1.5 flex-1 rounded-full bg-lichen" />
                  </div>
                </motion.div>
              </div>

              <div
                aria-hidden="true"
                className="relative z-10 flex justify-between font-mono text-[10px] text-paper-muted"
              >
                <span>0.15MM DIE TOLERANCE</span>
                <span>SHOPIFY PLUS READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
