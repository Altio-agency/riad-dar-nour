'use client';

import { useId, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/utils';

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
      <label htmlFor={`${id}-email`} className="sr-only">
        {labels.emailLabel}
      </label>
      <div className="flex items-center gap-2 border-b border-sand/30 pb-2 transition-colors focus-within:border-brass">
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
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-sand placeholder:text-sand/60 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="flex shrink-0 items-center gap-2 text-sm font-medium text-brass transition-colors hover:text-sand disabled:opacity-60"
        >
          {labels.subscribe}
          <Icon name="arrow" size={16} />
        </button>
      </div>
      <p
        id={`${id}-status`}
        role="status"
        className={cn(
          'mt-3 min-h-[1.25rem] text-sm',
          status === 'error' || status === 'failed' ? 'text-glow' : 'text-sand/75',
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
