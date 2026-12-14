import { cn } from '../../lib/utils';

export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  duration = 36,
  gap = '1.25rem',
}) {
  const trackStyle = {
    '--marquee-duration': `${duration}s`,
    '--marquee-gap': gap,
  };

  const animClass = reverse ? 'animate-marquee-x-reverse' : 'animate-marquee-x';

  return (
    <div
      className={cn('marquee-group relative w-full overflow-hidden', className)}
      style={trackStyle}
    >
      <div
        className={cn(
          'flex w-max items-stretch',
          animClass,
          pauseOnHover && 'marquee-pause-on-hover',
        )}
      >
        <div
          className="flex shrink-0 items-stretch [&>*]:shrink-0"
          style={{ gap: 'var(--marquee-gap)', paddingRight: 'var(--marquee-gap)' }}
        >
          {children}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-stretch [&>*]:shrink-0"
          style={{ gap: 'var(--marquee-gap)', paddingRight: 'var(--marquee-gap)' }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
