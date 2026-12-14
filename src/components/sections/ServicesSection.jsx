import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Clock } from 'lucide-react';
import { SERVICES } from '../../data/studioData';
import { cn } from '../../lib/utils';
import { Marquee } from '../ui/Marquee';
import { RevealText } from '../ui/RevealText';

const DARK_BGS = new Set(['#340A0E', '#570F1D', '#6F2B34', '#111506', '#323522']);

/**
 * Renders bespoke tactile SVG/CSS artwork tailored to each service marquee specimen.
 */
function ServiceSpecimenGraphic({ item }) {
  const { id, palette } = item;
  const isDarkBg = DARK_BGS.has(palette.bg);
  const isLichenBg = palette.bg === '#81815D';
  const strokeMain = isLichenBg ? '#111506' : isDarkBg ? '#F3F2E8' : '#111506';
  const strokeAccent = isLichenBg ? '#340A0E' : isDarkBg ? '#81815D' : '#570F1D';

  if (id.startsWith('bi-')) {
    if (id === 'bi-1') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <line x1="16" y1="22" x2="224" y2="22" stroke={strokeMain} strokeOpacity="0.24" strokeDasharray="3 3" />
          <line x1="16" y1="74" x2="224" y2="74" stroke={strokeMain} strokeOpacity="0.24" strokeDasharray="3 3" />
          <line x1="94" y1="12" x2="94" y2="88" stroke={strokeAccent} strokeWidth="1" strokeOpacity="0.85" />
          <line x1="146" y1="12" x2="146" y2="88" stroke={strokeAccent} strokeWidth="1" strokeOpacity="0.85" />
          <text
            x="120"
            y="64"
            textAnchor="middle"
            fill={strokeMain}
            fontSize="36"
            fontWeight="800"
            fontFamily="Syne, sans-serif"
            letterSpacing="-1.5"
          >
            Aa Bb
          </text>
          <circle cx="94" cy="22" r="2.5" fill={strokeAccent} />
          <circle cx="146" cy="74" r="2.5" fill={strokeAccent} />
        </svg>
      );
    }

    if (id === 'bi-2') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <rect x="20" y="14" width="200" height="72" rx="6" fill="none" stroke={strokeMain} strokeOpacity="0.28" />
          <line x1="34" y1="34" x2="122" y2="34" stroke={strokeAccent} strokeWidth="2.5" />
          <line x1="34" y1="48" x2="196" y2="48" stroke={strokeMain} strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="34" y1="58" x2="178" y2="58" stroke={strokeMain} strokeOpacity="0.4" strokeWidth="1.5" />
          <line x1="34" y1="68" x2="142" y2="68" stroke={strokeMain} strokeOpacity="0.3" strokeWidth="1.5" />
          <text x="196" y="36" textAnchor="end" fill={strokeMain} fontSize="8" fontFamily="JetBrains Mono, monospace">
            01–03
          </text>
        </svg>
      );
    }

    if (id === 'bi-3') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <g transform="translate(26, 14)">
            <rect x="0" y="6" width="44" height="68" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.22" />
            <rect x="5" y="11" width="34" height="38" rx="2" fill="#340A0E" />
            <rect x="46" y="6" width="44" height="68" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.22" />
            <rect x="51" y="11" width="34" height="38" rx="2" fill="#570F1D" />
            <rect x="92" y="6" width="44" height="68" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.22" />
            <rect x="97" y="11" width="34" height="38" rx="2" fill="#323522" />
            <rect x="138" y="6" width="44" height="68" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.22" />
            <rect x="143" y="11" width="34" height="38" rx="2" fill="#81815D" />
          </g>
        </svg>
      );
    }

    if (id === 'bi-4') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {/* Studio camera viewfinder & lighting ratio */}
          <rect x="24" y="14" width="192" height="72" rx="4" fill="#F3F2E8" fillOpacity="0.94" />
          <path d="M40 28 H54 M40 28 V42" stroke="#111506" strokeWidth="1.5" fill="none" />
          <path d="M200 28 H186 M200 28 V42" stroke="#111506" strokeWidth="1.5" fill="none" />
          <path d="M40 72 H54 M40 72 V58" stroke="#111506" strokeWidth="1.5" fill="none" />
          <path d="M200 72 H186 M200 72 V58" stroke="#111506" strokeWidth="1.5" fill="none" />
          <circle cx="120" cy="50" r="18" fill="none" stroke="#323522" strokeWidth="1.2" />
          <circle cx="120" cy="50" r="6" fill="#570F1D" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <circle cx="70" cy="50" r="26" fill="none" stroke={strokeMain} strokeWidth="1.3" />
        <circle cx="70" cy="50" r="18" fill="none" stroke={strokeAccent} strokeWidth="1" strokeDasharray="2 2" />
        <path d="M70 36 V64 M56 50 H84" stroke={strokeMain} strokeWidth="1.2" />
        <rect x="126" y="26" width="84" height="48" rx="24" fill="none" stroke={strokeMain} strokeWidth="1.3" />
        <text x="168" y="54" textAnchor="middle" fill={strokeMain} fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          EST. 26
        </text>
      </svg>
    );
  }

  if (id.startsWith('pk-')) {
    if (id === 'pk-1') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {/* Unfolded carton CAD dieline */}
          <rect x="64" y="28" width="40" height="44" fill="none" stroke={strokeMain} strokeWidth="1.2" />
          <rect x="104" y="28" width="32" height="44" fill="none" stroke={strokeAccent} strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="136" y="28" width="40" height="44" fill="none" stroke={strokeMain} strokeWidth="1.2" />
          <rect x="64" y="14" width="40" height="14" fill="none" stroke={strokeAccent} strokeWidth="1" strokeDasharray="2 2" />
          <rect x="136" y="72" width="40" height="14" fill="none" stroke={strokeAccent} strokeWidth="1" strokeDasharray="2 2" />
          <path d="M48 28 H64 V72 H48 Z" fill="none" stroke={strokeMain} strokeOpacity="0.48" strokeDasharray="2 2" />
        </svg>
      );
    }

    if (id === 'pk-2') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <linearGradient id="lichen-foil" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ECECE0" />
              <stop offset="50%" stopColor="#81815D" />
              <stop offset="100%" stopColor="#E1E1D1" />
            </linearGradient>
          </defs>
          <rect x="44" y="18" width="152" height="64" rx="6" fill="none" stroke={strokeMain} strokeOpacity="0.32" />
          <circle cx="92" cy="50" r="20" fill="url(#lichen-foil)" />
          <circle cx="92" cy="50" r="14" fill="none" stroke="#111506" strokeWidth="1" />
          <rect x="124" y="38" width="56" height="24" rx="2" fill="url(#lichen-foil)" />
          <text x="152" y="53" textAnchor="middle" fill="#111506" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            220 FOIL
          </text>
        </svg>
      );
    }

    if (id === 'pk-3') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <path d="M50 30 H190 L182 76 H58 Z" fill="#ECECE0" stroke="#111506" strokeOpacity="0.28" />
          <line x1="60" y1="42" x2="180" y2="42" stroke="#323522" strokeWidth="1" />
          <text x="120" y="61" textAnchor="middle" fill="#111506" fontSize="13" fontWeight="800" fontFamily="Syne, sans-serif">
            ESTATE #8
          </text>
          <line x1="76" y1="68" x2="164" y2="68" stroke="#570F1D" strokeWidth="2" />
        </svg>
      );
    }

    if (id === 'pk-4') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <path d="M84 14 H156 L162 84 H78 Z" fill="#C7C4A8" stroke="#111506" strokeOpacity="0.32" />
          <line x1="82" y1="24" x2="158" y2="24" stroke="#111506" strokeOpacity="0.28" strokeDasharray="2 2" />
          <rect x="92" y="34" width="56" height="38" fill="#F3F2E8" stroke="#111506" />
          <rect x="92" y="34" width="56" height="10" fill="#323522" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="24" y="14" width="192" height="72" rx="4" fill="#F3F2E8" fillOpacity="0.95" />
        {[46, 72, 98, 124, 150, 176].map((x, idx) => (
          <rect
            key={x}
            x={x}
            y="28"
            width="18"
            height="42"
            rx="2"
            fill={idx === 2 || idx === 3 ? '#570F1D' : '#111506'}
            fillOpacity={idx === 2 || idx === 3 ? 1 : 0.22}
          />
        ))}
        <line x1="34" y1="72" x2="206" y2="72" stroke="#111506" strokeWidth="1.5" />
      </svg>
    );
  }

  if (id.startsWith('ec-')) {
    if (id === 'ec-1') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <rect x="26" y="14" width="188" height="72" rx="6" fill="#F3F2E8" fillOpacity="0.96" />
          <rect x="36" y="24" width="68" height="52" rx="3" fill="#E1E1D1" />
          <rect x="58" y="34" width="24" height="32" rx="4" fill="#323522" />
          <line x1="116" y1="30" x2="188" y2="30" stroke="#111506" strokeWidth="3" />
          <line x1="116" y1="42" x2="168" y2="42" stroke="#323522" strokeWidth="1.5" />
          <rect x="116" y="56" width="76" height="16" rx="8" fill="#570F1D" />
        </svg>
      );
    }

    if (id === 'ec-2') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          {[32, 92, 152].map((x, idx) => (
            <g key={x}>
              <rect
                x={x}
                y="18"
                width="52"
                height="64"
                rx="5"
                fill={idx === 1 ? '#F3F2E8' : 'none'}
                stroke={idx === 1 ? '#570F1D' : strokeMain}
                strokeOpacity={idx === 1 ? 1 : 0.38}
                strokeWidth={idx === 1 ? 1.5 : 1}
              />
              <circle
                cx={x + 26}
                cy="42"
                r="10"
                fill={idx === 1 ? '#570F1D' : strokeMain}
                fillOpacity={idx === 1 ? 1 : 0.22}
              />
              <line
                x1={x + 12}
                y1="66"
                x2={x + 40}
                y2="66"
                stroke={idx === 1 ? '#111506' : strokeMain}
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
      );
    }

    if (id === 'ec-3') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <rect x="28" y="14" width="184" height="72" rx="6" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.25" />
          <rect x="120" y="14" width="92" height="72" rx="4" fill="#111506" />
          <rect x="132" y="26" width="68" height="4" rx="2" fill="#323522" />
          <rect x="132" y="26" width="52" height="4" rx="2" fill="#81815D" />
          <rect x="132" y="40" width="68" height="16" rx="2" fill="#323522" />
          <rect x="132" y="64" width="68" height="12" rx="6" fill="#570F1D" />
        </svg>
      );
    }

    if (id === 'ec-4') {
      return (
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <rect x="28" y="14" width="66" height="72" rx="4" fill="#323522" />
          <rect x="102" y="14" width="52" height="42" rx="4" fill="#111506" />
          <rect x="102" y="62" width="52" height="24" rx="4" fill="#570F1D" />
          <rect x="162" y="24" width="50" height="62" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.24" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="24" y="14" width="192" height="72" rx="6" fill="#F3F2E8" fillOpacity="0.96" />
        <rect x="36" y="24" width="38" height="22" rx="3" fill="#340A0E" />
        <rect x="80" y="24" width="38" height="22" rx="3" fill="#570F1D" />
        <rect x="124" y="24" width="38" height="22" rx="3" fill="#323522" />
        <rect x="168" y="24" width="38" height="22" rx="3" fill="#81815D" stroke="#111506" strokeOpacity="0.2" />
        <rect x="36" y="54" width="170" height="20" rx="10" fill="none" stroke="#111506" strokeOpacity="0.32" />
      </svg>
    );
  }

  // bs-*: Brand Support
  if (id === 'bs-1') {
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {[56, 102, 148].map((x, idx) => (
          <g key={x}>
            <rect
              x={x}
              y="18"
              width="36"
              height="64"
              rx="4"
              fill={idx === 0 ? '#F3F2E8' : idx === 1 ? '#570F1D' : '#ECECE0'}
            />
            <rect x={x + 6} y="28" width="24" height="16" fill="#111506" fillOpacity="0.88" />
          </g>
        ))}
      </svg>
    );
  }

  if (id === 'bs-2') {
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="32" y="16" width="176" height="68" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.28" />
        <rect x="44" y="28" width="76" height="44" fill="#323522" />
        <line x1="132" y1="34" x2="192" y2="34" stroke="#111506" strokeWidth="2.5" />
        <line x1="132" y1="46" x2="184" y2="46" stroke="#323522" strokeWidth="1.4" />
        <line x1="132" y1="56" x2="174" y2="56" stroke="#323522" strokeWidth="1.4" />
        <rect x="132" y="64" width="34" height="8" fill="#570F1D" />
      </svg>
    );
  }

  if (id === 'bs-3') {
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        {/* Countertop POP display */}
        <path d="M74 22 H166 L176 82 H64 Z" fill="none" stroke={strokeMain} strokeWidth="1.3" />
        <rect x="86" y="16" width="68" height="24" rx="2" fill={strokeAccent} />
        <line x1="70" y1="62" x2="170" y2="62" stroke={strokeMain} strokeOpacity="0.48" />
        <rect x="86" y="46" width="14" height="16" fill={strokeMain} fillOpacity="0.72" />
        <rect x="113" y="46" width="14" height="16" fill={strokeMain} fillOpacity="0.72" />
        <rect x="140" y="46" width="14" height="16" fill={strokeMain} fillOpacity="0.72" />
      </svg>
    );
  }

  if (id === 'bs-4') {
    return (
      <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <rect x="34" y="16" width="62" height="68" rx="3" fill="#111506" />
        <rect x="108" y="16" width="98" height="32" rx="3" fill="#570F1D" />
        <rect x="108" y="54" width="98" height="30" rx="3" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.22" />
      </svg>
    );
  }

  // bs-5: Continuous CRO
  return (
    <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect x="24" y="14" width="192" height="72" rx="6" fill="#F3F2E8" fillOpacity="0.96" />
      <polyline
        points="42,68 78,58 114,62 152,40 194,26"
        fill="none"
        stroke="#111506"
        strokeWidth="2.2"
      />
      <circle cx="152" cy="40" r="4" fill="#570F1D" />
      <circle cx="194" cy="26" r="4" fill="#323522" />
    </svg>
  );
}

