'use client';

import type { FormEvent } from 'react';
import { call } from './api';
import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useTask } from './useTask';

export function SignIn({ onDone }: { onDone: () => void }) {
  const { busy, message, run } = useTask();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    if (await run(() => call('/login', 'POST', fields))) onDone();
  };

  return (
    <main className={styles.adminGate}>
      <form onSubmit={submit} className={styles.adminCard}>
        <h1 className={styles.adminTitle}>Sign in</h1>
        <label className={styles.adminField}>
          Email
          <input className={styles.adminInput} name="email" type="email" autoComplete="username" required />
        </label>
        <label className={styles.adminField}>
          Password
          <input
            className={styles.adminInput}
            name="password"
            type="password"
            autoComplete="current-password"
            required
          />
        </label>
        <label className={styles.adminField}>
          Six-digit code, if you use two-step sign-in
          <input
            className={styles.adminInput}
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={7}
          />
        </label>
        <Notice message={message} />
        <button className={styles.adminButton} disabled={busy}>
          Sign in
        </button>
      </form>
    </main>
  );
}
