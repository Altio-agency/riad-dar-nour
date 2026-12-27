'use client';

import type { FormEvent } from 'react';
import { call } from './api';
import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useTask } from './useTask';

export function PasswordForm({ onDone }: { onDone?: () => void }) {
  const { busy, message, run } = useTask();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { current, next, repeat } = Object.fromEntries(new FormData(form));
    const saved = await run(async () => {
      if (next !== repeat) throw new Error('The two new passwords are different.');
      await call('/password', 'POST', { current, next });
    }, 'Password changed. Other devices are signed out.');
    if (saved) {
      form.reset();
      onDone?.();
    }
  };

  return (
    <form onSubmit={submit} className={styles.adminCard}>
      <h2 className={styles.adminSubtitle}>Choose a new password</h2>
      <label className={styles.adminField}>
        Current password
        <input className={styles.adminInput} name="current" type="password" autoComplete="current-password" required />
      </label>
      <label className={styles.adminField}>
        New password, at least 12 characters
        <input
          className={styles.adminInput}
          name="next"
          type="password"
          autoComplete="new-password"
          minLength={12}
          maxLength={128}
          required
        />
      </label>
      <label className={styles.adminField}>
        New password again
        <input className={styles.adminInput} name="repeat" type="password" autoComplete="new-password" required />
      </label>
      <Notice message={message} />
      <button className={styles.adminButton} disabled={busy}>
        Save password
      </button>
    </form>
  );
}
