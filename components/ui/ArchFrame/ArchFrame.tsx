import { useId, type CSSProperties, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type ArchVariant = 'round' | 'pointed' | 'horseshoe';

/** Arch outlines in objectBoundingBox units (0–1), so they scale to any box. */
export const archPaths: Record<Exclude<ArchVariant, 'round'>, string> = {
  pointed: 'M0,1 V0.4 C0,0.17 0.27,0.05 0.5,0 C0.73,0.05 1,0.17 1,0.4 V1 Z',
  horseshoe:
    'M0.08,1 V0.47 C0.02,0.41 0,0.33 0,0.28 C0,0.12 0.22,0 0.5,0 C0.78,0 1,0.12 1,0.28 C1,0.33 0.98,0.41 0.92,0.47 V1 Z',
};

export interface ArchFrameProps {
  children?: ReactNode;
  variant?: ArchVariant;
  /** CSS aspect-ratio, e.g. '3 / 4'. */
  aspect?: string;
  /** Draws a thin brass outline offset behind the arch. */
  outlined?: boolean;
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
}

/**
 * Masks its children (usually a next/image with `fill`) in a Moroccan arch.
 * Use for images, decorative panels and doorway-like CTAs.
 */
export function ArchFrame({
  children,
  variant = 'round',
  aspect = '3 / 4',
  outlined = false,
  className,
  innerClassName,
  style,
}: ArchFrameProps) {
  const id = useId().replace(/:/g, '');
  const clipId = `arch-${id}`;
  const path = variant === 'round' ? null : archPaths[variant];

  return (
    <div className={cn('relative', className)} style={{ aspectRatio: aspect, ...style }}>
      {outlined ? (
        <svg
          aria-hidden
          className="pointer-events-none absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] text-brass/70 sm:-inset-4 sm:h-[calc(100%+2rem)] sm:w-[calc(100%+2rem)]"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
        >
          {path ? (
            <path d={path} fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          ) : (
            <rect
              x="0"
              y="0"
              width="1"
              height="1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
      ) : null}

      {path ? (
        <svg aria-hidden width="0" height="0" className="absolute">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={path} />
            </clipPath>
          </defs>
        </svg>
      ) : null}

      <div
        className={cn(
          'relative h-full w-full overflow-hidden bg-surface-alt',
          variant === 'round' && 'rounded-t-[9999px]',
          innerClassName,
        )}
        style={path ? { clipPath: `url(#${clipId})` } : undefined}
      >
        {children}
      </div>

      {outlined && variant === 'round' ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-3 rounded-t-[9999px] border border-b-0 border-brass/70 sm:-inset-4"
        />
      ) : null}
    </div>
  );
}

export interface ArchDividerProps {
  className?: string;
  /** Number of small arches drawn in the frieze. */
  count?: number;
}

/** A quiet frieze of small arches used between sections. */
export function ArchDivider({ className, count = 7 }: ArchDividerProps) {
  const width = count * 28;
  return (
    <div aria-hidden className={cn('flex items-center gap-4 text-brass', className)}>
      <span className="h-px flex-1 bg-current opacity-40" />
      <svg width={width} height="22" viewBox={`0 0 ${width} 22`} fill="none" stroke="currentColor" strokeWidth="1">
        {Array.from({ length: count }, (_, i) => {
          const x = i * 28 + 4;
          const mid = Math.floor(count / 2) === i;
          return mid ? (
            <path key={i} d={`M${x} 22 V10 C${x} 4 ${x + 7} 1 ${x + 10} 0 C${x + 13} 1 ${x + 20} 4 ${x + 20} 10 V22`} />
          ) : (
            <path
              key={i}
              d={`M${x + 3} 22 V14 C${x + 3} 10 ${x + 7} 7 ${x + 10} 6 C${x + 13} 7 ${x + 17} 10 ${x + 17} 14 V22`}
              opacity="0.6"
            />
          );
        })}
      </svg>
      <span className="h-px flex-1 bg-current opacity-40" />
    </div>
  );
}
