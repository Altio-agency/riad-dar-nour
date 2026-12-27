'use client';

import { useState, type FormEvent } from 'react';
import { call, type Me } from './api';
import styles from './admin.module.scss';
import { Notice } from './Notice';
import { useTask } from './useTask';

export function TwoStep({ me, onChange }: { me: Me; onChange: () => void }) {
  const [secret, setSecret] = useState('');
  const { busy, message, run } = useTask();

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = new FormData(event.currentTarget).get('code');
    const done = await run(
      () => call(me.totpEnabled ? '/two-step/disable' : '/two-step/enable', 'POST', { code }),
      me.totpEnabled ? 'Two-step sign-in is off.' : 'Two-step sign-in is on.',
    );
    if (done) {
      setSecret('');
      onChange();
    }
  };

  return (
    <form onSubmit={submit} className={styles.adminCard}>
      <h2 className={styles.adminSubtitle}>Two-step sign-in: {me.totpEnabled ? 'on' : 'off'}</h2>
      {!me.totpEnabled && !secret ? (
        <button
          type="button"
          className={styles.adminButton}
          disabled={busy}
          onClick={() => run(async () => setSecret((await call<{ secret: string }>('/two-step/start', 'POST')).secret))}
        >
          Set up
        </button>
      ) : null}
      {secret ? (
        <p>
          Add this key to your authenticator app: <code className={styles.adminCode}>{secret}</code>
        </p>
      ) : null}
      {me.totpEnabled || secret ? (
        <>
          <label className={styles.adminField}>
            Six-digit code from the app
            <input
              className={styles.adminInput}
              name="code"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={7}
              required
            />
          </label>
          <button className={styles.adminButton} disabled={busy}>
            {me.totpEnabled ? 'Turn off' : 'Turn on'}
          </button>
        </>
      ) : null}
      <Notice message={message} />
    </form>
  );
}
