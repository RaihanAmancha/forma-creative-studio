import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

export function CountUpStat({
  value,
  prefix = '',
  suffix = '',
  duration = 1.5,
  className,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const numericTarget = Number(value) || 0;
  const decimals = Number.isInteger(numericTarget)
    ? 0
    : (String(value).split('.')[1]?.length ?? 1);

  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return undefined;

    const controls = animate(0, numericTarget, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(
          decimals > 0
            ? Number(latest.toFixed(decimals))
            : Math.round(latest),
        );
      },
    });

    return () => controls.stop();
  }, [isInView, numericTarget, duration, decimals, prefersReducedMotion]);

  const activeValue = prefersReducedMotion ? numericTarget : displayValue;
  const formatted =
    decimals > 0 ? activeValue.toFixed(decimals) : activeValue.toLocaleString();

  return (
    <span ref={ref} className={cn('tabular-nums inline-block', className)}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
