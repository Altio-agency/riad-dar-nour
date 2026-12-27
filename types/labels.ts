import type en from '@/messages/en.json';

/**
 * UI label groups, typed from the English messages file. Components receive
 * these through a `labels` prop; the English file doubles as their default.
 */
export type Messages = typeof en;

export type NavLabels = Messages['nav'];
export type NavbarLabels = Messages['navbar'];
export type SwitcherLabels = Messages['switchers'];
export type FooterLabels = Messages['footer'];
export type BookingLabels = Messages['booking'];
export type RoomLabels = Messages['rooms'];
export type AmenityLabels = Messages['amenities'];
export type CommonLabels = Messages['common'];
export type ReviewLabels = Messages['reviews'];
export type OfferLabels = Messages['offers'];
export type GalleryLabels = Messages['gallery'];
export type FaqLabels = Messages['faq'];
export type DirectionLabels = Messages['directions'];
export type ContactLabels = Messages['contact'];
export type NotFoundLabels = Messages['notFound'];
