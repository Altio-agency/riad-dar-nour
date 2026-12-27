'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

export interface RevealProps {
  children?: ReactNode;
  /** Seconds before the element starts revealing. */
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article';
}

/** Calm fade-and-rise when the element scrolls into view. Static under reduced motion. */
export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
