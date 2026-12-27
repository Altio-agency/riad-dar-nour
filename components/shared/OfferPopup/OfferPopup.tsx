'use client';

import Image from 'next/image';
import { useEffect, useId, useState } from 'react';
import { useBooking } from '@/components/providers/BookingProvider';
import { Icon } from '@/components/ui/Icon';
import { usePresence } from '@/lib/hooks';
import type { ImageView } from '@/types';
import styles from './OfferPopup.module.scss';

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
  const { mounted, closing } = usePresence(visible && !isOpen);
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
    <>
      {mounted ? (
        <aside
          role="dialog"
          aria-labelledby={titleId}
          data-closing={closing || undefined}
          inert={closing}
          className={styles.offerPopup}
        >
          <div className={styles.offerPopupInner}>
            {image ? (
              <div className={styles.offerPopupPicture}>
                <Image src={image.src} alt={image.alt} fill sizes="112px" className={styles.offerPopupPhoto} />
              </div>
            ) : null}
            <div className={styles.offerPopupBody}>
              <button type="button" onClick={dismiss} aria-label={labels.close} className={styles.offerPopupClose}>
                <Icon name="close" size={18} />
              </button>
              <p className={styles.offerPopupEyebrow}>{labels.popupLabel}</p>
              <h2 id={titleId} className={styles.offerPopupTitle}>
                {title}
              </h2>
              <p className={styles.offerPopupDescription}>{description}</p>
              {code ? (
                <button
                  type="button"
                  onClick={copy}
                  className={styles.offerPopupCodeButton}
                  aria-label={`${labels.copyCode}: ${code}`}
                >
                  <span>
                    <span className={styles.offerPopupCodeLabel}>{labels.code} </span>
                    <span className={styles.offerPopupCodeValue}>{code}</span>
                  </span>
                  <span className={styles.offerPopupCodeStatus} aria-live="polite">
                    {copied ? labels.copied : labels.copyCode}
                  </span>
                </button>
              ) : null}
              <div className={styles.offerPopupActions}>
                <button
                  type="button"
                  onClick={() => {
                    dismiss();
                    open({ offer: { title, code, minNights } });
                  }}
                  className={styles.offerPopupClaimButton}
                >
                  {labels.claim}
                </button>
                <button type="button" onClick={dismiss} className={styles.offerPopupDismissButton}>
                  {labels.popupDismiss}
                </button>
              </div>
            </div>
          </div>
        </aside>
      ) : null}
    </>
  );
}
