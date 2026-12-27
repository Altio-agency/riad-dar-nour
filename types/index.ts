/* ------------------------------------------------------------------ */
/* Locales & localised content                                         */
/* ------------------------------------------------------------------ */

export const locales = ['en', 'fr', 'es', 'ar'] as const;
export type Locale = (typeof locales)[number];

/**
 * A piece of property-specific text. English is required and used as the
 * fallback for any language that has not been translated yet.
 */
export type LocalizedText = { en: string } & Partial<Record<Exclude<Locale, 'en'>, string>>;

/** Recursively turns every LocalizedText in T into a plain string. */
export type Resolved<T> = T extends LocalizedText
  ? string
  : T extends readonly (infer U)[]
    ? Resolved<U>[]
    : T extends object
      ? { [K in keyof T]: Resolved<T[K]> }
      : T;

/* ------------------------------------------------------------------ */
/* Shared primitives                                                   */
/* ------------------------------------------------------------------ */

export interface ImageAsset {
  src: string;
  alt: LocalizedText;
  width: number;
  height: number;
}

export type ImageView = Resolved<ImageAsset>;

export type CurrencyCode = 'EUR' | 'MAD' | 'USD' | 'GBP';

export interface NavItem {
  href: string;
  label: string;
}

export type SocialPlatform = 'instagram' | 'facebook' | 'tiktok' | 'pinterest' | 'youtube' | 'tripadvisor';

export interface SocialLink {
  platform: SocialPlatform;
  url: string;
  label: string;
}

/* ------------------------------------------------------------------ */
/* Rooms                                                               */
/* ------------------------------------------------------------------ */

export type RoomView = 'courtyard' | 'garden' | 'rooftop' | 'medina';
export type BedType = 'king' | 'queen' | 'twin' | 'family';
export type AmenityKey =
  | 'wifi'
  | 'aircon'
  | 'heating'
  | 'fireplace'
  | 'bathtub'
  | 'rainShower'
  | 'privateTerrace'
  | 'minibar'
  | 'safe'
  | 'hairdryer'
  | 'robes'
  | 'teaSet'
  | 'desk'
  | 'sofaBed';

export interface Room {
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  story: LocalizedText;
  images: ImageAsset[];
  view: RoomView;
  bed: BedType;
  capacity: number;
  size: number; // m²
  floor: LocalizedText;
  /** Direct rate per night in the base currency (see site.config). */
  price: number;
  /** Typical rate on booking platforms, used for PriceComparison. */
  otaPrice?: number;
  amenities: AmenityKey[];
  highlights: LocalizedText[];
  featured?: boolean;
}

export type RoomData = Resolved<Room>;

/* ------------------------------------------------------------------ */
/* Experiences, offers, reviews, FAQ, gallery                          */
/* ------------------------------------------------------------------ */

export interface Experience {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  duration: LocalizedText;
  /** Price per person in the base currency; omit when included. */
  price?: number;
  image: ImageAsset;
  category: LocalizedText;
}

export type ExperienceData = Resolved<Experience>;

export interface Offer {
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  conditions: LocalizedText;
  image: ImageAsset;
  discountPercent?: number;
  /** Fixed package price in the base currency. */
  price?: number;
  minNights?: number;
  code?: string;
  validFrom: string; // ISO date
  validTo: string; // ISO date
  featured?: boolean;
}

export type OfferData = Resolved<Offer>;

export type ReviewSource = 'google' | 'tripadvisor' | 'booking';

export interface Review {
  id: string;
  author: string;
  country: string;
  /** Platform the review was published on. Omit for sample content. */
  source?: ReviewSource;
  /** Rating on a five-point scale. */
  rating: number;
  date: string; // ISO date
  title: string;
  /** Reviews stay in the language they were written in. */
  text: string;
  language: Locale | 'de' | 'it' | 'nl';
}

export interface ReviewSourceSummary {
  source: ReviewSource;
  rating: number;
  scale: 5 | 10;
  count: number;
  url: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  category: 'arrival' | 'stay' | 'booking' | 'dining';
}

export type FaqData = Resolved<FaqItem>;

export type GalleryCategory = 'courtyard' | 'rooms' | 'rooftop' | 'dining' | 'medina';

export interface GalleryImage extends ImageAsset {
  id: string;
  category: GalleryCategory;
}

export type GalleryImageData = Resolved<GalleryImage>;

export interface DirectionStep {
  title: LocalizedText;
  text: LocalizedText;
  image: ImageAsset;
}

export type DirectionStepData = Resolved<DirectionStep>;

export interface Perk {
  icon: IconName;
  title: LocalizedText;
  text: LocalizedText;
}

export type PerkData = Resolved<Perk>;

/* ------------------------------------------------------------------ */
/* Booking                                                             */
/* ------------------------------------------------------------------ */

export interface DateRange {
  checkIn: Date | null;
  checkOut: Date | null;
}

export interface GuestCount {
  adults: number;
  children: number;
}

export interface BookingOffer {
  title: string;
  code?: string;
  minNights?: number;
}

export interface BookingRequest extends DateRange, GuestCount {
  roomSlug?: string;
  /** Offer the guest claimed; it is written into the enquiry. */
  offer?: BookingOffer;
}

export type BookingWidgetProvider = 'beds24' | 'cloudbeds' | 'lodgify' | 'custom';

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

export type IconName =
  | 'arrow'
  | 'arrowLeft'
  | 'chevronDown'
  | 'chevronLeft'
  | 'chevronRight'
  | 'close'
  | 'menu'
  | 'calendar'
  | 'users'
  | 'plus'
  | 'minus'
  | 'star'
  | 'sun'
  | 'moon'
  | 'globe'
  | 'mapPin'
  | 'phone'
  | 'mail'
  | 'whatsapp'
  | 'instagram'
  | 'facebook'
  | 'tiktok'
  | 'pinterest'
  | 'youtube'
  | 'tripadvisor'
  | 'bed'
  | 'ruler'
  | 'eye'
  | 'check'
  | 'tea'
  | 'clock'
  | 'leaf'
  | 'key'
  | 'gift'
  | 'wifi'
  | 'snowflake'
  | 'flame'
  | 'bath'
  | 'shower'
  | 'terrace'
  | 'fridge'
  | 'lock'
  | 'wind'
  | 'robe'
  | 'desk'
  | 'sofa'
  | 'expand'
  | 'compass'
  | 'utensils'
  | 'sparkle';
