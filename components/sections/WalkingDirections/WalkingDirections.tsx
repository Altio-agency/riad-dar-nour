import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { defaultLabels } from '@/lib/labels';
import { cn, format } from '@/lib/utils';
import type { DirectionStepData } from '@/types';
import type { DirectionLabels } from '@/types/labels';
import styles from './WalkingDirections.module.scss';

export interface WalkingDirectionsProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  steps?: DirectionStepData[];
  labels?: DirectionLabels;
  mapUrl?: string;
  phone?: string;
  /** The photos do not show the real route yet. */
  samplePhotos?: boolean;
  id?: string;
  className?: string;
}

/**
 * Step-by-step photo directions through the medina, laid out as a path:
 * numbered arch markers on a central line with photos alternating sides.
 */
export function WalkingDirections({
  eyebrow = 'Finding us',
  title = 'Five turns from the car park to our door',
  intro,
  steps = [],
  labels = defaultLabels.directions,
  mapUrl,
  phone,
  samplePhotos = false,
  id,
  className,
}: WalkingDirectionsProps) {
  return (
    <section id={id} className={cn(styles.walkingDirections, className)}>
      <Container>
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          intro={intro}
          align="center"
          className={styles.walkingDirectionsHeading}
        />

        {samplePhotos ? <p className={styles.walkingDirectionsSamplePhotos}>{labels.samplePhotos}</p> : null}

        <ol className={styles.walkingDirectionsList}>
          <span aria-hidden className={styles.walkingDirectionsLine} />
          {steps.map((step, i) => {
            const even = i % 2 === 0;
            return (
              <li key={step.title} className={styles.walkingDirectionsStep}>
                <div className={styles.walkingDirectionsStepGrid}>
                  <div
                    className={cn(
                      even ? styles.walkingDirectionsPictureIsFirst : styles.walkingDirectionsPictureIsLast,
                    )}
                  >
                    <ImageReveal
                      src={step.image.src}
                      alt={step.image.alt}
                      aspect="4 / 3"
                      arch={i === steps.length - 1 ? 'pointed' : undefined}
                      className={styles.walkingDirectionsPicture}
                      sizes="(min-width: 768px) 40vw, 80vw"
                    />
                  </div>
                  <Reveal
                    className={cn(
                      even ? styles.walkingDirectionsPictureIsLast : styles.walkingDirectionsTextIsReversed,
                    )}
                  >
                    <p className={styles.walkingDirectionsStepLabel}>{format(labels.step, { index: i + 1 })}</p>
                    <h3 className={styles.walkingDirectionsStepTitle}>{step.title}</h3>
                    <p className={styles.walkingDirectionsStepText}>{step.text}</p>
                  </Reveal>
                </div>
                <span aria-hidden className={styles.walkingDirectionsStepNumber}>
                  {i + 1}
                </span>
              </li>
            );
          })}
        </ol>

        {mapUrl || phone ? (
          <div className={styles.walkingDirectionsActions}>
            {mapUrl ? (
              <Button href={mapUrl} external icon="mapPin" iconPosition="start">
                {labels.openMap}
              </Button>
            ) : null}
            {phone ? (
              <Button href={`tel:${phone.replace(/\s/g, '')}`} variant="outline" icon="phone" iconPosition="start">
                {labels.callUs}
              </Button>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
