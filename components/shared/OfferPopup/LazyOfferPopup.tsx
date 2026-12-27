'use client';

import dynamic from 'next/dynamic';

/** Downloads the offer card after the page is ready. */
export const LazyOfferPopup = dynamic(() => import('./OfferPopup').then((file) => file.OfferPopup), { ssr: false });
