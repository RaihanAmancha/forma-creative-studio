import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Layers,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { STUDIO_INFO } from '../../data/studioData';
import { cn } from '../../lib/utils';
import { MagneticButton } from '../ui/MagneticButton';
import { RevealText } from '../ui/RevealText';

const DECK_CHAPTERS = [
  {
    code: 'CH.01',
    title: 'Studio Credentials & Practice',
    pages: 'pp. 02–09',
    summary: 'NY + Copenhagen team structure, 11+ years in CPG, and retail partner network.',
  },
  {
    code: 'CH.02',
    title: 'Structural Packaging & Print Specs',
    pages: 'pp. 10–19',
    summary: 'Glass mold sourcing, brass foil tooling tolerances, and 4-SKU rollout timelines.',
  },
  {
    code: 'CH.03',
    title: 'Shopify Plus & CRO Benchmarks',
    pages: 'pp. 20–29',
    summary: 'Headless PDP architectures, refill configurators, and verified conversion uplifts.',
  },
  {
    code: 'CH.04',
    title: 'Engagement Scopes & Fee Bands',
    pages: 'pp. 30–38',
    summary: 'Sprint pricing ($35k–$120k), retainer models, and Q2–Q3 2026 booking windows.',
  },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function CapabilitiesDeckSection() {
  const prefersReducedMotion = useReducedMotion();
  const inputId = useId();
  const errorId = useId();
  const helperId = useId();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [activeChapter, setActiveChapter] = useState(0);

  const springTransition = prefersReducedMotion
    ? { duration: 0.15 }
    : { type: 'spring', stiffness: 320, damping: 28, mass: 0.8 };

  const validateEmail = (value) => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Enter a work email address to unlock the 2026 deck.';
    }
    if (!EMAIL_PATTERN.test(trimmed)) {
      return 'That does not look like a valid email (example: founder@brand.com).';
    }
    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError('');
    setSubmittedEmail(email.trim());
  };

  const handleEmailChange = (event) => {
    const nextValue = event.target.value;
    setEmail(nextValue);
    if (error) {
      setError(validateEmail(nextValue));
    }
  };

  const handleReset = () => {
    setSubmittedEmail('');
    setEmail('');
    setError('');
    setActiveChapter(0);
  };

  return (
    <section
      id="deck"
      aria-labelledby="deck-heading"
      className="relative border-t border-ink/12 bg-bone py-20 text-ink lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Editorial copy + tactile folio preview */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3 border-b border-ink/12 pb-4 font-mono text-xs text-ink-muted">
                <span>EDITION 2026.02</span>
                <span aria-hidden="true">/</span>
                <span>38 PAGES · PDF SPEC</span>
                <span aria-hidden="true">/</span>
                <span className="text-moss">INSTANT ACCESS</span>
              </div>

              <RevealText as="h2" id="deck-heading">
                <span className="block font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.5rem] lg:leading-[1.03]">
                  Unlock Our{' '}
                  <span className="font-serif font-normal italic tracking-[-0.02em]">
                    Capabilities
                  </span>{' '}
                  Deck
                </span>
              </RevealText>

              <RevealText delay={0.08}>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                  Review our full structural packaging deliverables, Shopify Plus
                  conversion benchmarks, anonymized scope budgets, and current
                  production windows before we hop on a call.
                </p>
              </RevealText>
            </div>

            {/* Tactile Folio Specimen Visual (SVG + CSS architectural layers) */}
            <div className="mt-10 border border-ink/12 bg-bone-soft p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-ink/12 pb-3 font-mono text-xs text-ink-muted">
                <span className="inline-flex items-center gap-2 text-ink">
                  <Layers className="h-3.5 w-3.5 text-claret" aria-hidden="true" />
                  <span>SPECIMEN FOLIO PREVIEW</span>
                </span>
                <span className="tabular-nums">4.2 MB · DIGITAL EDITION</span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-12 sm:items-center">
                <div className="min-w-0 sm:col-span-5">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-[200px] border border-ink/16 bg-oxblood p-4 text-paper shadow-[0_18px_36px_-18px_rgba(17,21,6,0.42)]">
                    <div className="flex items-center justify-between font-mono text-[10px] text-paper-muted">
                      <span>FORMA</span>
                      <span>2026</span>
                    </div>
                    <div className="mt-5 border-t border-paper/18 pt-3">
                      <p className="font-display text-xl font-bold leading-none tracking-[-0.03em]">
                        CPG &amp;
                        <br />
                        DIGITAL
                      </p>
                      <p className="mt-1 font-serif text-base italic text-lichen">
                        Capabilities
                      </p>
                    </div>
                    {/* Precision geometric dieline mark */}
                    <div className="mt-4 aspect-[16/10] w-full overflow-hidden">
                      <svg
                        viewBox="0 0 120 56"
                        preserveAspectRatio="xMidYMid meet"
                        className="h-full w-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="2"
                          y="2"
                          width="116"
                          height="52"
                          stroke="rgba(243,242,232,0.22)"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="32"
                          cy="28"
                          r="14"
                          stroke="#81815D"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M58 14H106M58 28H96M58 42H88"
                          stroke="rgba(243,242,232,0.65)"
                          strokeWidth="1.5"
                        />
                      </svg>
                    </div>
                    <div className="mt-3 flex items-center justify-between border-t border-paper/16 pt-2 font-mono text-[9px] text-paper-muted">
                      <span>NY · CPH</span>
                      <span>INDEX 01–04</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-0 sm:col-span-7">
                  <ul className="divide-y divide-ink/10 border-y border-ink/10">
                    {DECK_CHAPTERS.map((chapter, idx) => (
                      <li
                        key={chapter.code}
                        className={cn(
                          'flex min-w-0 items-baseline justify-between gap-3 py-2.5 text-sm transition-colors duration-200',
                          submittedEmail && activeChapter === idx
                            ? 'text-ink font-medium'
                            : 'text-ink-muted',
                        )}
                      >
                        <span className="flex min-w-0 items-baseline gap-2.5">
                          <span className="shrink-0 font-mono text-[11px] text-claret">
                            {chapter.code}
                          </span>
                          <span className="min-w-0 text-ink">{chapter.title}</span>
                        </span>
                        <span className="shrink-0 font-mono text-[11px] tabular-nums text-ink-muted">
                          {chapter.pages}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Interactive email capture card */}
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <div className="rounded-2xl border border-ink/14 bg-paper p-6 shadow-[0_24px_48px_-24px_rgba(17,21,6,0.16)] sm:p-8">
              <AnimatePresence mode="wait">
                {!submittedEmail ? (
                  <motion.div
                    key="deck-form"
                    initial={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                    }
                    transition={springTransition}
                  >
                    <div className="flex items-center justify-between border-b border-ink/12 pb-4">
                      <div className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
                        <FileText className="h-4 w-4 text-claret" aria-hidden="true" />
                        <span>FORMA_2026_CAPABILITIES.PDF</span>
                      </div>
                      <span className="rounded-full bg-moss/12 px-3 py-1 font-mono text-xs font-medium text-moss">
                        NO SPAM
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                      Receive the deck &amp; pricing sheet immediately.
                    </h3>
                    <p
                      id={helperId}
                      className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base"
                    >
                      Enter your work email to unlock an instant interactive summary
                      right here and queue the PDF to your inbox.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
                      <div>
                        <label
                          htmlFor={inputId}
                          className="mb-2 block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                        >
                          Work Email Address
                        </label>
                        <div className="relative">
                          <Mail
                            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-ink-muted"
                            aria-hidden="true"
                          />
                          <input
                            id={inputId}
                            type="email"
                            name="email"
                            autoComplete="email"
                            value={email}
                            onChange={handleEmailChange}
                            placeholder="founder@yourbrand.com"
                            aria-invalid={Boolean(error)}
                            aria-describedby={error ? `${helperId} ${errorId}` : helperId}
                            className={cn(
                              'h-12 w-full rounded-xl border bg-bone/60 pr-4 pl-11 text-base text-ink placeholder:text-ink-muted/70',
                              'transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-claret',
                              error
                                ? 'border-claret bg-claret/5'
                                : 'border-ink/18 hover:border-ink/35',
                            )}
                          />
                        </div>

                        <AnimatePresence>
                          {error && (
                            <motion.p
                              id={errorId}
                              role="alert"
                              initial={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, y: -6 }
                              }
                              animate={{ opacity: 1, y: 0 }}
                              exit={
                                prefersReducedMotion
                                  ? { opacity: 0 }
                                  : { opacity: 0, y: -4 }
                              }
                              transition={springTransition}
                              className="mt-2.5 flex items-start gap-2 text-sm font-medium text-claret"
                            >
                              <AlertCircle
                                className="mt-0.5 h-4 w-4 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{error}</span>
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="pt-2">
                        <MagneticButton
                          type="submit"
                          className="h-12 w-full rounded-full bg-oxblood px-6 text-base font-semibold text-paper hover:bg-claret"
                        >
                          <span>Unlock Capabilities Deck</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </MagneticButton>
                      </div>
                    </form>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-5 text-xs text-ink-muted">
                      <span>Includes 4 CPG + Shopify case deep-dives</span>
                      <a
                        href={`mailto:${STUDIO_INFO.email}?subject=Capabilities%20Deck%20Request`}
                        className="font-mono underline underline-offset-4 transition-colors duration-200 hover:text-ink"
                      >
                        Or email {STUDIO_INFO.email}
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="deck-confirmed"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 14, scale: 0.98 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                    }
                    transition={springTransition}
                    aria-live="polite"
                  >
                    <div className="flex items-start justify-between gap-4 border-b border-ink/12 pb-4">
                      <div className="flex items-center gap-2.5 text-moss">
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                          Deck Unlocked (Instant Preview)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full px-3 font-mono text-xs text-ink-muted transition-colors duration-200 hover:bg-ink/6 hover:text-ink"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Change email</span>
                      </button>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                      Prepared for{' '}
                      <span className="text-claret break-all">{submittedEmail}</span>
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      Interactive deck preview is ready below (simulated preview
                      for demonstration — no external transmission occurred).
                    </p>

                    {/* Chapter preview selector pills */}
                    <div
                      role="tablist"
                      aria-label="Capabilities deck chapters"
                      className="mt-5 flex flex-wrap gap-2"
                    >
                      {DECK_CHAPTERS.map((chapter, index) => {
                        const selected = activeChapter === index;
                        return (
                          <button
                            key={chapter.code}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveChapter(index)}
                            className={cn(
                              'h-11 cursor-pointer rounded-full border px-4 font-mono text-xs transition-colors duration-200',
                              selected
                                ? 'border-oxblood bg-oxblood text-paper'
                                : 'border-ink/16 bg-bone text-ink-muted hover:border-ink/40 hover:text-ink',
                            )}
                          >
                            {chapter.code}
                          </button>
                        );
                      })}
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={DECK_CHAPTERS[activeChapter].code}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReducedMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -6 }
                        }
                        transition={springTransition}
                        className="mt-4 rounded-xl border border-ink/12 bg-bone-soft p-5"
                      >
                        <div className="flex items-center justify-between font-mono text-xs text-ink-muted">
                          <span className="text-claret">
                            {DECK_CHAPTERS[activeChapter].code}
                          </span>
                          <span className="tabular-nums">
                            {DECK_CHAPTERS[activeChapter].pages}
                          </span>
                        </div>
                        <p className="mt-2 font-display text-lg font-bold text-ink">
                          {DECK_CHAPTERS[activeChapter].title}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {DECK_CHAPTERS[activeChapter].summary}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-ink/12 pt-4 text-xs text-ink-muted">
                      <span className="font-mono">
                        Q2–Q3 2026: 2 sprint slots remaining
                      </span>
                      <a
                        href="#contact"
                        className="inline-flex min-h-11 items-center gap-1 font-semibold text-ink underline underline-offset-4 transition-colors duration-200 hover:text-claret"
                      >
                        <span>Jump to project inquiry</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
