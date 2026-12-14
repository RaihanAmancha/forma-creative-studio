import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  RotateCcw,
  X,
} from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/studioData';
import { cn } from '../lib/utils';
import { MagneticButton } from './ui/MagneticButton';

const SCOPE_OPTIONS = [
  ...SERVICES.map((service) => service.title),
  'Full Launch Stack',
];

const BUDGET_OPTIONS = [
  '$25k–$50k',
  '$50k–$90k',
  '$90k+',
  'Monthly Retainer',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function deriveInitialScopes(topic) {
  if (!topic) return ['Brand Identity', 'Packaging Design'];
  const normalized = topic.toLowerCase();
  const matched = SCOPE_OPTIONS.filter(
    (scope) =>
      normalized.includes(scope.toLowerCase()) ||
      (scope === 'Ecom Websites' && normalized.includes('ecom')),
  );
  return matched.length > 0 ? matched : ['Brand Identity', 'Packaging Design'];
}

function deriveInitialBrief(topic) {
  if (!topic) return '';
  const normalized = topic.toLowerCase();
  const isPureService = SCOPE_OPTIONS.some(
    (scope) => scope.toLowerCase() === normalized,
  );
  return isPureService ? '' : `Interested in a similar direction to ${topic}.`;
}

function ContactModalDialog({ onClose, defaultTopic = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const titleId = useId();
  const descId = useId();
  const nameId = useId();
  const emailId = useId();
  const brandId = useId();
  const briefId = useId();

  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const [selectedScopes, setSelectedScopes] = useState(() =>
    deriveInitialScopes(defaultTopic),
  );
  const [selectedBudget, setSelectedBudget] = useState('$50k–$90k');
  const [formValues, setFormValues] = useState(() => ({
    name: '',
    email: '',
    brand: '',
    brief: deriveInitialBrief(defaultTopic),
  }));
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  // Body scroll lock, Escape dismiss, focus trap & restoration
  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocusRef.current instanceof HTMLElement) {
        requestAnimationFrame(() => {
          previousFocusRef.current?.focus();
        });
      }
    };
  }, [onClose]);

  const springTransition = prefersReducedMotion
    ? { duration: 0.15 }
    : { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 };

  const toggleScope = (scope) => {
    setSelectedScopes((prev) => {
      const exists = prev.includes(scope);
      if (exists && prev.length === 1) {
        return prev;
      }
      return exists ? prev.filter((item) => item !== scope) : [...prev, scope];
    });
  };

  const validateForm = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Enter your name so we know who to address.';
    }
    const trimmedEmail = values.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Enter a work email address for our reply.';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Use a valid email format (name@company.com).';
    }
    if (values.brief.trim().length < 12) {
      nextErrors.brief =
        'Share at least a brief sentence on your launch window or SKU scope.';
    }
    return nextErrors;
  };

  const handleFieldChange = (field) => (event) => {
    const nextValues = { ...formValues, [field]: event.target.value };
    setFormValues(nextValues);
    if (errors[field]) {
      const updatedErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: updatedErrors[field] }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData({
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      brand: formValues.brand.trim() || 'Independent Venture',
      scopes: selectedScopes,
      budget: selectedBudget,
      topic: defaultTopic,
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormValues({ name: '', email: '', brand: '', brief: '' });
    setErrors({});
  };

  return (
    <motion.div
      key="contact-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={prefersReducedMotion ? { duration: 0.15 } : { duration: 0.22 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-forest/75 p-4 backdrop-blur-md sm:p-6"
    >
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        initial={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 22, scale: 0.97 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 14, scale: 0.98 }
        }
        transition={springTransition}
        className="relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-ink/15 bg-paper text-ink shadow-[0_32px_72px_-20px_rgba(17,21,6,0.65)]"
      >
        {/* Header bar */}
        <div className="flex items-start justify-between gap-4 border-b border-ink/12 bg-bone px-6 py-4 sm:px-8 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
              <span>NEW PROJECT BRIEF</span>
              {defaultTopic && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="rounded-full bg-claret/12 px-3 py-1 font-mono text-xs font-medium text-claret">
                    Topic: {defaultTopic}
                  </span>
                </>
              )}
            </div>
            <h2
              id={titleId}
              className="mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl"
            >
              Start a{' '}
              <span className="font-serif font-normal italic">Conversation</span>
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project inquiry dialog"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-paper text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[calc(100vh-10rem)] overflow-y-auto p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {!submittedData ? (
              <motion.form
                key="inquiry-form"
                onSubmit={handleSubmit}
                noValidate
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8 }
                }
                transition={springTransition}
                className="space-y-6"
              >
                <p id={descId} className="text-sm leading-relaxed text-ink-muted">
                  Select the disciplines you need and share a quick note on your
                  timeline. A studio partner replies within one business day.
                </p>

                {/* Scope chips */}
                <fieldset>
                  <legend className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink">
                    Project Scope (select one or more)
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {SCOPE_OPTIONS.map((scope) => {
                      const active = selectedScopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleScope(scope)}
                          className={cn(
                            'h-11 cursor-pointer rounded-full border px-4 text-xs font-medium transition-colors duration-200 sm:text-sm',
                            active
                              ? 'border-oxblood bg-oxblood text-paper'
                              : 'border-ink/16 bg-bone/70 text-ink hover:border-ink/40',
                          )}
                        >
                          {scope}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Budget selector */}
                <fieldset>
                  <legend className="mb-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink">
                    Estimated Investment
                  </legend>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {BUDGET_OPTIONS.map((budget) => {
                      const active = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedBudget(budget)}
                          className={cn(
                            'h-11 cursor-pointer rounded-xl border px-3 font-mono text-xs tabular-nums transition-colors duration-200',
                            active
                              ? 'border-claret bg-claret/10 font-semibold text-claret'
                              : 'border-ink/14 bg-bone/60 text-ink-muted hover:border-ink/35 hover:text-ink',
                          )}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Input grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label
                      htmlFor={nameId}
                      className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                    >
                      Your Name <span className="text-claret">*</span>
                    </label>
                    <input
                      id={nameId}
                      type="text"
                      autoComplete="name"
                      value={formValues.name}
                      onChange={handleFieldChange('name')}
                      placeholder="Clara Lindqvist"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? `${nameId}-error` : undefined
                      }
                      className={cn(
                        'h-12 w-full rounded-xl border bg-bone/50 px-3.5 text-sm text-ink placeholder:text-ink-muted/70',
                        'transition-colors duration-200',
                        errors.name
                          ? 'border-claret bg-claret/5'
                          : 'border-ink/18 hover:border-ink/35',
                      )}
                    />
                    {errors.name && (
                      <p
                        id={`${nameId}-error`}
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-claret"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor={emailId}
                      className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                    >
                      Work Email <span className="text-claret">*</span>
                    </label>
                    <input
                      id={emailId}
                      type="email"
                      autoComplete="email"
                      value={formValues.email}
                      onChange={handleFieldChange('email')}
                      placeholder="clara@brand.co"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? `${emailId}-error` : undefined
                      }
                      className={cn(
                        'h-12 w-full rounded-xl border bg-bone/50 px-3.5 text-sm text-ink placeholder:text-ink-muted/70',
                        'transition-colors duration-200',
                        errors.email
                          ? 'border-claret bg-claret/5'
                          : 'border-ink/18 hover:border-ink/35',
                      )}
                    />
                    {errors.email && (
                      <p
                        id={`${emailId}-error`}
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-claret"
                      >
                        <AlertCircle
                          className="h-3.5 w-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={brandId}
                    className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                  >
                    Brand / Company
                  </label>
                  <input
                    id={brandId}
                    type="text"
                    autoComplete="organization"
                    value={formValues.brand}
                    onChange={handleFieldChange('brand')}
                    placeholder="SOLA Botanicals"
                    className="h-12 w-full rounded-xl border border-ink/18 bg-bone/50 px-3.5 text-sm text-ink placeholder:text-ink-muted/70 transition-colors duration-200 hover:border-ink/35"
                  />
                </div>

                <div>
                  <label
                    htmlFor={briefId}
                    className="mb-1.5 block font-mono text-xs font-medium uppercase tracking-wider text-ink"
                  >
                    Project Brief &amp; Launch Window{' '}
                    <span className="text-claret">*</span>
                  </label>
                  <textarea
                    id={briefId}
                    rows={3}
                    value={formValues.brief}
                    onChange={handleFieldChange('brief')}
                    placeholder="Tell us about your SKUs, retail targets, or Shopify Plus timeline..."
                    aria-invalid={Boolean(errors.brief)}
                    aria-describedby={
                      errors.brief ? `${briefId}-error` : undefined
                    }
                    className={cn(
                      'w-full rounded-xl border bg-bone/50 p-3.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted/70',
                      'transition-colors duration-200',
                      errors.brief
                        ? 'border-claret bg-claret/5'
                        : 'border-ink/18 hover:border-ink/35',
                    )}
                  />
                  {errors.brief && (
                    <p
                      id={`${briefId}-error`}
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-claret"
                    >
                      <AlertCircle
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.brief}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-ink/12 pt-5 sm:flex-row sm:items-center">
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-mono text-xs text-ink-muted underline underline-offset-4 transition-colors duration-200 hover:text-ink"
                  >
                    Direct: {STUDIO_INFO.email}
                  </a>

                  <MagneticButton
                    type="submit"
                    className="h-12 rounded-full bg-oxblood px-7 text-sm font-semibold text-paper hover:bg-claret"
                  >
                    <span>Send Studio Brief</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="inquiry-confirmed"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 14, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -8 }
                }
                transition={springTransition}
                aria-live="polite"
                className="py-4"
              >
                <div className="flex items-center gap-3 text-moss">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Brief Logged (Simulated Confirmation)
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink">
                  Thank you, {submittedData.name}.
                </h3>
                <p
                  id={descId}
                  className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base"
                >
                  Your brief summary for{' '}
                  <span className="font-medium text-ink">
                    {submittedData.brand}
                  </span>{' '}
                  is ready. In production, a FORMA partner in New York or
                  Copenhagen responds to{' '}
                  <span className="font-medium text-ink">
                    {submittedData.email}
                  </span>{' '}
                  within one business day.
                </p>

                <dl className="mt-6 divide-y divide-ink/10 rounded-xl border border-ink/12 bg-bone px-5 py-2 text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-mono text-xs text-ink-muted">SCOPES</dt>
                    <dd className="text-right font-medium text-ink">
                      {submittedData.scopes.join(', ')}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="font-mono text-xs text-ink-muted">
                      INVESTMENT
                    </dt>
                    <dd className="font-mono font-medium tabular-nums text-ink">
                      {submittedData.budget}
                    </dd>
                  </div>
                  {submittedData.topic && (
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="font-mono text-xs text-ink-muted">
                        REFERENCE
                      </dt>
                      <dd className="font-medium text-claret">
                        {submittedData.topic}
                      </dd>
                    </div>
                  )}
                </dl>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-ink/16 px-4 text-xs font-medium text-ink transition-colors duration-200 hover:bg-ink/6"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit or send another</span>
                  </button>

                  <MagneticButton
                    onClick={onClose}
                    className="h-12 rounded-full bg-oxblood px-7 text-sm font-semibold text-paper hover:bg-claret"
                  >
                    <span>Return to Studio</span>
                  </MagneticButton>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ContactModal({ isOpen, onClose, defaultTopic = '' }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <ContactModalDialog
          key={defaultTopic || 'default'}
          onClose={onClose}
          defaultTopic={defaultTopic}
        />
      )}
    </AnimatePresence>
  );
}
