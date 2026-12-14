import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, WORK_CATEGORIES } from '../../data/studioData';
import { cn } from '../../lib/utils';
import { CaseStudyModal, CaseStudyVisual } from '../CaseStudyModal';
import { MagneticButton } from '../ui/MagneticButton';
import { RevealText } from '../ui/RevealText';

function getCardLayout(study, totalVisible) {
  if (totalVisible === 1) {
    return {
      spanClass: 'md:col-span-2 lg:col-span-8',
      aspectClass: 'aspect-[16/10]',
    };
  }
  if (totalVisible === 2) {
    return {
      spanClass: 'md:col-span-1 lg:col-span-6',
      aspectClass: 'aspect-[16/10]',
    };
  }
  if (totalVisible === 3) {
    return {
      spanClass: 'md:col-span-1 lg:col-span-4',
      aspectClass: 'aspect-[4/3]',
    };
  }

  if (study.layoutSpan === 'wide') {
    return {
      spanClass: 'md:col-span-2 lg:col-span-7',
      aspectClass: 'aspect-[16/10]',
    };
  }
  return {
    spanClass: 'md:col-span-1 lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  };
}

export function WorkShowcaseSection({ onOpenContact }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedStudy, setSelectedStudy] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredStudies = useMemo(() => {
    if (activeCategory === 'All') {
      return CASE_STUDIES;
    }
    return CASE_STUDIES.filter((study) =>
      study.categories.includes(activeCategory),
    );
  }, [activeCategory]);

  const handleInquireFromModal = (clientName) => {
    setSelectedStudy(null);
    if (typeof onOpenContact === 'function') {
      onOpenContact(clientName);
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-showcase-heading"
      className="border-t border-ink/12 bg-bone py-20 text-ink lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Editorial Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-8 border-b border-ink/12 pb-10 lg:flex-row lg:items-end">
          <div className="flex min-w-0 max-w-2xl flex-col gap-3">
            <span className="font-mono text-xs font-medium text-claret">
              (02) Selected Portfolio
            </span>
            <h2 id="work-showcase-heading">
              <RevealText as="span" className="block font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl">
                Work in the Wild
              </RevealText>
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Packaging systems and commerce flagships built to command ten-foot
              retail visibility and drive repeat D2C velocity.
            </p>
          </div>

          {/* Filter pills with spring active indicator */}
          <div
            role="group"
            aria-label="Filter case studies by discipline"
            className="flex min-w-0 flex-wrap items-center gap-2"
          >
            {WORK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={cn(
                    'relative inline-flex h-11 cursor-pointer items-center justify-center rounded-full px-4 text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-paper'
                      : 'border border-ink/14 bg-bone-soft/70 text-ink hover:border-ink/35 hover:bg-bone-soft',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion ? undefined : 'work-filter-pill'
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0.01 }
                          : {
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                              mass: 0.75,
                            }
                      }
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-oxblood"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Project Grid */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study, index) => {
              const { spanClass, aspectClass } = getCardLayout(
                study,
                filteredStudies.length,
              );
              const primaryResult = study.results[0];

              return (
                <motion.article
                  key={study.id}
                  layout={prefersReducedMotion ? false : 'position'}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.97 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.1 }
                      : {
                          duration: 0.42,
                          delay: index * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className={cn('min-w-0', spanClass)}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedStudy(study)}
                    aria-label={`Open case study for ${study.client}: ${study.title}`}
                    className={cn(
                      'group flex w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-ink/12 bg-bone-soft/55 text-left',
                      'transition-transform duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1',
                    )}
                  >
                    {/* Bespoke SVG / CSS Artwork Frame */}
                    <div
                      className={cn(
                        'relative w-full overflow-hidden border-b border-ink/12',
                        aspectClass,
                      )}
                      style={{ backgroundColor: study.palette.bg }}
                    >
                      <div className="h-full w-full transition-transform duration-500 ease-[var(--ease-editorial)] group-hover:scale-[1.03]">
                        <CaseStudyVisual study={study} variant="card" />
                      </div>

                      {/* Floating top metadata & hover indicator */}
                      <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                        <span className="glass-light rounded-full px-3 py-1 font-mono text-xs font-medium text-ink">
                          ({study.index}) · {study.year}
                        </span>
                        <span className="glass-dark inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs text-paper opacity-90 transition-transform duration-300 ease-[var(--ease-spring-snappy)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
                          <span>Case Study</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      {/* Primary result pill */}
                      {primaryResult && (
                        <div className="pointer-events-none absolute bottom-4 left-4">
                          <span className="glass-light inline-flex items-baseline gap-2 rounded-full px-3.5 py-1.5 text-ink">
                            <span className="tabular-nums font-display text-sm font-bold">
                              {primaryResult.value}
                            </span>
                            <span className="font-mono text-[11px] text-ink-muted">
                              {primaryResult.label}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Editorial Metadata */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                      <div className="flex min-w-0 flex-col gap-2.5">
                        <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-claret">
                            {study.client}
                          </span>
                          <div className="flex min-w-0 flex-wrap gap-1.5">
                            {study.categories.map((cat) => (
                              <span
                                key={cat}
                                className="rounded-full border border-ink/12 bg-bone px-3 py-1 font-mono text-[11px] text-ink-muted"
                              >
                                {cat}
                              </span>
                            ))}
                          </div>
                        </div>

                        <h3 className="font-display text-xl font-bold leading-[1.15] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-claret sm:text-2xl">
                          {study.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                          {study.tagline}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-ink/10 pt-4 font-mono text-xs text-ink">
                        <span>Inspect Brief &amp; Results</span>
                        <ArrowUpRight
                          className="size-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-claret"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Bottom Portfolio CTA Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink/12 pt-8 sm:flex-row sm:items-center">
          <p className="min-w-0 text-base text-ink-muted">
            Need packaging and commerce engineered as one continuous brand world?
          </p>
          <MagneticButton
            onClick={() => onOpenContact?.()}
            className="h-12 shrink-0 rounded-full bg-oxblood px-6 text-sm font-semibold text-paper hover:bg-claret"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>

      {/* Liquid-Glass Case Study Modal */}
      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onInquire={handleInquireFromModal}
      />
    </section>
  );
}
