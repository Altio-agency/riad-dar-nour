'use client';

import { useCallback, useEffect, useState } from 'react';
import { siteConfig } from '@/config/site.config';
import { cn } from '@/lib/utils';
import { call, type Me } from './api';
import styles from './admin.module.scss';
import { Catalog } from './Catalog';
import { Enquiries } from './Enquiries';
import { History } from './History';
import { PasswordForm } from './PasswordForm';
import { SignIn } from './SignIn';
import { Team } from './Team';
import { TwoStep } from './TwoStep';

type Tab = 'Enquiries' | 'Rooms and offers' | 'Team' | 'History' | 'My account';

/** The whole admin: sign-in, then one tab per task. The server checks every right again. */
export function AdminApp() {
  const [me, setMe] = useState<Me | null | undefined>(undefined);
  const [tab, setTab] = useState<Tab>('Enquiries');

  const load = useCallback(
    () =>
      call<Me>('/me').then(
        (data) => setMe(data),
        () => setMe(null),
      ),
    [],
  );
  useEffect(() => {
    void load();
  }, [load]);

  if (me === undefined) return <p className={styles.adminGate}>Loading…</p>;
  if (me === null) return <SignIn onDone={load} />;
  if (me.mustChange) {
    return (
      <main className={styles.adminGate}>
        <h1 className={styles.adminTitle}>Welcome</h1>
        <PasswordForm onDone={load} />
      </main>
    );
  }

  const tabs: Tab[] =
    me.role === 'owner'
      ? ['Enquiries', 'Rooms and offers', 'Team', 'History', 'My account']
      : ['Enquiries', 'My account'];

  return (
    <>
      <header className={styles.adminHeader}>
        <strong>{siteConfig.name}</strong>
        <nav aria-label="Admin" className={styles.adminTabs}>
          {tabs.map((name) => (
            <button
              key={name}
              aria-current={name === tab ? 'page' : undefined}
              className={cn(styles.adminTab, name === tab && styles.adminTabIsActive)}
              onClick={() => setTab(name)}
            >
              {name}
            </button>
          ))}
        </nav>
        <button className={styles.adminTab} onClick={() => call('/logout', 'POST').finally(() => setMe(null))}>
          Sign out
        </button>
      </header>
      <main className={styles.adminMain}>
        {tab === 'Enquiries' ? <Enquiries me={me} /> : null}
        {tab === 'Rooms and offers' ? <Catalog /> : null}
        {tab === 'Team' ? <Team me={me} /> : null}
        {tab === 'History' ? <History /> : null}
        {tab === 'My account' ? (
          <section>
            <h1 className={styles.adminTitle}>My account</h1>
            <TwoStep me={me} onChange={load} />
            <PasswordForm />
          </section>
        ) : null}
      </main>
    </>
  );
}
