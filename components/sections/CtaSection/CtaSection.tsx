import Image from 'next/image';
import { BookButton } from '@/components/booking/BookButton';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';
import styles from './CtaSection.module.scss';

export interface CtaSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  image?: ImageView;
  /** Label of the primary button (opens the BookingPanel). */
  ctaLabel?: string;
  secondary?: { label: string; href: string };
  className?: string;
}

/** Closing invitation: a large doorway arch with the image glowing inside it. */
export function CtaSection({
  eyebrow = 'Your room is waiting',
  title = 'Come and find the light',
  text,
  image,
  ctaLabel = 'Check availability',
  secondary,
  className,
}: CtaSectionProps) {
  return (
    <section className={cn(styles.ctaSection, className)}>
      <ZelligePattern opacity={0.07} size={84} className={styles.ctaSectionPattern} />
      <Container className={styles.ctaSectionInner}>
        <div className={styles.ctaSectionGrid}>
          <Reveal className={styles.ctaSectionText}>
            <p className={styles.ctaSectionEyebrow}>
              <span aria-hidden className={styles.ctaSectionEyebrowLine} />
              {eyebrow}
            </p>
            <h2 className={styles.ctaSectionTitle}>{title}</h2>
            {text ? <p className={styles.ctaSectionIntro}>{text}</p> : null}
            <div className={styles.ctaSectionActions}>
              <BookButton size="lg" shape="arch" variant="light" icon="arrow">
                {ctaLabel}
              </BookButton>
              {secondary ? (
                <Button href={secondary.href} variant="ghostLight">
                  {secondary.label}
                </Button>
              ) : null}
            </div>
          </Reveal>

          {image ? (
            <Reveal>
              <div className={styles.ctaSectionPicture}>
                <div aria-hidden className={styles.ctaSectionGlow} />
                <ArchFrame variant="horseshoe" aspect="4 / 5" outlined>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 28rem, 90vw"
                    className={styles.ctaSectionPhoto}
                  />
                </ArchFrame>
              </div>
            </Reveal>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
