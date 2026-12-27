'use client';

import type { FormEvent } from 'react';
import { call } from './api';
import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useList } from './useList';
import { useTask } from './useTask';

interface CatalogData {
  rooms: { slug: string; name: string; priceCents: number; visible: boolean }[];
  offers: { slug: string; name: string; validTo: string; visible: boolean }[];
}

export function Catalog() {
  const { data, error, reload } = useList<CatalogData>('/catalog');
  const { busy, message, run } = useTask();

  const save = (path: string, read: (form: FormData) => object) => async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = read(new FormData(event.currentTarget));
    if (await run(() => call(path, 'PUT', body), 'Saved. The website shows it within 5 minutes.')) reload();
  };

  return (
    <section>
      <h1 className={styles.adminTitle}>Rooms and offers</h1>
      <Notice message={error ? { text: error, bad: true } : message} />
      <ul className={styles.adminList}>
        {data?.rooms.map((room) => (
          <li key={room.slug}>
            <form
              className={styles.adminRow}
              onSubmit={save(`/rooms/${room.slug}`, (form) => ({
                priceCents: Math.round(Number(form.get('price')) * 100),
                visible: form.has('visible'),
              }))}
            >
              <h2 className={styles.adminSubtitle}>{room.name}</h2>
              <label className={styles.adminField}>
                Price per night, euros
                <input
                  className={styles.adminInput}
                  name="price"
                  type="number"
                  min={1}
                  step={1}
                  defaultValue={room.priceCents / 100}
                  required
                />
              </label>
              <label className={styles.adminCheck}>
                <input type="checkbox" name="visible" defaultChecked={room.visible} /> Show on the website
              </label>
              <button className={styles.adminButton} disabled={busy}>
                Save {room.name}
              </button>
            </form>
          </li>
        ))}
        {data?.offers.map((offer) => (
          <li key={offer.slug}>
            <form
              className={styles.adminRow}
              onSubmit={save(`/offers/${offer.slug}`, (form) => ({
                validTo: form.get('validTo'),
                visible: form.has('visible'),
              }))}
            >
              <h2 className={styles.adminSubtitle}>{offer.name}</h2>
              <label className={styles.adminField}>
                Last day
                <input className={styles.adminInput} name="validTo" type="date" defaultValue={offer.validTo} required />
              </label>
              <label className={styles.adminCheck}>
                <input type="checkbox" name="visible" defaultChecked={offer.visible} /> Show on the website
              </label>
              <button className={styles.adminButton} disabled={busy}>
                Save offer
              </button>
            </form>
          </li>
        ))}
      </ul>
    </section>
  );
}
