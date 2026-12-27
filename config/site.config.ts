import type { BookingWidgetProvider, CurrencyCode, LocalizedText, SocialPlatform } from '@/types';

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl: string =
  process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

/**
 * Everything that identifies the property. Change this file, theme.config.ts
 * and the files in /data to rebrand the template.
 */
export const siteConfig = {
  /**
   * True while the property is fictional or the contact details are examples.
   * Shows a notice and stops forms from sending guest data to placeholder contacts.
   */
  demo: true as boolean,

  name: 'Riad Dar Nour',
  shortName: 'Dar Nour',
  /** Public address. Set NEXT_PUBLIC_SITE_URL to use your own domain. */
  url: siteUrl,
  tagline: {
    en: 'A house of light in the Marrakech medina',
    fr: 'Une maison de lumière au cœur de la médina de Marrakech',
    es: 'Una casa de luz en la medina de Marrakech',
    ar: 'بيت من نور في قلب مدينة مراكش العتيقة',
  } satisfies LocalizedText,
  description: {
    en: 'Riad Dar Nour is a six-room boutique riad around a courtyard of orange trees, a few steps from the souks of Marrakech.',
    fr: 'Riad Dar Nour est un riad de charme de six chambres autour d’un patio d’orangers, à quelques pas des souks de Marrakech.',
    es: 'Riad Dar Nour es un riad boutique de seis habitaciones en torno a un patio de naranjos, a unos pasos de los zocos de Marrakech.',
    ar: 'رياض دار نور رياض فاخر من ست غرف حول فناء من أشجار البرتقال، على بعد خطوات من أسواق مراكش.',
  } satisfies LocalizedText,

  logo: {
    /** Wordmark text. Set `src` to an image path to use a graphic logo instead. */
    wordmark: 'Dar Nour',
    sub: 'Riad · Marrakech',
    src: '' as string,
  },

  contact: {
    /** .example is a reserved ending: mail to it can never reach a real person. */
    email: 'stay@riad-dar-nour.example',
    phone: '+212 524 00 00 00',
    /** International format, digits only. Empty hides every WhatsApp button and link. */
    whatsapp: '' as string,
    address: {
      street: '12 Derb el Ma, Mouassine',
      city: 'Marrakech',
      region: 'Marrakech-Safi',
      postalCode: '40000',
      country: 'MA',
      countryName: 'Morocco',
    },
    geo: { lat: 31.6311, lng: -7.9897 },
  },

  /** Add only accounts the property owns, e.g. { platform: 'instagram', url: 'https://…', label: 'Instagram' }. */
  social: [] as { platform: SocialPlatform; url: string; label: string }[],

  map: {
    /** Google Maps embed URL (Share → Embed a map). */
    embedUrl:
      'https://www.google.com/maps?q=31.6311,-7.9897&z=17&output=embed',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=31.6311,-7.9897',
  },

  hotel: {
    starRating: 5,
    roomCount: 6,
    checkInTime: '14:00',
    checkOutTime: '12:00',
    priceRange: '€€€',
    languages: ['English', 'French', 'Spanish', 'Arabic'],
  },

  booking: {
    /**
     * 'enquiry' — AvailabilityForm sends the enquiry, or prepares it for WhatsApp or email.
     * 'widget'  — BookingPanel embeds your channel-manager booking engine.
     */
    mode: 'enquiry' as 'enquiry' | 'widget',
    widget: {
      provider: 'beds24' as BookingWidgetProvider,
      /**
       * Booking engine URL. Placeholders {checkIn} {checkOut} {adults}
       * {children} are replaced with the guest's selection (YYYY-MM-DD).
       * Beds24:    https://beds24.com/booking2.php?propid=XXXX&checkin={checkIn}&checkout={checkOut}&numadult={adults}&numchild={children}
       * Cloudbeds: https://hotels.cloudbeds.com/reservation/XXXX#checkin={checkIn}&checkout={checkOut}&adults={adults}&kids={children}
       * Lodgify:   https://checkout.lodgify.com/XXXX/en/#/YYYY?arrival={checkIn}&departure={checkOut}&adults={adults}&children={children}
       */
      url: '' as string,
    },
    /**
     * Form endpoint that forwards the enquiry by email (Formspree, Basin,
     * Getform or your own API route). When empty, the guest is offered
     * WhatsApp and email buttons with the message already written.
     */
    enquiryEndpoint: '' as string,
    maxAdults: 8,
    maxChildren: 6,
    minNights: 1,
  },

  currency: {
    base: 'EUR' as CurrencyCode,
    supported: ['EUR', 'MAD', 'USD', 'GBP'] as CurrencyCode[],
    /** Approximate rates from the base currency. Update periodically. */
    rates: { EUR: 1, MAD: 10.8, USD: 1.08, GBP: 0.85 } as Record<CurrencyCode, number>,
  },

  offerPopup: {
    enabled: true,
    /** Slug of the offer in data/offers.ts shown in the popup. */
    offerSlug: 'book-direct',
    delayMs: 15000,
    /** Days before the popup is shown again after being dismissed. */
    snoozeDays: 7,
  },

  newsletter: {
    /** POST endpoint receiving { email }. Empty hides the newsletter form. */
    endpoint: '' as string,
  },

  /** Which pages appear where. Keys match lib/routes.ts; labels come from messages/*.json → nav. */
  navigation: {
    primary: ['rooms', 'experiences', 'dining', 'about', 'offers', 'location'],
    menu: ['home', 'rooms', 'experiences', 'dining', 'about', 'gallery', 'offers', 'location', 'faq', 'contact'],
    footer: ['rooms', 'experiences', 'dining', 'about', 'gallery', 'offers', 'location', 'faq', 'contact'],
  },
} as const;

export type SiteConfig = typeof siteConfig;
