import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { IconName } from '@/types';
import { Icon } from '../Icon';

export type BadgeTone = 'accent' | 'brass' | 'olive' | 'neutral' | 'outline' | 'light';

export interface BadgeProps {
  children?: ReactNode;
  tone?: BadgeTone;
  icon?: IconName;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  accent: 'bg-accent text-on-accent',
  brass: 'bg-brass/15 text-ink ring-1 ring-inset ring-brass/40',
  olive: 'bg-olive/15 text-ink ring-1 ring-inset ring-olive/40',
  neutral: 'bg-ink/[0.06] text-ink',
  outline: 'text-ink ring-1 ring-inset ring-ink/25',
  light: 'bg-sand/90 text-indigo backdrop-blur',
};

export function Badge({ children = 'New', tone = 'neutral', icon, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide',
        tones[tone],
        className,
      )}
    >
      {icon ? <Icon name={icon} size={14} /> : null}
      {children}
    </span>
  );
}
