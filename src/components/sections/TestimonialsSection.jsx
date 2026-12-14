import { TESTIMONIALS } from '../../data/studioData';
import { Marquee } from '../ui/Marquee';
import { RevealText } from '../ui/RevealText';

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-ink/12 bg-bone py-20 text-ink lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-ink/12 pb-10 sm:flex-row sm:items-end">
          <div className="flex min-w-0 max-w-2xl flex-col gap-3">
            <span className="font-mono text-xs font-medium text-claret">
              Client Voices
            </span>
            <h2 id="testimonials-heading">
              <RevealText as="span" className="block font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-ink sm:text-5xl">
                Trusted by Category Leaders
              </RevealText>
            </h2>
          </div>

          <p className="font-mono text-xs text-ink-muted">
            Hover any quote card to pause
          </p>
        </div>
      </div>

      {/* Pause-on-hover Horizontal Client Quote Marquee */}
      <div className="relative mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-bone to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-bone to-transparent sm:w-24"
        />

        <Marquee pauseOnHover duration={50} gap="1.25rem">
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className="flex w-[280px] shrink-0 flex-col justify-between gap-6 rounded-2xl border border-ink/12 bg-bone-soft/65 p-6 transition-transform duration-300 ease-[var(--ease-editorial)] hover:-translate-y-1 sm:w-[320px]"
            >
              <div className="flex min-w-0 flex-col gap-4">
                <div className="flex items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-claret">
                    ({String(idx + 1).padStart(2, '0')})
                  </span>
                  <span className="rounded-full border border-ink/12 bg-bone px-3 py-1 text-[11px] text-ink-muted">
                    {item.discipline}
                  </span>
                </div>

                <blockquote className="font-serif text-lg leading-[1.4] text-ink sm:text-xl">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="flex items-center gap-3.5 border-t border-ink/10 pt-4">
                <div
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-oxblood font-mono text-xs font-semibold text-paper"
                >
                  {getInitials(item.author)}
                </div>
                <div className="flex min-w-0 flex-col">
                  <cite className="truncate font-display text-sm font-bold not-italic text-ink">
                    {item.author}
                  </cite>
                  <span className="truncate text-xs text-ink-muted">
                    {item.role} · {item.company}
                  </span>
                </div>
              </footer>
            </article>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
