'use client';

import { useState } from 'react';
import { call, type Me } from './api';
import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useList } from './useList';
import { useTask } from './useTask';

interface Enquiry {
  id: string;
  createdAt: string;
  status: string;
  note: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomSlug: string | null;
  offer: string | null;
  locale: string;
}

const statuses = ['new', 'answered', 'closed'];

export function Enquiries({ me }: { me: Me }) {
  const [status, setStatus] = useState('new');
  const [page, setPage] = useState(1);
  const list = useList<{ items: Enquiry[]; total: number; pages: number }>(
    `/enquiries?page=${page}${status ? `&status=${status}` : ''}`,
  );
  const { busy, message, run } = useTask();
  const change = async (id: string, body: object) => {
    if (await run(() => call(`/enquiries/${id}`, 'PATCH', body), 'Saved.')) list.reload();
  };

  return (
    <section>
      <div className={styles.adminBar}>
        <h1 className={styles.adminTitle}>Enquiries</h1>
        <label className={styles.adminField}>
          Show
          <select
            className={styles.adminInput}
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
          >
            <option value="">All</option>
            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <Notice message={list.error ? { text: list.error, bad: true } : message} />
      {list.data?.items.length === 0 ? <p>No enquiries here.</p> : null}
      <ul className={styles.adminList}>
        {list.data?.items.map((item) => (
          <li key={item.id} className={styles.adminCard}>
            <div className={styles.adminBar}>
              <h2 className={styles.adminSubtitle}>{item.name}</h2>
              <time dateTime={item.createdAt}>{new Date(item.createdAt).toLocaleString('en-GB')}</time>
            </div>
            <p>
              {item.checkIn} to {item.checkOut}, {item.adults} adults, {item.children} children,{' '}
              {item.roomSlug ?? 'any room'}
              {item.offer ? `, offer ${item.offer}` : ''}, language {item.locale}
            </p>
            <p>
              <a className={styles.adminLink} href={`mailto:${encodeURIComponent(item.email).replace('%40', '@')}`}>
                {item.email}
              </a>{' '}
              {item.phone}
            </p>
            {item.message ? <p className={styles.adminMessage}>{item.message}</p> : null}
            <div className={styles.adminBar}>
              <label className={styles.adminField}>
                Status
                <select
                  className={styles.adminInput}
                  value={item.status}
                  disabled={busy}
                  onChange={(event) => change(item.id, { status: event.target.value })}
                >
                  {statuses.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className={styles.adminField}>
                Private note
                <input
                  className={styles.adminInput}
                  defaultValue={item.note}
                  maxLength={180}
                  onBlur={(event) => event.target.value !== item.note && change(item.id, { note: event.target.value })}
                />
              </label>
              {me.role === 'owner' ? (
                <button
                  className={styles.adminButtonQuiet}
                  disabled={busy}
                  onClick={async () => {
                    if (!window.confirm(`Delete the enquiry from ${item.name}? This cannot be undone.`)) return;
                    if (await run(() => call(`/enquiries/${item.id}`, 'DELETE'), 'Deleted.')) list.reload();
                  }}
                >
                  Delete
                </button>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      {list.data && list.data.pages > 1 ? (
        <nav aria-label="Pages" className={styles.adminBar}>
          <button className={styles.adminButtonQuiet} disabled={page <= 1} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span>
            Page {page} of {list.data.pages}
          </span>
          <button
            className={styles.adminButtonQuiet}
            disabled={page >= list.data.pages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </nav>
      ) : null}
    </section>
  );
}
