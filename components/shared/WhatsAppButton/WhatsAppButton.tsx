import { Icon } from '@/components/ui/Icon';
import { cn, whatsappUrl } from '@/lib/utils';
import styles from './WhatsAppButton.module.scss';

export interface WhatsAppButtonProps {
  /** International number, digits only. */
  number: string;
  /** Pre-filled first message. */
  message?: string;
  /** Accessible label and tooltip text. */
  label?: string;
  className?: string;
}

/** Floating WhatsApp shortcut. Sits above the StickyMobileBookingBar on small screens. */
export function WhatsAppButton({
  number,
  message = 'Hello! I have a question about my stay.',
  label = 'Chat with us on WhatsApp',
  className,
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrl(message, number)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(styles.whatsAppButton, className)}
    >
      <Icon name="whatsapp" size={26} strokeWidth={1.6} />
      <span className={styles.whatsAppButtonLabel}>{label}</span>
    </a>
  );
}
