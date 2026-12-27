import { useId } from 'react';
import { cn } from '@/lib/utils';
import styles from './ZelligePattern.module.scss';

export interface ZelligePatternProps {
  /** 0–1. Keep it whisper-quiet: 0.03–0.08. */
  opacity?: number;
  /** Tile size in pixels. */
  size?: number;
  strokeWidth?: number;
  /** Any CSS colour; defaults to the current text colour. */
  color?: string;
  className?: string;
  /** Fade the pattern out towards the bottom (true) or keep it uniform. */
  fade?: boolean;
}

/** 16 points of an eight-pointed star (octagram) centred in a tile. */
function starPoints(cx: number, cy: number, outer: number): string {
  const inner = outer * 0.7654; // cos(45°) / cos(22.5°)
  return Array.from({ length: 16 }, (_, i) => {
    const angle = (Math.PI / 8) * i - Math.PI / 2;
    const r = i % 2 === 0 ? outer : inner;
    return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`;
  }).join(' ');
}

/**
 * A geometric zellige line pattern drawn in SVG. Absolutely positioned: place
 * it inside a `relative` parent as a background layer.
 */
export function ZelligePattern({
  opacity = 0.05,
  size = 72,
  strokeWidth = 1,
  color = 'currentColor',
  className,
  fade = false,
}: ZelligePatternProps) {
  const id = useId().replace(/:/g, '');
  const c = size / 2;
  const outer = size * 0.3;
  const small = size * 0.11;

  return (
    <svg
      aria-hidden
      focusable="false"
      className={cn(styles.zelligePattern, className)}
      style={{
        opacity,
        ...(fade
          ? {
              maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            }
          : {}),
      }}
    >
      <defs>
        <pattern id={`zellige-${id}`} width={size} height={size} patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round">
            <polygon points={starPoints(c, c, outer)} />
            <polygon points={starPoints(c, c, outer * 0.55)} />
            {/* Rays from the star to the tile edges and corners create the interlace. */}
            <path
              d={`M${c} 0 V${c - outer} M${c} ${size} V${c + outer} M0 ${c} H${c - outer} M${size} ${c} H${c + outer}`}
            />
            <path
              d={`M0 0 L${c - outer * 0.707} ${c - outer * 0.707} M${size} 0 L${c + outer * 0.707} ${c - outer * 0.707} M0 ${size} L${c - outer * 0.707} ${c + outer * 0.707} M${size} ${size} L${c + outer * 0.707} ${c + outer * 0.707}`}
            />
            {/* Quarter stars on the corners join neighbouring tiles. */}
            {[
              [0, 0],
              [size, 0],
              [0, size],
              [size, size],
            ].map(([x, y]) => (
              <polygon key={`${x}-${y}`} points={starPoints(x, y, small)} />
            ))}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#zellige-${id})`} />
    </svg>
  );
}
