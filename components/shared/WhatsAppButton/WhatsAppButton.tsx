'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Icon } from '@/components/ui/Icon';
import { cn, whatsappUrl } from '@/lib/utils';

export interface WhatsAppButtonProps {
  /** International number, digits only. */
  number?: string;
  /** Pre-filled first message. */
  message?: string;
  /** Accessible label and tooltip text. */
  label?: string;
  className?: string;
}

/** Floating WhatsApp shortcut. Sits above the StickyMobileBookingBar on small screens. */
export function WhatsAppButton({
  number = '212600000000',
  message = 'Hello! I have a question about my stay.',
  label = 'Chat with us on WhatsApp',
  className,
}: WhatsAppButtonProps) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={whatsappUrl(message, number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      initial={reduce ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group fixed bottom-24 end-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1F7A4D] text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)] transition-transform hover:scale-105 md:bottom-6 md:end-6',
        className,
      )}
    >
      <Icon name="whatsapp" size={26} strokeWidth={1.6} />
      <span className="pointer-events-none absolute end-full me-3 hidden whitespace-nowrap rounded-full bg-ink px-4 py-2 text-sm text-canvas opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:block">
        {label}
      </span>
    </motion.a>
  );
}
