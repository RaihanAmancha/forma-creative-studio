import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { MagneticButton } from './ui/MagneticButton';

function BottleVisual({ study, compact }) {
  const { bg, fg, accent, secondary } = study.palette;

  return (
    <svg
      viewBox="0 0 440 320"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full select-none"
      role="img"
      aria-label={`${study.client} apothecary bottle packaging design`}
    >
      <defs>
        <linearGradient id={`bottle-glass-${study.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#111506" />
          <stop offset="28%" stopColor="#242718" />
          <stop offset="55%" stopColor="#323522" />
          <stop offset="82%" stopColor="#42462D" />
          <stop offset="100%" stopColor="#111506" />
        </linearGradient>
        <linearGradient id={`bottle-sheen-${study.id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F3F2E8" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#F3F2E8" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {/* Architectural backdrop */}
      <rect width="440" height="320" fill={bg} />
      <circle cx="330" cy="78" r="108" fill={secondary} fillOpacity="0.08" />
      <line x1="28" y1="286" x2="412" y2="286" stroke={fg} strokeOpacity="0.18" strokeWidth="1" />

      {/* Ground shadow */}
      <ellipse cx="220" cy="286" rx="78" ry="11" fill="#111506" fillOpacity="0.52" />

      {/* Secondary shadow bottle silhouette for shelf depth */}
      {!compact && (
        <g opacity="0.32" transform="translate(88, 18) scale(0.86)">
          <rect x="196" y="42" width="48" height="44" rx="4" fill="#111506" />
          <path
            d="M196 86 C196 106 164 114 164 138 L164 268 C164 276 170 282 178 282 L262 282 C270 282 276 276 276 268 L276 138 C276 114 244 106 244 86 Z"
            fill="#111506"
          />
        </g>
      )}

      {/* Main fluted apothecary bottle */}
      <g>
        {/* Wooden / claret wax stopper cap */}
        <rect x="197" y="24" width="46" height="18" rx="3" fill="#570F1D" />
        <rect x="197" y="38" width="46" height="4" fill="#111506" fillOpacity="0.24" />

        {/* Bottle neck */}
        <rect x="200" y="42" width="40" height="48" fill={`url(#bottle-glass-${study.id})`} />
        {/* Claret tax-strip neck seal */}
        <rect x="199" y="54" width="42" height="15" fill="#570F1D" />
        <line x1="205" y1="61.5" x2="235" y2="61.5" stroke="#F3F2E8" strokeOpacity="0.72" strokeWidth="1" />

        {/* Fluted neck collar */}
        <rect x="196" y="83" width="48" height="7" rx="3" fill="#ECECE0" fillOpacity="0.28" />

        {/* Bottle body */}
        <path
          d="M200 90 C200 112 162 120 162 148 L162 268 C162 278 170 285 180 285 L260 285 C270 285 278 278 278 268 L278 148 C278 120 240 112 240 90 Z"
          fill={`url(#bottle-glass-${study.id})`}
          stroke={fg}
          strokeOpacity="0.16"
          strokeWidth="1"
        />

        {/* Glass fluting ribs */}
        <line x1="176" y1="126" x2="176" y2="274" stroke={`url(#bottle-sheen-${study.id})`} strokeWidth="4" />
        <line x1="264" y1="126" x2="264" y2="274" stroke="#111506" strokeOpacity="0.34" strokeWidth="3" />

        {/* Estate cotton wrap label */}
        <rect x="166" y="148" width="108" height="114" rx="2" fill="#ECECE0" />
        <rect x="171" y="153" width="98" height="104" fill="none" stroke="#111506" strokeOpacity="0.18" strokeWidth="0.8" />

        {/* Botanical crest mark */}
        <circle cx="220" cy="173" r="11" fill="none" stroke={accent} strokeWidth="1.2" />
        <path d="M220 165 L220 181 M214 173 C217 169 223 169 226 173" stroke="#323522" strokeWidth="1.2" fill="none" />

        {/* Brand wordmark */}
        <text
          x="220"
          y="204"
          textAnchor="middle"
          fill="#111506"
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="-0.03em"
        >
          SOLA
        </text>
        <text
          x="220"
          y="218"
          textAnchor="middle"
          fill="#323522"
          fontFamily="Instrument Serif, serif"
          fontStyle="italic"
          fontSize="11"
        >
          Bitter Aperitivo
        </text>

        {/* Accent batch band */}
        <rect x="176" y="229" width="88" height="17" fill="#570F1D" />
        <text
          x="220"
          y="241"
          textAnchor="middle"
          fill="#F3F2E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
          letterSpacing="0.08em"
        >
          ZERO-PROOF · 750ML
        </text>
      </g>

      {/* Spec callout lines */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="9" fill={fg} fillOpacity="0.72">
        <line x1="286" y1="62" x2="342" y2="62" stroke={fg} strokeOpacity="0.35" strokeDasharray="2 2" />
        <text x="348" y="65">TAX SEAL</text>
        <line x1="280" y1="205" x2="342" y2="205" stroke={fg} strokeOpacity="0.35" strokeDasharray="2 2" />
        <text x="348" y="208">90LB COTTON</text>
      </g>
    </svg>
  );
}

function PouchVisual({ study }) {
  const { bg, fg } = study.palette;

  return (
    <svg
      viewBox="0 0 440 320"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full select-none"
      role="img"
      aria-label={`${study.client} kraft barrier pouch packaging design`}
    >
      <defs>
        <linearGradient id={`kraft-${study.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D8D6BE" />
          <stop offset="55%" stopColor="#C7C4A8" />
          <stop offset="100%" stopColor="#B2AF90" />
        </linearGradient>
      </defs>

      <rect width="440" height="320" fill={bg} />
      {/* Subtle blueprint grid */}
      <path
        d="M40 0 V320 M140 0 V320 M240 0 V320 M340 0 V320 M0 80 H440 M0 160 H440 M0 240 H440"
        stroke={fg}
        strokeOpacity="0.06"
        strokeWidth="1"
      />

      {/* Base shadow */}
      <ellipse cx="220" cy="285" rx="92" ry="12" fill={fg} fillOpacity="0.14" />

      {/* Stand-up kraft pouch */}
      <path
        d="M142 38 L298 38 L308 264 C308 275 298 282 286 282 L154 282 C142 282 132 275 132 264 Z"
        fill={`url(#kraft-${study.id})`}
        stroke={fg}
        strokeOpacity="0.2"
        strokeWidth="1.2"
      />
      {/* Heat-seal zip & tear notches */}
      <line x1="141" y1="62" x2="299" y2="62" stroke={fg} strokeOpacity="0.22" strokeWidth="1" />
      <line x1="141" y1="67" x2="299" y2="67" stroke={fg} strokeOpacity="0.12" strokeDasharray="4 3" strokeWidth="1" />
      <polygon points="141,49 147,52 141,55" fill={fg} fillOpacity="0.35" />
      <polygon points="299,49 293,52 299,55" fill={fg} fillOpacity="0.35" />

      {/* Bottom gusset fold */}
      <path d="M135 262 Q220 274 305 262" fill="none" stroke={fg} strokeOpacity="0.22" strokeWidth="1" />

      {/* Swiss pantry front label card */}
      <rect x="154" y="84" width="132" height="162" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.18" strokeWidth="1" />
      <rect x="154" y="84" width="132" height="22" fill="#570F1D" />

      <text
        x="164"
        y="99"
        fill="#F3F2E8"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
        fontWeight="600"
      >
        BATCH NO. 014
      </text>
      <text
        x="276"
        y="99"
        textAnchor="end"
        fill="#F3F2E8"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
      >
        400G
      </text>

      <text
        x="164"
        y="138"
        fill="#111506"
        fontFamily="Syne, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-0.04em"
      >
        KŌJI
      </text>
      <text
        x="164"
        y="156"
        fill="#323522"
        fontFamily="Instrument Serif, serif"
        fontStyle="italic"
        fontSize="14"
      >
        Aged Red Miso
      </text>

      <line x1="164" y1="168" x2="276" y2="168" stroke="#111506" strokeOpacity="0.18" strokeWidth="1" />

      {/* Umami intensity scale */}
      <text
        x="164"
        y="184"
        fill="#111506"
        fillOpacity="0.72"
        fontFamily="JetBrains Mono, monospace"
        fontSize="7.5"
      >
        FERMENTATION DEPTH
      </text>
      <rect x="164" y="191" width="24" height="7" fill="#323522" />
      <rect x="191" y="191" width="24" height="7" fill="#323522" />
      <rect x="218" y="191" width="24" height="7" fill="#6F2B34" />
      <rect x="245" y="191" width="24" height="7" fill="#111506" fillOpacity="0.14" />

      {/* Pantry barcode / seal footer */}
      <rect x="164" y="214" width="38" height="20" fill="#111506" fillOpacity="0.08" />
      <text
        x="183"
        y="227"
        textAnchor="middle"
        fill="#111506"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8"
      >
        18 MO
      </text>
      <text
        x="276"
        y="227"
        textAnchor="end"
        fill="#111506"
        fillOpacity="0.78"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8"
      >
        KYOTO / NY
      </text>
    </svg>
  );
}

function TinVisual({ study }) {
  const { bg, fg, secondary } = study.palette;

  return (
    <svg
      viewBox="0 0 440 320"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full select-none"
      role="img"
      aria-label={`${study.client} anodized aluminum tin and stick pack system`}
    >
      <defs>
        <linearGradient id={`tin-metal-${study.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9C9C8A" />
          <stop offset="22%" stopColor="#DFDFD2" />
          <stop offset="52%" stopColor="#B5B5A3" />
          <stop offset="78%" stopColor="#ECECE0" />
          <stop offset="100%" stopColor="#7A7A6A" />
        </linearGradient>
        <linearGradient id={`tin-lid-${study.id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#242718" />
          <stop offset="32%" stopColor="#323522" />
          <stop offset="68%" stopColor="#1C2010" />
          <stop offset="100%" stopColor="#111506" />
        </linearGradient>
      </defs>

      <rect width="440" height="320" fill={bg} />

      {/* Technical calibration ticks */}
      <line x1="36" y1="40" x2="36" y2="280" stroke={fg} strokeOpacity="0.16" strokeWidth="1" />
      {[60, 100, 140, 180, 220, 260].map((yPos) => (
        <line
          key={yPos}
          x1="36"
          y1={yPos}
          x2={yPos % 80 === 20 ? 48 : 42}
          y2={yPos}
          stroke={fg}
          strokeOpacity="0.28"
          strokeWidth="1"
        />
      ))}

      {/* Shadow */}
      <ellipse cx="195" cy="274" rx="76" ry="12" fill="#111506" fillOpacity="0.65" />
      <ellipse cx="322" cy="276" rx="34" ry="8" fill="#111506" fillOpacity="0.55" />

      {/* Anodized starter tin */}
      <g>
        <rect
          x="128"
          y="78"
          width="134"
          height="190"
          rx="12"
          fill={`url(#tin-metal-${study.id})`}
        />
        {/* Friction-fit anodized lid */}
        <rect
          x="124"
          y="58"
          width="142"
          height="30"
          rx="6"
          fill={`url(#tin-lid-${study.id})`}
        />
        <line x1="124" y1="88" x2="266" y2="88" stroke="#6F2B34" strokeWidth="2" />

        {/* Precision dosage markings on tin */}
        <text
          x="146"
          y="134"
          fill="#111506"
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="26"
          letterSpacing="-0.04em"
        >
          VÉLO
        </text>
        <text
          x="146"
          y="150"
          fill="#323522"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
        >
          ELECTROLYTE · 30X
        </text>

        {/* Mineral dosage grid */}
        <line x1="146" y1="166" x2="244" y2="166" stroke="#111506" strokeOpacity="0.24" strokeWidth="1" />
        <text x="146" y="184" fill="#111506" fontFamily="JetBrains Mono, monospace" fontSize="8">
          NA+ 500MG
        </text>
        <text x="146" y="198" fill="#111506" fontFamily="JetBrains Mono, monospace" fontSize="8">
          K+  200MG
        </text>
        <text x="146" y="212" fill="#111506" fontFamily="JetBrains Mono, monospace" fontSize="8">
          MG  060MG
        </text>
        <rect x="146" y="228" width="98" height="16" rx="2" fill="#111506" />
        <text
          x="195"
          y="239"
          textAnchor="middle"
          fill="#F3F2E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
        >
          REFILL SYSTEM 01
        </text>
      </g>

      {/* Companion pocket stick pack */}
      <g transform="translate(298, 128) rotate(6)">
        <rect x="0" y="0" width="44" height="142" rx="4" fill="#340A0E" stroke={secondary} strokeOpacity="0.45" strokeWidth="1" />
        <rect x="0" y="0" width="44" height="16" rx="3" fill="#6F2B34" />
        <text
          x="22"
          y="11"
          textAnchor="middle"
          fill="#F3F2E8"
          fontFamily="JetBrains Mono, monospace"
          fontSize="6.5"
        >
          1 DOSE
        </text>
        <text
          x="22"
          y="82"
          textAnchor="middle"
          fill="#F3F2E8"
          fontFamily="Syne, sans-serif"
          fontWeight="700"
          fontSize="11"
          transform="rotate(-90 22 82)"
        >
          VÉLO STICK
        </text>
      </g>
    </svg>
  );
}

function WebVisual({ study }) {
  const { bg, fg } = study.palette;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-5 sm:p-7 select-none"
      style={{ backgroundColor: bg, color: fg }}
      role="img"
      aria-label={`${study.client} editorial ecommerce storefront layout`}
    >
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(243,242,232,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,242,232,0.12) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Editorial PDP lookbook frame (no browser chrome dots) */}
      <div className="relative grid w-full max-w-[390px] grid-cols-12 overflow-hidden rounded-xl border border-ink/15 bg-paper shadow-[0_24px_48px_-22px_rgba(17,21,6,0.42)]">
        {/* Top editorial store bar */}
        <div className="col-span-12 flex items-center justify-between border-b border-ink/12 px-4 py-2.5">
          <span className="font-display text-xs font-extrabold tracking-tight text-ink">
            MERE
          </span>
          <div className="flex items-center gap-3 font-mono text-[10px] text-ink-muted">
            <span>RITUAL</span>
            <span>REFILLS</span>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-medium text-paper"
              style={{ backgroundColor: '#570F1D' }}
            >
              BAG (2)
            </span>
          </div>
        </div>

        {/* Left tactile ceramic vessel stage */}
        <div
          className="col-span-5 flex min-w-0 flex-col items-center justify-center border-r border-ink/12 p-4"
          style={{ backgroundColor: '#E1E1D1' }}
        >
          <svg
            viewBox="0 0 110 140"
            preserveAspectRatio="xMidYMid meet"
            className="aspect-[3/4] w-20"
            aria-hidden="true"
          >
            <ellipse cx="55" cy="126" rx="30" ry="6" fill="#111506" fillOpacity="0.16" />
            <rect x="44" y="20" width="22" height="12" rx="2" fill="#323522" />
            <rect x="31" y="34" width="48" height="86" rx="14" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.18" />
            <rect x="37" y="58" width="36" height="36" fill="none" stroke="#111506" strokeOpacity="0.22" strokeWidth="0.8" />
            <text
              x="55"
              y="76"
              textAnchor="middle"
              fill="#111506"
              fontFamily="Syne, sans-serif"
              fontWeight="700"
              fontSize="8"
            >
              MERE
            </text>
            <text
              x="55"
              y="87"
              textAnchor="middle"
              fill="#323522"
              fontFamily="JetBrains Mono, monospace"
              fontSize="5.5"
            >
              NO. 04
            </text>
          </svg>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="size-3 rounded-full border border-ink/20 bg-paper" />
            <span className="size-3 rounded-full border border-ink/20" style={{ backgroundColor: '#81815D' }} />
            <span className="size-3 rounded-full border border-ink/20" style={{ backgroundColor: '#6F2B34' }} />
          </div>
        </div>

        {/* Right editorial PDP detail */}
        <div className="col-span-7 flex min-w-0 flex-col justify-between gap-3 p-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] text-ink-muted">
              REFILLABLE BARRIER SERUM
            </span>
            <p className="font-serif text-lg leading-tight italic text-ink">
              Alabaster Vessel + Pod
            </p>
            <p className="font-mono text-xs font-semibold text-ink">$78.00</p>
          </div>

          <div className="flex flex-col gap-1.5 border-t border-ink/10 pt-2.5">
            <div className="flex items-center justify-between font-mono text-[10px] text-ink-muted">
              <span>CADENCE</span>
              <span className="text-ink">EVERY 60 DAYS</span>
            </div>
            <div
              className="flex items-center justify-between rounded-full px-3 py-1.5 font-mono text-[10px] font-medium text-paper"
              style={{ backgroundColor: '#570F1D' }}
            >
              <span>ADD RITUAL SET</span>
              <span>+</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyVisual({ study, variant = 'card' }) {
  const compact = variant === 'card';

  return (
    <div
      className="h-full w-full overflow-hidden"
      style={{ backgroundColor: study.palette.bg }}
    >
      {study.visualType === 'bottle' ? (
        <BottleVisual study={study} compact={compact} />
      ) : study.visualType === 'pouch' ? (
        <PouchVisual study={study} />
      ) : study.visualType === 'tin' ? (
        <TinVisual study={study} />
      ) : (
        <WebVisual study={study} />
      )}
    </div>
  );
}

export function CaseStudyModal({ study, onClose, onInquire }) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!study) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusFrame = requestAnimationFrame(() => {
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
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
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
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);

      const returnTarget = previousFocusRef.current;
      if (returnTarget && typeof returnTarget.focus === 'function') {
        requestAnimationFrame(() => {
          returnTarget.focus();
        });
      }
    };
  }, [study, onClose]);

  const handleInquireClick = () => {
    if (!study) return;
    const clientName = study.client;
    onClose();
    if (typeof onInquire === 'function') {
      onInquire(clientName);
    }
  };

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.12 }
              : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
          }
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-forest/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            key={study.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-modal-title"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.12 }
                : { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 }
            }
            className={cn(
              'relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl',
              'border border-ink/15 bg-bone/95 text-ink shadow-[0_32px_90px_-24px_rgba(17,21,6,0.58)] backdrop-blur-2xl',
            )}
          >
            {/* Top sticky liquid-glass bar */}
            <div className="glass-light flex shrink-0 items-center justify-between gap-4 border-b border-ink/12 px-6 py-4 sm:px-8 sm:py-5">
              <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono text-xs font-semibold text-claret">
                  ({study.index})
                </span>
                <span className="truncate font-display text-sm font-bold tracking-tight text-ink sm:text-base">
                  {study.client}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  {study.year}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-ink/15 bg-bone px-4 text-sm font-medium text-ink transition-colors duration-200 hover:border-oxblood hover:bg-oxblood hover:text-paper"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>

            {/* Scrollable case study body */}
            <div className="overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Visual stage */}
                <div className="min-w-0 lg:col-span-6">
                  <div
                    className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-ink/12"
                    style={{ backgroundColor: study.palette.bg }}
                  >
                    <CaseStudyVisual study={study} variant="modal" />
                  </div>

                  {/* Disciplines */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-ink/14 bg-bone-soft px-3 py-1 font-mono text-xs text-ink-muted"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Editorial brief */}
                <div className="flex min-w-0 flex-col justify-center gap-3 lg:col-span-6">
                  <h2
                    id="case-study-modal-title"
                    className="font-display text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-3xl"
                  >
                    {study.title}
                  </h2>
                  <p className="font-serif text-xl leading-snug italic text-ink-muted">
                    {study.tagline}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-ink">
                    {study.summary}
                  </p>
                </div>
              </div>

              {/* Measurable results (full-width strip) */}
              <div className="mt-6 grid grid-cols-1 gap-4 border-y border-ink/12 py-5 sm:grid-cols-3 sm:gap-6">
                {study.results.map((item) => (
                  <div key={item.label} className="flex min-w-0 flex-col gap-1">
                    <span className="tabular-nums font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                      {item.value}
                    </span>
                    <span className="font-mono text-[11px] leading-snug text-ink-muted">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Challenge, Solution & Deliverables */}
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="flex min-w-0 flex-col gap-2 md:col-span-4">
                  <h3 className="font-mono text-xs font-semibold text-claret">
                    The Challenge
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {study.challenge}
                  </p>
                </div>

                <div className="flex min-w-0 flex-col gap-2 md:col-span-4">
                  <h3 className="font-mono text-xs font-semibold text-moss">
                    The Solution
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {study.solution}
                  </p>
                </div>

                <div className="flex min-w-0 flex-col gap-3 md:col-span-4">
                  <h3 className="font-mono text-xs font-semibold text-ink">
                    Deliverables
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {study.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex min-w-0 items-center gap-2.5 text-sm text-ink"
                      >
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ink/8 text-claret">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Inquiry Bar */}
              <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-ink/12 bg-bone-soft/80 p-5 sm:flex-row sm:items-center sm:p-6">
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="font-display text-lg font-bold tracking-tight text-ink">
                    Building in {study.category.toLowerCase()}?
                  </span>
                  <span className="text-sm text-ink-muted">
                    Share your launch window and SKU roadmap with our directors.
                  </span>
                </div>

                <MagneticButton
                  onClick={handleInquireClick}
                  className="h-12 shrink-0 rounded-full bg-oxblood px-6 text-sm font-semibold text-paper hover:bg-claret"
                >
                  <span>Inquire About {study.client} Scope</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
