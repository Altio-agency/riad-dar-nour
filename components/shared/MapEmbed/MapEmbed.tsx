'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';

export interface MapEmbedProps {
  /** Google Maps (or OpenStreetMap) embed URL. */
  embedUrl?: string;
  /** External link for directions. */
  directionsUrl?: string;
  title?: string;
  address?: string;
  labels?: { loadMap: string; openMap: string };
  className?: string;
  /** CSS aspect-ratio of the map frame. */
  aspect?: string;
}

/**
 * Click-to-load map: shows a lightweight placeholder first so the heavy map
 * iframe never slows down the initial page load (and sets no cookies until asked).
 */
export function MapEmbed({
  embedUrl = 'https://www.google.com/maps?q=31.6311,-7.9897&z=17&output=embed',
  directionsUrl,
  title = 'Map',
  address,
  labels = { loadMap: 'Show interactive map', openMap: 'Open in Google Maps' },
  className,
  aspect = '4 / 3',
}: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div
      className={cn('relative overflow-hidden rounded-xl border border-line bg-surface-alt', className)}
      style={{ aspectRatio: aspect }}
    >
      {loaded ? (
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
          <ZelligePattern opacity={0.08} size={64} className="text-ink" />
          <span className="relative grid h-16 w-16 place-items-center rounded-t-[999px] rounded-b-md bg-accent text-on-accent shadow-lg">
            <Icon name="mapPin" size={28} />
          </span>
          {address ? <p className="relative max-w-xs font-heading text-xl">{address}</p> : null}
          <div className="relative flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-ink/90"
            >
              {labels.loadMap}
            </button>
            {directionsUrl ? (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink/30 px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink"
              >
                {labels.openMap}
              </a>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
