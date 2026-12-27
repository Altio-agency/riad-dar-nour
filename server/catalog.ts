import { offers as allOffers } from '@/data/offers';
import { rooms as allRooms } from '@/data/rooms';
import type { Offer, Room } from '@/types';
import { sharedDatabase } from './db';

/**
 * Reads admin changes. Without a database the site uses its files.
 * A database that does not answer is an error on purpose: Next.js then keeps the last good page,
 * instead of showing an old price or a hidden room.
 */
async function overrides() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  const db = await sharedDatabase(url);
  const [rooms, offers] = await Promise.all([db.roomOverride.findMany(), db.offerOverride.findMany()]);
  return { rooms, offers };
}

export async function getRooms(): Promise<Room[]> {
  const saved = await overrides();
  return allRooms.flatMap((room) => {
    const row = saved?.rooms.find((item) => item.slug === room.slug);
    if (!row) return [room];
    if (!row.visible) return [];
    const price = row.priceCents / 100;
    // The comparison price is only true for the original price.
    return [{ ...room, price, otaPrice: price === room.price ? room.otaPrice : undefined }];
  });
}

export async function getOffers(today = new Date().toISOString().slice(0, 10)): Promise<Offer[]> {
  const saved = await overrides();
  return allOffers.flatMap((offer) => {
    const row = saved?.offers.find((item) => item.slug === offer.slug);
    const merged = row ? { ...offer, validTo: row.validTo } : offer;
    return (row?.visible ?? true) && merged.validTo >= today ? [merged] : [];
  });
}
