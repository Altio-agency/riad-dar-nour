'use client';

import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import styles from './MapEmbed.module.scss';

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
    <div className={cn(styles.mapEmbed, className)} style={{ aspectRatio: aspect }}>
      {loaded ? (
        <iframe
          src={embedUrl}
          title={title}
          className={styles.mapEmbedIframe}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className={styles.mapEmbedPlaceholder}>
          <ZelligePattern opacity={0.08} size={64} className={styles.mapEmbedPattern} />
          <span className={styles.mapEmbedPin}>
            <Icon name="mapPin" size={28} />
          </span>
          {address ? <p className={styles.mapEmbedAddress}>{address}</p> : null}
          <div className={styles.mapEmbedActions}>
            <button type="button" onClick={() => setLoaded(true)} className={styles.mapEmbedButton}>
              {labels.loadMap}
            </button>
            {directionsUrl ? (
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className={styles.mapEmbedLink}>
                {labels.openMap}
              </a>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
