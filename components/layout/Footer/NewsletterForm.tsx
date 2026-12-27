'use client';

import { useId, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';
import styles from './NewsletterForm.module.scss';

export interface NewsletterFormLabels {
  emailLabel: string;
  emailPlaceholder: string;
  subscribe: string;
  subscribed: string;
  subscribeError: string;
  newsletterFailed: string;
}

export interface NewsletterFormProps {
  labels: NewsletterFormLabels;
  /** POST endpoint receiving JSON { email }. */
  endpoint: string;
  className?: string;
}

export function NewsletterForm({ labels, endpoint, className }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error' | 'failed'>('idle');
  const id = useId();

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <label htmlFor={`${id}-email`} className={styles.newsletterFormHiddenLabel}>
        {labels.emailLabel}
      </label>
      <div className={styles.newsletterFormRow}>
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'idle') setStatus('idle');
          }}
          placeholder={labels.emailPlaceholder}
          aria-invalid={status === 'error'}
          aria-describedby={`${id}-status`}
          className={styles.newsletterFormInput}
        />
        <button type="submit" disabled={status === 'sending'} className={styles.newsletterFormButton}>
          {labels.subscribe}
          <Icon name="arrow" size={16} />
        </button>
      </div>
      <p
        id={`${id}-status`}
        role="status"
        className={cn(
          styles.newsletterFormText,
          status === 'error' || status === 'failed'
            ? styles.newsletterFormTextIsError
            : styles.newsletterFormTextIsNeutral,
        )}
      >
        {status === 'done'
          ? labels.subscribed
          : status === 'error'
            ? labels.subscribeError
            : status === 'failed'
              ? labels.newsletterFailed
              : ''}
      </p>
    </form>
  );
}
