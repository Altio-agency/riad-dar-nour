import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';
import styles from './Logo.module.scss';

export interface LogoProps {
  wordmark?: string;
  sub?: string;
  /** Optional image logo; replaces the drawn mark and wordmark. */
  src?: string;
  href?: string;
  /** Extra text for screen readers, such as "Back to the home page". */
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizes = {
  sm: { mark: 26, text: styles.logoSizeSmText, sub: styles.logoSizeSmSub },
  md: { mark: 32, text: styles.logoSizeMdText, sub: styles.logoSizeMdSub },
  lg: { mark: 44, text: styles.logoSizeLgText, sub: styles.logoSizeLgSub },
};

/** Arch mark + wordmark. Colour follows `currentColor`, so it works over images and in evening mode. */
export function Logo({
  wordmark = 'Dar Nour',
  sub = 'Riad · Marrakech',
  src,
  href = '/',
  label,
  size = 'md',
  className,
}: LogoProps) {
  const s = sizes[size];
  return (
    <Link href={href} className={cn(styles.logo, className)}>
      {src ? (
        <Image src={src} alt={wordmark} width={s.mark * 4} height={s.mark} className={styles.logoPhoto} priority />
      ) : (
        <>
          <svg
            aria-hidden
            width={s.mark}
            height={s.mark * 1.25}
            viewBox="0 0 32 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            className={styles.logoIcon}
          >
            <path d="M3 39V16C3 8 9 2.5 16 1c7 1.5 13 7 13 15v23" />
            <path d="M9 39V19c0-4.5 3-8 7-9 4 1 7 4.5 7 9v20" opacity="0.6" />
            <path d="M16 22l2 3.5-2 3.5-2-3.5 2-3.5z" fill="currentColor" stroke="none" />
          </svg>
          <span className={styles.logoText}>
            <span className={cn(styles.logoWordmark, s.text)}>{wordmark}</span>
            {sub ? <span className={cn(styles.logoSub, s.sub)}>{sub}</span> : null}
          </span>
        </>
      )}
      {label ? <span className={styles.logoHiddenLabel}>, {label}</span> : null}
    </Link>
  );
}
