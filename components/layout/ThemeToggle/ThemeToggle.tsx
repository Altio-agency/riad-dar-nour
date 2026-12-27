'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '@/components/providers/ThemeProvider';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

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
      aria-pressed={evening}
      className={cn(
        'relative flex h-10 items-center gap-2 overflow-hidden rounded-full px-2.5 text-sm transition-colors hover:bg-tint',
        className,
      )}
    >
      <span className="relative grid h-5 w-5 place-items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={mode}
            initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute"
          >
            <Icon name={evening ? 'moon' : 'sun'} size={19} />
          </motion.span>
        </AnimatePresence>
      </span>
      {showLabel ? <span>{evening ? labels.evening : labels.daylight}</span> : null}
    </button>
  );
}
