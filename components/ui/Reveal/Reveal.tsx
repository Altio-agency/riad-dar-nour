import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import styles from './Reveal.module.scss';

export interface RevealProps {
  children?: ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'section' | 'article';
}

/**
 * Calm fade-and-rise while the element scrolls into view. CSS only: browsers
 * without scroll animations, and guests who prefer less motion, see it at once.
 */
export function Reveal({ children, className, as: Component = 'div' }: RevealProps) {
  return <Component className={cn(styles.reveal, className)}>{children}</Component>;
}
