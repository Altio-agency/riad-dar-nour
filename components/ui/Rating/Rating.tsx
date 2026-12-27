import { cn } from '@/lib/utils';

export interface RatingProps {
  /** Score on the given scale. */
  value?: number;
  /** 5 for stars, 10 for Booking.com-style scores (drawn as five stars). */
  scale?: number;
  size?: number;
  /** Accessible description, e.g. "4.9 out of 5". */
  label?: string;
  showValue?: boolean;
  className?: string;
}

const STAR = 'M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8z';

/** Five stars filled proportionally to the score. */
export function Rating({ value = 5, scale = 5, size = 16, label, showValue = false, className }: RatingProps) {
  const normalized = Math.max(0, Math.min(5, (value / scale) * 5));
  const display = scale === 10 ? value.toFixed(1) : value.toFixed(1).replace(/\.0$/, '');

  return (
    <span
      className={cn('inline-flex items-center gap-2', className)}
      role="img"
      aria-label={label ?? `${display} / ${scale}`}
    >
      <span className="flex gap-0.5 text-brass" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => {
          const fill = Math.max(0, Math.min(1, normalized - i));
          return (
            <svg key={i} width={size} height={size} viewBox="0 0 24 24">
              <path d={STAR} fill="none" stroke="currentColor" strokeWidth="1.2" />
              <clipPath id={`star-clip-${i}-${Math.round(fill * 100)}`}>
                <rect x="0" y="0" width={24 * fill} height="24" />
              </clipPath>
              <path d={STAR} fill="currentColor" clipPath={`url(#star-clip-${i}-${Math.round(fill * 100)})`} />
            </svg>
          );
        })}
      </span>
      {showValue ? (
        <span className="text-sm font-medium tabular-nums" aria-hidden>
          {display}
        </span>
      ) : null}
    </span>
  );
}
