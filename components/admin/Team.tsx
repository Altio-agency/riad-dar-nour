'use client';

import type { FormEvent } from 'react';
import { call, type Me } from './api';
import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useList } from './useList';
import { useTask } from './useTask';

interface Person {
  id: string;
  email: string;
  role: string;
  totpEnabled: boolean;
}

export function Team({ me }: { me: Me }) {
  const { data, error, reload } = useList<Person[]>('/users');
  const { busy, message, run } = useTask();

  const add = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (await run(() => call('/users', 'POST', Object.fromEntries(new FormData(form))), 'Account created.')) {
      form.reset();
      reload();
    }
  };

  return (
    <section>
      <h1 className={styles.adminTitle}>Team</h1>
      <Notice message={error ? { text: error, bad: true } : message} />
      <ul className={styles.adminList}>
        {data?.map((person) => (
          <li key={person.id} className={styles.adminRow}>
            <span>
              {person.email}, {person.role}, two-step {person.totpEnabled ? 'on' : 'off'}
            </span>
            {person.email !== me.email ? (
              <button
                className={styles.adminButtonQuiet}
                disabled={busy}
                onClick={async () => {
                  if (!window.confirm(`Delete the account of ${person.email}?`)) return;
                  if (await run(() => call(`/users/${person.id}`, 'DELETE'), 'Account deleted.')) reload();
                }}
              >
                Delete {person.email}
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      <form onSubmit={add} className={styles.adminCard}>
        <h2 className={styles.adminSubtitle}>Add a person</h2>
        <label className={styles.adminField}>
          Email
          <input className={styles.adminInput} name="email" type="email" required />
        </label>
        <label className={styles.adminField}>
          First password, at least 12 characters. They change it when they sign in.
          <input
            className={styles.adminInput}
            name="password"
            type="password"
            autoComplete="new-password"
            minLength={12}
            required
          />
        </label>
        <label className={styles.adminField}>
          Role
          <select className={styles.adminInput} name="role">
            <option value="staff">Staff: enquiries only</option>
            <option value="owner">Owner: everything</option>
          </select>
        </label>
        <button className={styles.adminButton} disabled={busy}>
          Create account
        </button>
      </form>
    </section>
  );
}
