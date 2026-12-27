import styles from './DemoNotice.module.scss';
/** Tells visitors that the property and its contact details are fictional. */
export function DemoNotice({ text }: { text: string }) {
  return (
    <p role="note" className={styles.demoNotice}>
      {text}
    </p>
  );
}
