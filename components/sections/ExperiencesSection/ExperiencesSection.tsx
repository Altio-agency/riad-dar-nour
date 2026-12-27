import Image from 'next/image';
import { BookButton } from '@/components/booking/BookButton';
import { ArchFrame } from '@/components/ui/ArchFrame';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Price } from '@/components/ui/Price';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { cn } from '@/lib/utils';
import type { ExperienceData, Locale } from '@/types';
import styles from './ExperiencesSection.module.scss';

export interface ExperiencesLabels {
  from: string;
  perPerson: string;
  included: string;
  enquire: string;
}

export interface ExperiencesSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  experiences?: ExperienceData[];
  locale?: Locale;
  labels?: ExperiencesLabels;
  /** 'scroll' — horizontal, swipeable row (home). 'grid' — full listing (experiences page). */
  layout?: 'scroll' | 'grid';
  cta?: { label: string; href: string };
  className?: string;
}

const defaultLabels: ExperiencesLabels = {
  from: 'From',
  perPerson: 'per person',
  included: 'Included',
  enquire: 'Enquire',
};

function ExperienceCard({
  experience,
  locale,
  labels,
  arch,
  showEnquire,
}: {
  experience: ExperienceData;
  locale: Locale;
  labels: ExperiencesLabels;
  arch: 'round' | 'pointed';
  showEnquire: boolean;
}) {
  return (
    <article className={styles.experiencesSectionCard}>
      <ArchFrame variant={arch} aspect="3 / 4">
        <Image
          src={experience.image.src}
          alt={experience.image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
          className={styles.experiencesSectionCardPhoto}
        />
        <div className={styles.experiencesSectionCardShade} />
        <Badge tone="light" className={styles.experiencesSectionCardBadge}>
          {experience.category}
        </Badge>
      </ArchFrame>
      <div className={styles.experiencesSectionCardBody}>
        <h3 className={styles.experiencesSectionCardTitle}>{experience.title}</h3>
        <p className={styles.experiencesSectionCardSummary}>{experience.summary}</p>
        <div className={styles.experiencesSectionCardMeta}>
          <span className={styles.experiencesSectionCardDuration}>
            <Icon name="clock" size={16} />
            {experience.duration}
          </span>
          {experience.price ? (
            <span>
              <span className={styles.experiencesSectionCardMuted}>{labels.from} </span>
              <Price amount={experience.price} locale={locale} className={styles.experiencesSectionCardPrice} />
              <span className={styles.experiencesSectionCardMuted}> {labels.perPerson}</span>
            </span>
          ) : (
            <span className={styles.experiencesSectionCardIncluded}>{labels.included}</span>
          )}
        </div>
        {showEnquire ? (
          <BookButton variant="link" className={styles.experiencesSectionCardAction} icon="arrow">
            {labels.enquire}
          </BookButton>
        ) : null}
      </div>
    </article>
  );
}

export function ExperiencesSection({
  eyebrow = 'Experiences',
  title = 'Beyond the courtyard walls',
  intro,
  experiences = [],
  locale = 'en',
  labels = defaultLabels,
  layout = 'scroll',
  cta,
  className,
}: ExperiencesSectionProps) {
  return (
    <section className={cn(styles.experiencesSection, className)}>
      <Container>
        <div className={styles.experiencesSectionTop}>
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className={styles.experiencesSectionTopAction}>
              {cta.label}
            </Button>
          ) : null}
        </div>
      </Container>

      {layout === 'scroll' ? (
        <div tabIndex={0} role="group" aria-label={title} className={styles.experiencesSectionScroller}>
          {experiences.map((experience, i) => (
            <Reveal key={experience.slug} className={styles.experiencesSectionScrollerItem}>
              <ExperienceCard
                experience={experience}
                locale={locale}
                labels={labels}
                arch={i % 2 === 0 ? 'round' : 'pointed'}
                showEnquire={false}
              />
            </Reveal>
          ))}
        </div>
      ) : (
        <Container>
          <ul className={styles.experiencesSectionList}>
            {experiences.map((experience, i) => (
              <Reveal key={experience.slug} as="li" className={cn(i % 3 === 1 && styles.experiencesSectionItemIsLow)}>
                <ExperienceCard
                  experience={experience}
                  locale={locale}
                  labels={labels}
                  arch={i % 2 === 0 ? 'round' : 'pointed'}
                  showEnquire
                />
              </Reveal>
            ))}
          </ul>
        </Container>
      )}
    </section>
  );
}
