import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';
import styles from './StorySection.module.scss';

export interface StoryStat {
  value: string;
  label: string;
}

export interface StorySectionProps {
  eyebrow?: string;
  title?: string;
  paragraphs?: string[];
  signature?: string;
  stats?: StoryStat[];
  /** Two images: a tall arched one and a smaller offset one. */
  images?: ImageView[];
  cta?: { label: string; href: string };
  /** Put the images on the inline-end side. */
  reverse?: boolean;
  /** Use the alternate plaster tone. */
  tone?: 'default' | 'alt';
  id?: string;
  className?: string;
}

/** Editorial story block with an asymmetric image composition and mashrabiya light. */
export function StorySection({
  eyebrow = 'Welcome',
  title = 'A house built around its light',
  paragraphs = [
    'Behind an unmarked cedar door, the alley falls away and a courtyard of orange trees opens to the sky.',
  ],
  signature,
  stats = [],
  images = [],
  cta,
  reverse = false,
  tone = 'default',
  id,
  className,
}: StorySectionProps) {
  const [primary, secondary] = images;

  return (
    <section id={id} className={cn(styles.storySection, tone === 'alt' && styles.storySectionIsAlt, className)}>
      <ZelligePattern opacity={0.04} size={110} className={styles.storySectionPattern} fade />
      <Container className={styles.storySectionInner}>
        <div className={styles.storySectionGrid}>
          {/* Image composition */}
          <div className={cn(styles.storySectionPictures, reverse && styles.storySectionPicturesIsLast)}>
            <div className={styles.storySectionPictureMain}>
              {primary ? (
                <ImageReveal
                  src={primary.src}
                  alt={primary.alt}
                  arch="round"
                  aspect="3 / 4"
                  outlined
                  sizes="(min-width: 1024px) 38vw, 80vw"
                />
              ) : null}
            </div>
            {secondary ? (
              <div className={styles.storySectionPictureSmall}>
                <ImageReveal
                  src={secondary.src}
                  alt={secondary.alt}
                  aspect="4 / 5"
                  sizes="(min-width: 1024px) 22vw, 45vw"
                />
              </div>
            ) : null}
          </div>

          {/* Text */}
          <div
            className={cn(
              styles.storySectionText,
              reverse ? styles.storySectionTextIsReversed : styles.storySectionTextIsRegular,
            )}
          >
            <Reveal>
              <p className={styles.storySectionEyebrow}>
                <span aria-hidden className={styles.storySectionEyebrowLine} />
                {eyebrow}
              </p>
              <h2 className={styles.storySectionTitle}>{title}</h2>
            </Reveal>
            <div className={styles.storySectionParagraphs}>
              {paragraphs.map((p, i) => (
                <Reveal key={i}>
                  <p className={cn(i === 0 && styles.storySectionFirstParagraph)}>{p}</p>
                </Reveal>
              ))}
            </div>
            {signature ? <p className={styles.storySectionSignature}>{signature}</p> : null}

            {stats.length > 0 ? (
              <dl className={styles.storySectionStats}>
                {stats.map((stat) => (
                  <div key={stat.label} className={styles.storySectionStat}>
                    <dt className={styles.storySectionStatLabel}>{stat.label}</dt>
                    <dd className={styles.storySectionStatValue}>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {cta ? (
              <Button href={cta.href} variant="outline" icon="arrow" className={styles.storySectionAction}>
                {cta.label}
              </Button>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
