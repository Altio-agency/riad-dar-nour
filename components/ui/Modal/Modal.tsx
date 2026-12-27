'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap, useLockBodyScroll, useMounted, usePresence } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import { Icon } from '../Icon';
import styles from './Modal.module.scss';

export type ModalVariant = 'center' | 'side' | 'full' | 'bare';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Dialog title — shown as a heading and used as the accessible name. */
  title?: string;
  /** Visually hide the title while keeping it for screen readers. */
  hideTitle?: boolean;
  description?: string;
  children?: ReactNode;
  /** 'side' slides in from the inline end (right in LTR, left in RTL). */
  variant?: ModalVariant;
  closeLabel?: string;
  className?: string;
}

/** Accessible dialog: portal, focus trap, Escape to close, scroll lock and calm  */
export function Modal({
  open,
  onClose,
  title = 'Dialog',
  hideTitle = false,
  description,
  children,
  variant = 'center',
  closeLabel = 'Close',
  className,
}: ModalProps) {
  const mounted = useMounted();
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const { mounted: present, closing } = usePresence(open);

  useLockBodyScroll(open);
  useFocusTrap(panelRef, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!mounted || !present) return null;

  return createPortal(
    <div className={cn(styles.modal, variant === 'center' && styles.modalIsCenter)} role="presentation">
      <div className={styles.modalBackdrop} data-closing={closing || undefined} onClick={onClose} aria-hidden />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        data-closing={closing || undefined}
        inert={closing}
        className={cn(
          styles.modalPanel,
          variant === 'center' && styles.modalPanelIsCenter,
          variant === 'side' && styles.modalPanelIsSide,
          (variant === 'full' || variant === 'bare') && styles.modalPanelIsFull,
          variant === 'bare' && styles.modalPanelIsBare,
          className,
        )}
      >
        {variant !== 'bare' ? (
          <div className={styles.modalTop}>
            <div>
              <h2 id={titleId} className={cn(styles.modalTitle, hideTitle && styles.modalTitleIsHidden)}>
                {title}
              </h2>
              {description ? (
                <p id={descId} className={styles.modalDescription}>
                  {description}
                </p>
              ) : null}
            </div>
            <button type="button" onClick={onClose} className={styles.modalClose} aria-label={closeLabel}>
              <Icon name="close" size={22} />
            </button>
          </div>
        ) : (
          <h2 id={titleId} className={styles.modalTitleIsHidden}>
            {title}
          </h2>
        )}
        <div className={cn(styles.modalBody, variant !== 'bare' && styles.modalBodyIsPadded)}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}
