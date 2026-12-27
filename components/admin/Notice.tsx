import { cn } from '@/lib/utils';
import styles from './admin.module.scss';

/** Result of an action, read aloud by screen readers. */
export function Notice({ message }: { message: { text: string; bad: boolean } | null }) {
  return (
    <p role="status" className={cn(styles.adminNotice, message?.bad && styles.adminNoticeIsBad)}>
      {message?.text}
    </p>
  );
}
