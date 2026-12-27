import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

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
  sm: { mark: 26, text: 'text-xl', sub: 'text-[0.6rem]' },
  md: { mark: 32, text: 'text-2xl', sub: 'text-[0.65rem]' },
  lg: { mark: 44, text: 'text-4xl', sub: 'text-xs' },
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
    <Link href={href} className={cn('group inline-flex items-center gap-3', className)}>
      {src ? (
        <Image src={src} alt={wordmark} width={s.mark * 4} height={s.mark} className="h-auto w-auto" priority />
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
            className="text-brass transition-transform duration-700 ease-calm group-hover:-translate-y-0.5"
          >
            <path d="M3 39V16C3 8 9 2.5 16 1c7 1.5 13 7 13 15v23" />
            <path d="M9 39V19c0-4.5 3-8 7-9 4 1 7 4.5 7 9v20" opacity="0.6" />
            <path d="M16 22l2 3.5-2 3.5-2-3.5 2-3.5z" fill="currentColor" stroke="none" />
          </svg>
          <span className="flex flex-col leading-none">
            <span className={cn('font-heading font-medium tracking-wide', s.text)}>{wordmark}</span>
            {sub ? <span className={cn('mt-1 uppercase tracking-[0.3em] opacity-70', s.sub)}>{sub}</span> : null}
          </span>
        </>
      )}
      {label ? <span className="sr-only">, {label}</span> : null}
    </Link>
  );
}