/**
 * Individual Marquee specimen card with verified contrast across all palette tokens.
 */
function ServiceMarqueeCard({ item }) {
  const isDarkBg = DARK_BGS.has(item.palette.bg);
  const isLichenBg = item.palette.bg === '#81815D';

  const cardTextColor = isLichenBg ? '#111506' : item.palette.fg;
  const mutedTextColor = isLichenBg
    ? '#111506'
    : isDarkBg
      ? 'rgba(243, 242, 232, 0.84)'
      : '#323522';

  const badgeClass = isLichenBg
    ? 'bg-forest text-paper'
    : isDarkBg
      ? 'bg-paper/12 text-paper border border-paper/18'
      : 'bg-ink/8 text-ink border border-ink/14';

  const dividerColor = isLichenBg
    ? 'rgba(17, 21, 6, 0.22)'
    : isDarkBg
      ? 'rgba(243, 242, 232, 0.16)'
      : 'rgba(17, 21, 6, 0.14)';

  return (
    <article
      style={{ backgroundColor: item.palette.bg, color: cardTextColor }}
      className={cn(
        'flex w-[280px] shrink-0 flex-col justify-between rounded-2xl border p-4 sm:w-[320px] sm:p-5',
        isDarkBg ? 'border-paper/14' : 'border-ink/14',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium',
            badgeClass,
          )}
        >
          {item.tag}
        </span>
        <span
          className="font-mono text-[11px] font-medium"
          style={{ color: mutedTextColor }}
        >
          {item.format}
        </span>
      </div>

      <div className="my-3 flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl bg-black/[0.04] p-3">
        <ServiceSpecimenGraphic item={item} />
      </div>

      <div className="border-t pt-3" style={{ borderColor: dividerColor }}>
        <h4 className="font-display text-base font-bold tracking-[-0.02em]">
          {item.title}
        </h4>
        <p
          className="mt-1 text-xs leading-snug sm:text-sm"
          style={{ color: mutedTextColor }}
        >
          {item.subtitle}
        </p>
        <p
          className="mt-2.5 font-mono text-[11px] font-semibold uppercase tracking-wide"
          style={{ color: cardTextColor }}
        >
          {item.specs}
        </p>
      </div>
    </article>
  );
}

