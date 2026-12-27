import type { Metadata } from 'next';
import { siteConfig } from '@/config/site.config';
import { pages, type PageKey } from '@/data/content';
import { reviewSources } from '@/data/reviews';
import {
  locales,
  type AmenityKey,
  type FaqData,
  type ImageView,
  type Locale,
  type OfferData,
  type Review,
  type RoomData,
} from '@/types';
import { routes } from './routes';
import { absoluteUrl, isLocale, localePath, resolve } from './utils';

const ogLocale: Record<Locale, string> = { en: 'en_GB', fr: 'fr_FR', es: 'es_ES', ar: 'ar_MA' };

interface MetadataInput {
  locale: Locale;
  /** Path without locale prefix, e.g. '/rooms'. */
  path: string;
  title: string;
  description: string;
  image?: ImageView;
  /** Use the title as-is instead of applying the "· Property name" template. */
  absoluteTitle?: boolean;
}

/** Page metadata with canonical URL, hreflang alternates, Open Graph and Twitter cards. */
export function buildMetadata({ locale, path, title, description, image, absoluteTitle }: MetadataInput): Metadata {
  const url = absoluteUrl(localePath(locale, path));
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((l) => [l, absoluteUrl(localePath(l, path))]),
  );
  languages['x-default'] = absoluteUrl(localePath('en', path));

  const images = image ? [{ url: image.src, width: 1200, height: 630, alt: image.alt }] : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      type: 'website',
      url,
      siteName: siteConfig.name,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocale[l]),
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image.src] : undefined,
    },
  };
}

/* ------------------------------------------------------------------ */
/* schema.org JSON-LD                                                  */
/* ------------------------------------------------------------------ */

type JsonLdObject = Record<string, unknown>;

const HOTEL_ID = absoluteUrl('/#hotel');

const amenityNames: Record<AmenityKey, string> = {
  wifi: 'Free Wi-Fi',
  aircon: 'Air conditioning',
  heating: 'Heating',
  fireplace: 'Fireplace',
  bathtub: 'Bathtub',
  rainShower: 'Rain shower',
  privateTerrace: 'Private terrace',
  minibar: 'Minibar',
  safe: 'In-room safe',
  hairdryer: 'Hairdryer',
  robes: 'Bathrobes',
  teaSet: 'Tea set',
  desk: 'Desk',
  sofaBed: 'Sofa bed',
};

function postalAddress(): JsonLdObject {
  const a = siteConfig.contact.address;
  return {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    addressLocality: a.city,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

/** Weighted average across platforms, normalised to five stars. */
export function aggregateRating(): { ratingValue: number; reviewCount: number } {
  const total = reviewSources.reduce((sum, s) => sum + s.count, 0);
  const weighted = reviewSources.reduce((sum, s) => sum + (s.rating / s.scale) * 5 * s.count, 0);
  return { ratingValue: Math.round((weighted / total) * 10) / 10, reviewCount: total };
}

export function hotelJsonLd(locale: Locale, images: string[] = []): JsonLdObject {
  const { ratingValue, reviewCount } = aggregateRating();
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': HOTEL_ID,
    name: siteConfig.name,
    description: resolve(siteConfig.description, locale),
    url: absoluteUrl(localePath(locale, '/')),
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    image: images,
    priceRange: siteConfig.hotel.priceRange,
    address: postalAddress(),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.contact.geo.lat,
      longitude: siteConfig.contact.geo.lng,
    },
    hasMap: siteConfig.map.directionsUrl,
    starRating: { '@type': 'Rating', ratingValue: siteConfig.hotel.starRating },
    checkinTime: siteConfig.hotel.checkInTime,
    checkoutTime: siteConfig.hotel.checkOutTime,
    numberOfRooms: siteConfig.hotel.roomCount,
    availableLanguage: siteConfig.hotel.languages,
    currenciesAccepted: siteConfig.currency.supported.join(', '),
    sameAs: siteConfig.social.map((s) => s.url),
    aggregateRating: { '@type': 'AggregateRating', ratingValue, reviewCount, bestRating: 5 },
  };
}

export function hotelRoomJsonLd(room: RoomData, locale: Locale): JsonLdObject[] {
  const url = absoluteUrl(localePath(locale, `/rooms/${room.slug}`));
  const roomNode: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    '@id': `${url}#room`,
    name: room.name,
    description: room.description,
    url,
    image: room.images.map((i) => i.src),
    bed: {
      '@type': 'BedDetails',
      typeOfBed: room.bed,
      numberOfBeds: room.bed === 'twin' ? 2 : room.bed === 'family' ? 3 : 1,
    },
    occupancy: { '@type': 'QuantitativeValue', maxValue: room.capacity },
    floorSize: { '@type': 'QuantitativeValue', value: room.size, unitCode: 'MTK' },
    amenityFeature: room.amenities.map((a) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenityNames[a],
      value: true,
    })),
    containedInPlace: { '@id': HOTEL_ID },
  };
  const offerNode: JsonLdObject = {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: room.name,
    url,
    itemOffered: { '@id': `${url}#room` },
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: room.price,
      priceCurrency: siteConfig.currency.base,
      unitCode: 'DAY',
      referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'DAY' },
    },
    availability: 'https://schema.org/InStock',
    offeredBy: { '@id': HOTEL_ID },
  };
  return [roomNode, offerNode];
}

export function offersJsonLd(offers: OfferData[], locale: Locale): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: offers.map((offer, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Offer',
        name: offer.title,
        description: offer.description,
        url: absoluteUrl(localePath(locale, `/offers#${offer.slug}`)),
        image: offer.image.src,
        validFrom: offer.validFrom,
        priceValidUntil: offer.validTo,
        ...(offer.price ? { price: offer.price, priceCurrency: siteConfig.currency.base } : {}),
        ...(offer.discountPercent
          ? { priceSpecification: { '@type': 'PriceSpecification', description: `${offer.discountPercent}% off` } }
          : {}),
        offeredBy: { '@id': HOTEL_ID },
      },
    })),
  };
}

export function reviewsJsonLd(reviews: Review[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    '@id': HOTEL_ID,
    name: siteConfig.name,
    review: reviews.map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.author },
      datePublished: r.date,
      name: r.title,
      reviewBody: r.text,
      inLanguage: r.language,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 },
      publisher: { '@type': 'Organization', name: r.source },
    })),
  };
}

export function faqJsonLd(items: FaqData[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

/**
 * Ready-made generateMetadata for a page whose copy lives in data/content.ts:
 *   export const generateMetadata = pageMetadata('rooms');
 */
export function pageMetadata(key: PageKey, options: { absoluteTitle?: boolean } = {}) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale } = await params;
    if (!isLocale(locale)) return {};
    const page = resolve(pages[key], locale);
    return buildMetadata({
      locale,
      path: routes[key],
      title: options.absoluteTitle ? `${siteConfig.name} — ${page.metaTitle}` : page.metaTitle,
      description: page.metaDescription,
      image: page.image,
      absoluteTitle: options.absoluteTitle,
    });
  };
}

export function breadcrumbJsonLd(locale: Locale, trail: { name: string; path: string }[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(localePath(locale, crumb.path)),
    })),
  };
}
