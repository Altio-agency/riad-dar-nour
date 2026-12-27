import type { ElementType, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ContainerProps {
  children?: ReactNode;
  as?: ElementType;
  /** 'content' (default) fits the design max width; 'narrow' suits long-form text; 'wide' is edge-friendly. */
  size?: 'narrow' | 'content' | 'wide';
  className?: string;
  id?: string;
}

const sizes = {
  narrow: 'max-w-3xl',
  content: 'max-w-content',
  wide: 'max-w-[110rem]',
};

export function Container({ children, as: Tag = 'div', size = 'content', className, id }: ContainerProps) {
  return (
    <Tag id={id} className={cn('mx-auto w-full px-5 sm:px-8 lg:px-12', sizes[size], className)}>
      {children}
    </Tag>
  );
}
