import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, STUDIO_INFO } from '../data/studioData';
import { cn } from '../lib/utils';
import { MagneticButton } from './ui/MagneticButton';

export function Navbar({ onOpenContact }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const menuTriggerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frameId = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        requestAnimationFrame(() => {
          menuTriggerRef.current?.focus();
        });
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(frameId);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleCloseMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => {
      menuTriggerRef.current?.focus();
    });
  };

  const handleNavClick = (item) => {
    setMenuOpen(false);
    if (item.id === 'contact' && typeof onOpenContact === 'function') {
      onOpenContact();
    }
  };

  const handleTalkClick = () => {
    setMenuOpen(false);
    if (typeof onOpenContact === 'function') {
      onOpenContact();
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 pt-4 sm:pt-5">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <nav
            aria-label="Primary navigation"
            className="glass-light pointer-events-auto flex items-center justify-between gap-2 rounded-full px-3 py-2 sm:gap-3 sm:px-5 sm:py-2.5"
          >
            <a
              href="#top"
              className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full px-2 text-ink transition-opacity duration-200 hover:opacity-80 sm:px-3"
            >
              <span className="font-display text-lg font-extrabold tracking-[-0.04em] sm:text-xl">
                {STUDIO_INFO.wordmark}
              </span>
              <span className="hidden font-mono text-xs text-ink-muted xl:inline">
                NY / CPH
              </span>
            </a>

            <div className="hidden items-center gap-0.5 md:flex lg:gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    if (item.id === 'contact' && typeof onOpenContact === 'function') {
                      e.preventDefault();
                      onOpenContact();
                    }
                  }}
                  className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-ink/6 lg:px-3.5"
                >
                  <span className="font-mono text-xs text-ink-muted">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                ref={menuTriggerRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="forma-navigation-overlay"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-bone-soft/70 px-0 text-sm font-medium text-ink transition-colors duration-200 hover:bg-ink/8 sm:w-auto sm:px-4"
              >
                <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Menu</span>
              </button>

              <MagneticButton
                onClick={handleTalkClick}
                className="h-11 shrink-0 whitespace-nowrap rounded-full bg-oxblood px-3.5 text-sm font-semibold text-paper hover:bg-claret sm:px-5"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </MagneticButton>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="forma-navigation-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Studio navigation"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: '-4%' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: '0%' }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: '-3%' }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.15 }
                : { type: 'spring', stiffness: 280, damping: 30, mass: 0.85 }
            }
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-oxblood py-6 text-paper sm:py-8"
          >
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
              <div className="flex items-center justify-between gap-4 border-b border-paper/14 pb-5">
                <a
                  href="#top"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-11 min-w-0 items-center gap-3 font-display text-2xl font-extrabold tracking-[-0.04em] text-paper"
                >
                  <span>{STUDIO_INFO.wordmark}</span>
                  <span className="font-mono text-xs font-normal text-paper-muted">
                    EST. 2015
                  </span>
                </a>

                <div className="flex shrink-0 items-center gap-3">
                  <MagneticButton
                    onClick={handleTalkClick}
                    className="hidden h-12 rounded-full bg-lichen px-6 text-sm font-semibold text-forest hover:bg-paper hover:text-forest sm:inline-flex"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>

                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={handleCloseMenu}
                    aria-label="Close navigation menu"
                    className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-paper/18 bg-forest/70 px-5 text-sm font-medium text-paper transition-colors duration-200 hover:border-paper/40 hover:bg-paper/10"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    <span>Close</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mx-auto my-auto w-full max-w-7xl px-6 py-8 lg:px-10">
              <ul className="divide-y divide-paper/14 border-y border-paper/14">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: prefersReducedMotion ? 0 : 0.06 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (item.id === 'contact' && typeof onOpenContact === 'function') {
                          e.preventDefault();
                        }
                        handleNavClick(item);
                      }}
                      className={cn(
                        'group flex min-h-20 items-center justify-between gap-4 py-5 transition-colors duration-200 sm:py-7',
                        'hover:text-lichen',
                      )}
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-8">
                        <span className="shrink-0 font-mono text-sm text-paper-muted transition-colors duration-200 group-hover:text-lichen sm:text-base">
                          {item.index}
                        </span>
                        <span className="min-w-0 font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-7 w-7 shrink-0 text-paper-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lichen sm:h-10 sm:w-10"
                        aria-hidden="true"
                      />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
              <div className="flex flex-col justify-between gap-4 border-t border-paper/14 pt-6 text-sm text-paper-muted sm:flex-row sm:items-center">
                <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="font-mono text-xs uppercase text-paper">
                    {STUDIO_INFO.location}
                  </span>
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="font-mono text-xs text-paper-muted underline-offset-4 transition-colors duration-200 hover:text-paper hover:underline"
                  >
                    {STUDIO_INFO.email}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-5">
                  {STUDIO_INFO.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-paper-muted transition-colors duration-200 hover:text-paper"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
