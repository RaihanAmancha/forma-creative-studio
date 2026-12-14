import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, STUDIO_INFO } from '../data/studioData';

export function Footer({ onOpenContact }) {
  return (
    <footer className="relative overflow-x-clip border-t border-lichen/20 bg-forest pt-16 text-paper sm:pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top architectural grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-paper/14 pb-14 md:grid-cols-12 md:gap-8">
          <div className="min-w-0 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-paper-muted">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-4 max-w-sm font-serif text-2xl leading-snug text-paper sm:text-3xl">
              Tactile CPG branding, structural packaging, and flagship digital
              commerce built as one continuous system.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => {
                  if (typeof onOpenContact === 'function') {
                    onOpenContact();
                  }
                }}
                className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-lichen/35 px-6 text-sm font-medium text-paper transition-colors duration-200 hover:border-claret hover:bg-claret"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="min-w-0 md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-paper-muted">
              Index
            </h3>
            <ul className="mt-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(event) => {
                      if (
                        item.id === 'contact' &&
                        typeof onOpenContact === 'function'
                      ) {
                        event.preventDefault();
                        onOpenContact();
                      }
                    }}
                    className="inline-flex min-h-11 items-center gap-2 text-sm text-paper transition-colors duration-200 hover:text-lichen"
                  >
                    <span className="font-mono text-xs text-paper-muted">
                      {item.index}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-paper-muted">
              Studios
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="font-medium text-paper">New York</p>
                <p className="text-paper-muted">
                  74 Crosby Street, SoHo, NY 10012
                </p>
              </div>
              <div>
                <p className="font-medium text-paper">Copenhagen</p>
                <p className="text-paper-muted">
                  Bredgade 45, 1260 København K
                </p>
              </div>
              <div>
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="inline-flex min-h-11 items-center font-mono text-xs text-paper underline underline-offset-4 transition-colors duration-200 hover:text-lichen"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="min-w-0 md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-paper-muted">
              Social
            </h3>
            <ul className="mt-4 space-y-1">
              {STUDIO_INFO.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm text-paper transition-colors duration-200 hover:text-lichen"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-paper-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Metadata bar */}
        <div className="flex flex-col justify-between gap-3 py-6 font-mono text-xs text-paper-muted sm:flex-row sm:items-center">
          <p>
            © {STUDIO_INFO.year} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span>{STUDIO_INFO.location}</span>
            <span aria-hidden="true">·</span>
            <a
              href="#top"
              className="inline-flex min-h-11 items-center text-paper transition-colors duration-200 hover:text-lichen"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>

      {/* Container-aligned architectural FORMA wordmark */}
      <div
        aria-hidden="true"
        className="w-full select-none overflow-hidden border-t border-lichen/20 py-4"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="mx-auto max-w-full text-center font-display text-[clamp(2.5rem,12.2vw,12rem)] leading-[0.95] font-extrabold tracking-[-0.04em] text-lichen uppercase">
            {STUDIO_INFO.wordmark}
          </p>
        </div>
      </div>
    </footer>
  );
}
