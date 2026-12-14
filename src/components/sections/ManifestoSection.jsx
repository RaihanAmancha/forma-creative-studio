import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { MANIFESTO_DATA } from '../../data/studioData';
import { cn } from '../../lib/utils';
import { RevealText } from '../ui/RevealText';

export function ManifestoSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const ruleScaleX = useTransform(scrollYProgress, [0, 1], [0.12, 1]);
  const statementShiftY = useTransform(scrollYProgress, [0, 1], [18, -12]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="relative overflow-x-clip bg-oxblood py-20 text-paper lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Scroll-linked GPU-composited progress rule */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between gap-4 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-paper-muted">
              {MANIFESTO_DATA.kicker}
            </span>
            <span className="font-mono text-xs text-paper-muted tabular-nums">
              00 // DUAL-SURFACE THESIS
            </span>
          </div>
          <div className="h-px w-full bg-paper/14">
            <motion.div
              aria-hidden="true"
              className="h-px w-full origin-left bg-lichen"
              style={
                prefersReducedMotion
                  ? { transform: 'scaleX(1)' }
                  : { scaleX: ruleScaleX }
              }
            />
          </div>
        </div>

        {/* Full-width Editorial Typographic Statement */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: statementShiftY }}
        >
          <h2
            id="manifesto-heading"
            className="max-w-6xl text-balance text-[clamp(2.15rem,4vw,4.25rem)] leading-[0.98] tracking-[-0.03em]"
          >
            {MANIFESTO_DATA.statementLines.map((line, idx) => (
              <motion.span
                key={line.text}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 28 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.78,
                  delay: prefersReducedMotion ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  'block',
                  line.emphasis === 'serif-italic'
                    ? 'my-1 font-serif font-normal italic tracking-[-0.015em] text-lichen sm:my-2'
                    : 'font-display font-bold text-paper',
                )}
              >
                {line.text}
              </motion.span>
            ))}
          </h2>
        </motion.div>

        {/* Supporting Editorial Note & Physical-Digital Spec Marker */}
        <div className="mt-14 grid grid-cols-1 items-end gap-8 border-t border-paper/14 pt-8 sm:mt-20 lg:grid-cols-12 lg:pt-10">
          <RevealText delay={0.14} className="min-w-0 lg:col-span-7">
            <p className="max-w-2xl text-base leading-relaxed text-paper-muted sm:text-lg">
              {MANIFESTO_DATA.supportingNote}
            </p>
          </RevealText>

          <RevealText
            delay={0.22}
            className="flex min-w-0 flex-wrap items-center justify-between gap-4 lg:col-span-5 lg:justify-end"
          >
            <div className="inline-flex items-center gap-3 rounded-full border border-lichen/30 bg-forest/60 px-4 py-2.5">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-lichen"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="8" />
                <line x1="12" y1="2" x2="12" y2="22" />
                <line x1="2" y1="12" x2="22" y2="12" />
              </svg>
              <span className="font-mono text-xs tracking-wide text-paper">
                SHELF FOIL × HEADLESS CHECKOUT
              </span>
            </div>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
