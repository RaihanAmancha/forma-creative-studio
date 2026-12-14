import { STUDIO_STATS, CULTURE_STRIP_ITEMS } from '../../data/studioData';
import { CountUpStat } from '../ui/CountUpStat';
import { Marquee } from '../ui/Marquee';
import { RevealText } from '../ui/RevealText';

function CultureArtifactVisual({ item }) {
  const { bg, fg, accent } = item.palette;

  if (item.id === 'craft-pantone') {
    return (
      <svg
        viewBox="0 0 280 150"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full select-none"
        role="img"
        aria-label="Pantone drawdown swatch fan under 5000K viewing booth"
      >
        <rect width="280" height="150" fill={bg} />
        <g transform="translate(26, 20)">
          <rect x="0" y="14" width="66" height="96" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.18" />
          <rect x="6" y="20" width="54" height="58" fill="#570F1D" />
          <text x="10" y="94" fill="#111506" fontFamily="JetBrains Mono, monospace" fontSize="8">570F1D</text>

          <rect x="76" y="4" width="66" height="106" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.18" />
          <rect x="82" y="10" width="54" height="66" fill="#323522" />
          <text x="86" y="94" fill="#111506" fontFamily="JetBrains Mono, monospace" fontSize="8">323522</text>

          <rect x="152" y="18" width="66" height="92" rx="4" fill="#F3F2E8" stroke="#111506" strokeOpacity="0.18" />
          <rect x="158" y="24" width="54" height="52" fill="#81815D" />
          <text x="162" y="94" fill="#111506" fontFamily="JetBrains Mono, monospace" fontSize="8">81815D</text>
        </g>
        <circle cx="250" cy="24" r="9" fill="none" stroke={fg} strokeOpacity="0.35" strokeWidth="1" />
        <line x1="238" y1="24" x2="262" y2="24" stroke={fg} strokeOpacity="0.35" strokeWidth="1" />
        <line x1="250" y1="12" x2="250" y2="36" stroke={fg} strokeOpacity="0.35" strokeWidth="1" />
      </svg>
    );
  }

  if (item.id === 'craft-foil') {
    return (
      <svg
        viewBox="0 0 280 150"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full select-none"
        role="img"
        aria-label="Brass foil stamping die calibration sheet"
      >
        <defs>
          <linearGradient id="brass-plate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#81815D" />
            <stop offset="48%" stopColor="#ECECE0" />
            <stop offset="100%" stopColor="#6F2B34" />
          </linearGradient>
        </defs>
        <rect width="280" height="150" fill={bg} />
        <rect x="24" y="22" width="232" height="106" rx="8" fill="#111506" stroke="#81815D" strokeOpacity="0.32" />
        <rect x="44" y="38" width="134" height="74" rx="4" fill="url(#brass-plate)" />
        <rect x="52" y="46" width="118" height="58" fill="none" stroke="#111506" strokeOpacity="0.45" strokeWidth="1" />
        <text
          x="111"
          y="79"
          textAnchor="middle"
          fill="#111506"
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="18"
          letterSpacing="-0.03em"
        >
          FORMA
        </text>
        <line x1="194" y1="44" x2="238" y2="44" stroke={accent} strokeWidth="2" />
        <text x="194" y="64" fill={fg} fontFamily="JetBrains Mono, monospace" fontSize="9">118°C</text>
        <text x="194" y="80" fill={fg} fillOpacity="0.72" fontFamily="JetBrains Mono, monospace" fontSize="8">0.4MM</text>
        <text x="194" y="96" fill={fg} fillOpacity="0.72" fontFamily="JetBrains Mono, monospace" fontSize="8">FOIL</text>
      </svg>
    );
  }

  if (item.id === 'craft-dieline') {
    return (
      <svg
        viewBox="0 0 280 150"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full select-none"
        role="img"
        aria-label="Structural carton dieline blueprint"
      >
        <rect width="280" height="150" fill={bg} />
        {/* Cut outline */}
        <path
          d="M68 24 H134 V46 H196 V24 H228 V46 H244 V112 H228 V130 H134 V112 H68 V130 H36 V112 H36 V46 H68 Z"
          fill="#323522"
          fillOpacity="0.45"
          stroke={accent}
          strokeWidth="1.4"
        />
        {/* Fold score lines */}
        <path
          d="M68 46 V112 M134 46 V112 M196 46 V112 M228 46 V112 M68 46 H228 M68 112 H228"
          fill="none"
          stroke={fg}
          strokeOpacity="0.5"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
        <text x="84" y="82" fill={fg} fontFamily="JetBrains Mono, monospace" fontSize="8">PANEL A</text>
        <text x="150" y="82" fill={fg} fontFamily="JetBrains Mono, monospace" fontSize="8">FACE</text>
        <text x="202" y="82" fill={fg} fontFamily="JetBrains Mono, monospace" fontSize="8">B</text>
      </svg>
    );
  }

  if (item.id === 'craft-shelf') {
    return (
      <svg
        viewBox="0 0 280 150"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full select-none"
        role="img"
        aria-label="Retail grocery bay shelf planogram simulation"
      >
        <rect width="280" height="150" fill={bg} />
        {/* Recessed shelf bay */}
        <rect x="20" y="14" width="240" height="114" rx="6" fill="#ECECE0" />
        {/* Shelf tiers */}
        <line x1="28" y1="64" x2="252" y2="64" stroke="#111506" strokeOpacity="0.32" strokeWidth="2" />
        <line x1="28" y1="118" x2="252" y2="118" stroke="#111506" strokeOpacity="0.45" strokeWidth="2" />

        {/* Competitor muted facings */}
        <rect x="34" y="30" width="22" height="32" rx="2" fill="#81815D" fillOpacity="0.45" />
        <rect x="62" y="30" width="22" height="32" rx="2" fill="#81815D" fillOpacity="0.45" />
        <rect x="196" y="30" width="22" height="32" rx="2" fill="#81815D" fillOpacity="0.45" />
        <rect x="224" y="30" width="22" height="32" rx="2" fill="#81815D" fillOpacity="0.45" />

        {/* High-contrast hero block */}
        <rect x="96" y="22" width="28" height="40" rx="3" fill="#570F1D" />
        <rect x="128" y="22" width="28" height="40" rx="3" fill="#6F2B34" />
        <rect x="160" y="22" width="28" height="40" rx="3" fill="#570F1D" />

        {/* Bottom shelf */}
        <rect x="38" y="80" width="38" height="36" rx="3" fill="#81815D" fillOpacity="0.45" />
        <rect x="84" y="74" width="52" height="42" rx="3" fill="#323522" />
        <rect x="144" y="74" width="52" height="42" rx="3" fill="#6F2B34" />
        <rect x="204" y="80" width="38" height="36" rx="3" fill="#81815D" fillOpacity="0.45" />
        <text x="24" y="142" fill={fg} fillOpacity="0.86" fontFamily="JetBrains Mono, monospace" fontSize="8">
          145CM EYE-LEVEL BLOCK
        </text>
      </svg>
    );
  }

  if (item.id === 'craft-motion') {
    return (
      <svg
        viewBox="0 0 280 150"
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full select-none"
        role="img"
        aria-label="Spring motion curve oscilloscope prototype"
      >
        <rect width="280" height="150" fill={bg} />
        <path
          d="M28 112 H252 M28 42 H252 M28 24 V126"
          stroke={fg}
          strokeOpacity="0.18"
          strokeWidth="1"
        />
        <line x1="28" y1="42" x2="252" y2="42" stroke={fg} strokeOpacity="0.2" strokeDasharray="3 3" />
        <path
          d="M28 112 C62 112 72 22 106 32 C130 39 140 48 168 42 C194 37 212 43 252 42"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
        />
        <circle cx="106" cy="32" r="4" fill={fg} />
        <circle cx="168" cy="42" r="4" fill={accent} />
        <text x="36" y="136" fill={fg} fillOpacity="0.7" fontFamily="JetBrains Mono, monospace" fontSize="8">
          LINEAR() SPRING · 60FPS GPU
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 150"
      preserveAspectRatio="xMidYMid meet"
      className="h-full w-full select-none"
      role="img"
      aria-label="Medium format studio packaging mockup frame"
    >
      <rect width="280" height="150" fill={bg} />
      {/* Medium-format viewfinder crop marks */}
      <path d="M36 30 V18 H48 M232 18 H244 V30 M36 120 V132 H48 M232 132 H244 V120" fill="none" stroke="#111506" strokeOpacity="0.55" strokeWidth="1.2" />
      <ellipse cx="140" cy="118" rx="46" ry="8" fill="#111506" fillOpacity="0.2" />
      <rect x="114" y="34" width="52" height="82" rx="10" fill="#ECECE0" stroke="#111506" strokeOpacity="0.28" />
      <rect x="128" y="24" width="24" height="12" rx="2" fill="#570F1D" />
      <rect x="122" y="58" width="36" height="32" fill="#340A0E" />
      <text x="140" y="77" textAnchor="middle" fill="#F3F2E8" fontFamily="Syne, sans-serif" fontWeight="700" fontSize="8">
        COMP
      </text>
      <circle cx="140" cy="75" r="24" fill="none" stroke="#111506" strokeOpacity="0.36" strokeDasharray="2 3" />
    </svg>
  );
}

export function StatsMarqueeSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-metrics-heading"
      className="bg-forest py-20 text-paper lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Studio Positioning Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-paper/14 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
            <span className="font-mono text-xs font-medium text-lichen">
              (03) Studio Practice &amp; Proof
            </span>
            <h2 id="about-metrics-heading">
              <RevealText as="span" className="block font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-paper sm:text-5xl lg:text-6xl">
                Built on Paper Stock, Brass Dies &amp; Clean Code
              </RevealText>
            </h2>
          </div>

          <p className="min-w-0 text-base leading-relaxed text-paper-muted lg:col-span-5 lg:text-lg">
            Operating between New York and Copenhagen, FORMA pairs physical
            packaging production rigor with sub-second digital commerce
            engineering.
          </p>
        </div>

        {/* 4-Column CountUpStat Grid */}
        <div className="grid grid-cols-1 gap-8 border-b border-paper/14 py-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4 lg:gap-0 lg:py-0 lg:divide-x lg:divide-paper/14">
          {STUDIO_STATS.map((stat, index) => (
            <div
              key={stat.id}
              className="flex min-w-0 flex-col justify-between gap-5 border-b border-paper/14 pb-6 last:border-b-0 sm:border-b-0 sm:pb-0 lg:px-6 lg:py-8 first:lg:pl-0 last:lg:pr-0"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-paper-muted">
                  (0{index + 1})
                </span>
                <span className="font-mono text-xs text-lichen">
                  VERIFIED
                </span>
              </div>

              <div className="flex min-w-0 flex-col gap-2">
                <CountUpStat
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  className="font-display text-5xl font-extrabold leading-none tracking-[-0.04em] text-paper sm:text-6xl"
                />
                <h3 className="font-display text-lg font-bold tracking-tight text-paper">
                  {stat.label}
                </h3>
                <p className="text-sm leading-relaxed text-paper-muted">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Studio Culture & Tactile Proof Marquee Strip */}
      <div className="mt-16 sm:mt-20">
        <div className="mx-auto mb-6 flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <span className="font-mono text-xs text-paper-muted">
            Inside the Studio Lab · Hover strip to pause
          </span>
          <span className="hidden font-mono text-xs text-paper-muted sm:inline">
            NY / CPH · 5000K PROOFING
          </span>
        </div>

        <div className="relative">
          {/* Subtle forest edge fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-forest to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-forest to-transparent sm:w-24"
          />

          <Marquee pauseOnHover duration={42} gap="1.25rem">
            {CULTURE_STRIP_ITEMS.map((item) => (
              <article
                key={item.id}
                className="flex w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl border border-lichen/22 bg-obsidian-soft sm:w-[320px]"
              >
                <div
                  className="aspect-[16/10] w-full overflow-hidden border-b border-paper/12"
                  style={{ backgroundColor: item.palette.bg }}
                >
                  <CultureArtifactVisual item={item} />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-5">
                  <div className="flex min-w-0 flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-lichen">({item.index})</span>
                      <span className="rounded-full border border-paper/14 px-3 py-1 text-paper-muted">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-paper">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-paper-muted">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="border-t border-paper/10 pt-3 font-mono text-[11px] text-paper-muted">
                    {item.specs}
                  </div>
                </div>
              </article>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
