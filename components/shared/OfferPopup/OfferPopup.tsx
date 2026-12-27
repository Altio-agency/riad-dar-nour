'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useState } from 'react';
import { useBooking } from '@/components/providers/BookingProvider';
import { Icon } from '@/components/ui/Icon';
import type { ImageView } from '@/types';

export interface OfferPopupLabels {
  popupLabel: string;
  popupDismiss: string;
  claim: string;
  code: string;
  copyCode: string;
  copied: string;
  close: string;
}

export interface OfferPopupProps {
  enabled?: boolean;
  /** Milliseconds before the popup slides in. */
  delayMs?: number;
  /** Days to wait before showing it again once dismissed. */
  snoozeDays?: number;
  title?: string;
  description?: string;
  code?: string;
  minNights?: number;
  image?: ImageView;
  labels?: OfferPopupLabels;
  storageKey?: string;
}

const defaultLabels: OfferPopupLabels = {
  popupLabel: 'Special offer',
  popupDismiss: 'No thank you',
  claim: 'Claim this offer',
  code: 'Code',
  copyCode: 'Copy code',
  copied: 'Copied',
  close: 'Close',
};

/**
 * A soft, non-blocking "book direct" card in the corner of the screen.
 * Toggle it with `offerPopup.enabled` in site.config.ts.
 */
export function OfferPopup({
  enabled = true,
  delayMs = 15000,
  snoozeDays = 7,
  title = '',
  description = '',
  code = '',
  minNights,
  image,
  labels = defaultLabels,
  storageKey = 'courtyard-offer-dismissed',
}: OfferPopupProps) {
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const { open, isOpen } = useBooking();
  const reduce = useReducedMotion();
  const titleId = useId();

  useEffect(() => {
    if (!enabled) return;
    try {
      const dismissed = Number(window.localStorage.getItem(storageKey) ?? 0);
      if (dismissed && Date.now() - dismissed < snoozeDays * 86_400_000) return;
    } catch {
      /* storage unavailable: show once per page view */
    }
    const timer = window.setTimeout(() => setVisible(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [enabled, delayMs, snoozeDays, storageKey]);

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(storageKey, String(Date.now()));
    } catch {
      /* ignore */
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <AnimatePresence>
      {visible && !isOpen ? (
        <motion.aside
          role="dialog"
          aria-labelledby={titleId}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-24 z-[45] overflow-hidden rounded-xl border border-line bg-surface text-ink shadow-2xl sm:inset-x-auto sm:start-6 sm:w-[24rem] md:bottom-6"
        >
          <div className="flex">
            {image ? (
              <div className="relative hidden w-28 shrink-0 sm:block">
                <Image src={image.src} alt={image.alt} fill sizes="112px" className="object-cover" />
              </div>
            ) : null}
            <div className="relative flex-1 p-5">
              <button
                type="button"
                onClick={dismiss}
                aria-label={labels.close}
                className="absolute end-2 top-2 grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-ink/5 hover:text-ink"
              >
                <Icon name="close" size={18} />
              </button>
              <p className="eyebrow">{labels.popupLabel}</p>
              <h2 id={titleId} className="mt-2 pe-8 font-heading text-2xl leading-tight">
                {title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description}</p>
              {code ? (
                <button
                  type="button"
                  onClick={copy}
                  className="mt-4 flex w-full items-center justify-between rounded-md border border-dashed border-brass min-h-11 px-3 py-2 text-sm transition-colors hover:bg-brass/10"
                  aria-label={`${labels.copyCode}: ${code}`}
                >
                  <span>
                    <span className="text-ink-soft">{labels.code} </span>
                    <span className="font-medium tracking-widest">{code}</span>
                  </span>
                  <span className="text-xs text-accent-text" aria-live="polite">
                    {copied ? labels.copied : labels.copyCode}
                  </span>
                </button>
              ) : null}
              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    dismiss();
                    open({ offer: { title, code, minNights } });
                  }}
                  className="rounded-t-[999px] rounded-b-md bg-accent min-h-11 px-4 pb-2 pt-2.5 text-sm font-medium text-on-accent transition-colors hover:bg-accent/90"
                >
                  {labels.claim}
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="min-h-11 text-sm text-ink-soft underline-offset-4 hover:underline"
                >
                  {labels.popupDismiss}
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
