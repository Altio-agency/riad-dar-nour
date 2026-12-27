import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import styles from './Container.module.scss';

export interface ContainerProps {
  children?: ReactNode;
  as?: ElementType;
  /** 'content' (default) fits the design max width; 'narrow' suits long-form text; 'wide' is edge-friendly. */
  size?: 'narrow' | 'content' | 'wide';
  className?: string;
  id?: string;
}

const sizes = {
  narrow: styles.containerSizeNarrow,
  content: styles.containerSizeContent,
  wide: styles.containerSizeWide,
};

export function Container({ children, as: Tag = 'div', size = 'content', className, id }: ContainerProps) {
  return (
    <Tag id={id} className={cn(styles.container, sizes[size], className)}>
      {children}
    </Tag>
  );
}
