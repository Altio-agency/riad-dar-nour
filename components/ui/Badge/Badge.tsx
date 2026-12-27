import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { IconName } from '@/types';
import { Icon } from '../Icon';
import styles from './Badge.module.scss';

export type BadgeTone = 'accent' | 'brass' | 'olive' | 'neutral' | 'outline' | 'light';

export interface BadgeProps {
  children?: ReactNode;
  tone?: BadgeTone;
  icon?: IconName;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  accent: styles.badgeToneAccent,
  brass: styles.badgeToneBrass,
  olive: styles.badgeToneOlive,
  neutral: styles.badgeToneNeutral,
  outline: styles.badgeToneOutline,
  light: styles.badgeToneLight,
};

export function Badge({ children = 'New', tone = 'neutral', icon, className }: BadgeProps) {
  return (
    <span className={cn(styles.badge, tones[tone], className)}>
      {icon ? <Icon name={icon} size={14} /> : null}
      {children}
    </span>
  );
}
