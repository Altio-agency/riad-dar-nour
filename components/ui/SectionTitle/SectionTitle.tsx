import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '../Reveal';

export interface SectionTitleProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  align?: 'start' | 'center';
  /** Heading level; sections default to h2. */
  as?: 'h1' | 'h2' | 'h3';
  size?: 'md' | 'lg' | 'xl';
  /** Light text for use over images. */
  inverted?: boolean;
  /** Extra content under the intro (e.g. a button). */
  children?: ReactNode;
  className?: string;
  id?: string;
}

const sizes = {
  md: 'text-display-sm',
  lg: 'text-display-md',
  xl: 'text-display-lg',
};

export function SectionTitle({
  eyebrow,
  title = 'A courtyard of light',
  intro,
  align = 'start',
  as: Heading = 'h2',
  size = 'lg',
  inverted = false,
  children,
  className,
  id,
}: SectionTitleProps) {
  return (
    <Reveal
      className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', inverted && 'text-sand', className)}
    >
      {eyebrow ? (
        <p
          className={cn(
            'eyebrow mb-4 flex items-center gap-3',
            align === 'center' && 'justify-center',
            inverted && 'text-brass',
          )}
        >
          <span aria-hidden className="inline-block h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
      ) : null}
      <Heading id={id} className={cn(sizes[size], 'text-balance')}>
        {title}
      </Heading>
      {intro ? (
        <p className={cn('mt-5 text-lg leading-relaxed', inverted ? 'text-sand/85' : 'text-ink-soft')}>{intro}</p>
      ) : null}
      {children ? <div className="mt-8">{children}</div> : null}
    </Reveal>
  );
}
