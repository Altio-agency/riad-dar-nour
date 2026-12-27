'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import type { LightboxProps } from './Lightbox';

const Lightbox = dynamic(() => import('./Lightbox').then((file) => file.Lightbox), { ssr: false });

/** Downloads the photo viewer the first time a photo is opened. */
export function LazyLightbox(props: LightboxProps) {
  const [wanted, setWanted] = useState(false);
  if (props.index !== null && !wanted) setWanted(true);
  return wanted ? <Lightbox {...props} /> : null;
}
