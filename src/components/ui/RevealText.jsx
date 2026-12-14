import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/utils';

export function RevealText({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag =
    typeof as === 'string' && motion[as] ? motion[as] : motion.div;

  if (prefersReducedMotion) {
    const StaticTag = typeof as === 'string' ? as : 'div';
    return <StaticTag className={className}>{children}</StaticTag>;
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.72,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  );
}