/**
 * Single numbered editorial service discipline block with GPU-only deliverables toggle & marquee.
 */
function ServiceDisciplineBlock({ service, index, onOpenContact }) {
  const [isExpanded, setIsExpanded] = useState(index === 0);
  const prefersReducedMotion = useReducedMotion();
  const panelId = `service-deliverables-${service.id}`;

  const handleToggle = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleScopeClick = () => {
    if (typeof onOpenContact === 'function') {
      onOpenContact(service.title);
    }
  };

  return (
    <article
      aria-labelledby={`service-title-${service.id}`}
      className="border-t border-ink/14 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Index + Title + Turnaround Badge */}
          <div className="min-w-0 lg:col-span-5">
            <RevealText className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm font-semibold text-claret tabular-nums">
                ({service.index})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/16 bg-bone-soft px-3 py-1 font-mono text-xs font-medium text-ink">
                <Clock className="h-3.5 w-3.5 text-claret" aria-hidden="true" />
                <span>{service.turnaround}</span>
              </span>
            </RevealText>

            <RevealText delay={0.06}>
              <h3
                id={`service-title-${service.id}`}
                className="mt-4 font-display text-3xl font-extrabold tracking-[-0.03em] text-ink sm:text-4xl lg:text-5xl"
              >
                {service.title}
              </h3>
            </RevealText>
          </div>

          {/* Right Column: Editorial Copy + Interactive Deliverables Toggle */}
          <div className="min-w-0 lg:col-span-7">
            <RevealText delay={0.1}>
              <p className="text-lg font-medium leading-snug text-ink sm:text-xl lg:text-2xl">
                {service.summary}
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
                {service.description}
              </p>
            </RevealText>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleToggle}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                className={cn(
                  'inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-200',
                  isExpanded
                    ? 'border-oxblood bg-oxblood text-paper'
                    : 'border-ink/20 bg-bone-soft text-ink hover:border-ink/40 hover:bg-ink/6',
                )}
              >
                <span>
                  {isExpanded
                    ? 'Hide Deliverables'
                    : `Inspect Deliverables (${service.deliverables.length})`}
                </span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform duration-200',
                    isExpanded && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={handleScopeClick}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full px-5 text-sm font-semibold text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:text-claret hover:decoration-claret"
              >
                <span>Scope {service.title}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Structured Deliverables List (GPU-only opacity + transform entrance, zero height/padding animation) */}
            {isExpanded && (
              <motion.div
                id={panelId}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 rounded-2xl border border-ink/12 bg-bone-soft/75 p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between border-b border-ink/12 pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                    Core Deliverables
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                    {service.deliverables.length} WORKSTREAMS
                  </span>
                </div>

                <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  {service.deliverables.map((deliverable, dIdx) => (
                    <li
                      key={deliverable}
                      className="flex min-w-0 items-start gap-2.5 text-sm font-medium text-ink sm:text-base"
                    >
                      <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/8 text-claret">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 leading-snug">
                        <span className="mr-1.5 font-mono text-xs text-ink-muted tabular-nums">
                          {String(dIdx + 1).padStart(2, '0')}
                        </span>
                        {deliverable}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Full-bleed Horizontal Visual Marquee Rail */}
      <div className="mt-10 sm:mt-12">
        <Marquee
          reverse={index % 2 === 1}
          pauseOnHover
          duration={38 + index * 4}
          gap="1.25rem"
        >
          {service.marqueeItems.map((item) => (
            <ServiceMarqueeCard key={item.id} item={item} />
          ))}
        </Marquee>
      </div>
    </article>
  );
}

export function ServicesSection({ onOpenContact }) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip bg-bone py-20 text-ink lg:py-28"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 pb-12 lg:px-10 lg:pb-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealText className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              Disciplines &amp; Capabilities
            </p>
            <h2
              id="services-heading"
              className="mt-3 max-w-3xl text-balance font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl lg:text-6xl"
            >
              Four integrated practices,{' '}
              <span className="font-serif font-normal italic text-claret">
                one studio team.
              </span>
            </h2>
          </RevealText>

          <RevealText delay={0.12} className="min-w-0">
            <p className="max-w-md text-base leading-relaxed text-ink-muted">
              Every engagement bridges physical materiality and digital speed—built
              under one roof in New York and Copenhagen.
            </p>
          </RevealText>
        </div>
      </div>

      {/* 4 Numbered Editorial Service Stacks */}
      <div className="border-b border-ink/14">
        {SERVICES.map((service, index) => (
          <ServiceDisciplineBlock
            key={service.id}
            service={service}
            index={index}
            onOpenContact={onOpenContact}
          />
        ))}
      </div>
    </section>
  );
}
