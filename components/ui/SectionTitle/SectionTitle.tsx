import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from '../Reveal';
import styles from './SectionTitle.module.scss';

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
  md: styles.sectionTitleSizeMd,
  lg: styles.sectionTitleSizeLg,
  xl: styles.sectionTitleSizeXl,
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
      className={cn(
        styles.sectionTitle,
        align === 'center' && styles.sectionTitleIsCenter,
        inverted && styles.sectionTitleIsInverted,
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            styles.sectionTitleEyebrow,
            align === 'center' && styles.sectionTitleEyebrowIsCenter,
            inverted && styles.sectionTitleEyebrowIsInverted,
          )}
        >
          <span aria-hidden className={styles.sectionTitleEyebrowLine} />
          {eyebrow}
        </p>
      ) : null}
      <Heading id={id} className={cn(sizes[size], styles.sectionTitleHeading)}>
        {title}
      </Heading>
      {intro ? (
        <p
          className={cn(
            styles.sectionTitleIntro,
            inverted ? styles.sectionTitleIntroIsInverted : styles.sectionTitleIntroIsRegular,
          )}
        >
          {intro}
        </p>
      ) : null}
      {children ? <div className={styles.sectionTitleExtra}>{children}</div> : null}
    </Reveal>
  );
}
