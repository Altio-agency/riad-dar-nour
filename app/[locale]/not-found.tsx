import { getLocale, getMessages } from 'next-intl/server';
import { Button } from '@/components/ui/Button';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import type { Messages } from '@/types/labels';
import styles from './not-found.module.scss';

export default async function NotFound() {
  await getLocale();
  const ui = (await getMessages()) as unknown as Messages;

  return (
    <section className={styles.notFound}>
      <ZelligePattern opacity={0.07} size={84} className={styles.notFoundPattern} />
      <div className={styles.notFoundColumn}>
        <ArchFrame variant="horseshoe" aspect="3 / 4" outlined className={styles.notFoundArch}>
          <div className={styles.notFoundGrid}>404</div>
        </ArchFrame>
        <h1 className={styles.notFoundTitle}>{ui.notFound.title}</h1>
        <p className={styles.notFoundText}>{ui.notFound.text}</p>
        <Button href="/" variant="light" shape="arch" icon="arrow" className={styles.notFoundCtaAction}>
          {ui.notFound.cta}
        </Button>
      </div>
    </section>
  );
}
