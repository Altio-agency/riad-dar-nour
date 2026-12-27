'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useFocusTrap, useIsRtl, useLockBodyScroll } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import { Icon } from '../Icon';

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

/** Accessible dialog: portal, focus trap, Escape to close, scroll lock and calm motion. */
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
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const reduce = useReducedMotion();
  const rtl = useIsRtl();

  useEffect(() => setMounted(true), []);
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

  if (!mounted) return null;

  const sideOffset = rtl ? '-100%' : '100%';
  const panelMotion =
    variant === 'side'
      ? { initial: { x: sideOffset }, animate: { x: 0 }, exit: { x: sideOffset } }
      : variant === 'full'
        ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
        : { initial: { opacity: 0, y: 24, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 16, scale: 0.98 } };

  return createPortal(
    <AnimatePresence>
      {open ? (
        <div
          className={cn(
            'fixed inset-0 z-[100]',
            variant === 'center' && 'flex items-end justify-center p-3 sm:items-center sm:p-6',
          )}
          role="presentation"
        >
          <motion.div
            className="absolute inset-0 bg-overlay/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descId : undefined}
            tabIndex={-1}
            {...panelMotion}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'plaster flex flex-col overflow-hidden bg-canvas text-ink shadow-2xl outline-none',
              variant === 'center' && 'relative max-h-[92svh] w-full max-w-2xl rounded-xl',
              variant === 'side' && 'absolute inset-y-0 end-0 w-full max-w-xl',
              (variant === 'full' || variant === 'bare') && 'absolute inset-0',
              variant === 'bare' && 'bg-overlay/95 text-sand',
              className,
            )}
          >
            {variant !== 'bare' ? (
              <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-5 sm:px-8">
                <div>
                  <h2 id={titleId} className={cn('text-display-sm', hideTitle && 'sr-only')}>
                    {title}
                  </h2>
                  {description ? (
                    <p id={descId} className="mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                      {description}
                    </p>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="-me-2 grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-ink/5"
                  aria-label={closeLabel}
                >
                  <Icon name="close" size={22} />
                </button>
              </div>
            ) : (
              <h2 id={titleId} className="sr-only">
                {title}
              </h2>
            )}
            <div className={cn('flex-1 overflow-y-auto', variant !== 'bare' && 'px-6 py-6 sm:px-8')}>{children}</div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
