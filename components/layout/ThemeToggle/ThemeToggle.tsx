'use client';

import { useTheme } from '@/components/providers/ThemeProvider';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import styles from './ThemeToggle.module.scss';

export interface ThemeToggleProps {
  labels?: { toLight: string; toEvening: string; daylight: string; evening: string };
  /** Show the current mode name next to the icon. */
  showLabel?: boolean;
  className?: string;
}

const defaultLabels = {
  toLight: 'Switch to daylight mode',
  toEvening: 'Switch to evening mode',
  daylight: 'Daylight',
  evening: 'Evening',
};

/** Switches between daylight and evening (lamp-lit) mode. */
export function ThemeToggle({ labels = defaultLabels, showLabel = false, className }: ThemeToggleProps) {
  const { mode, toggle } = useTheme();
  const evening = mode === 'evening';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={evening ? labels.toLight : labels.toEvening}
      className={cn(styles.themeToggle, className)}
    >
      <span className={styles.themeToggleIconBox}>
        <span key={mode} className={styles.themeToggleIcon}>
          <Icon name={evening ? 'moon' : 'sun'} size={19} />
        </span>
      </span>
      {showLabel ? <span>{evening ? labels.evening : labels.daylight}</span> : null}
    </button>
  );
}
