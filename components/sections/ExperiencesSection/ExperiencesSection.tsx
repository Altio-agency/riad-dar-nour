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
    <article className="group flex h-full flex-col">
      <ArchFrame variant={arch} aspect="3 / 4">
        <Image
          src={experience.image.src}
          alt={experience.image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 80vw"
          className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-overlay/60 via-transparent to-transparent" />
        <Badge tone="light" className="absolute start-4 top-1/3">
          {experience.category}
        </Badge>
      </ArchFrame>
      <div className="flex flex-1 flex-col pt-6">
        <h3 className="font-heading text-3xl leading-tight">{experience.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{experience.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4 text-sm">
          <span className="flex items-center gap-2 text-ink-soft">
            <Icon name="clock" size={16} />
            {experience.duration}
          </span>
          {experience.price ? (
            <span>
              <span className="text-ink-soft">{labels.from} </span>
              <Price amount={experience.price} locale={locale} className="font-medium" />
              <span className="text-ink-soft"> {labels.perPerson}</span>
            </span>
          ) : (
            <span className="font-medium text-olive">{labels.included}</span>
          )}
        </div>
        {showEnquire ? (
          <BookButton variant="link" className="mt-4 self-start" icon="arrow">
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
    <section className={cn('plaster overflow-hidden py-24 md:py-36', className)}>
      <Container>
        <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className="shrink-0 self-start md:self-auto">
              {cta.label}
            </Button>
          ) : null}
        </div>
      </Container>

      {layout === 'scroll' ? (
        <div
          tabIndex={0}
          role="group"
          aria-label={title}
          className="scrollbar-none flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pb-4 sm:px-8 lg:px-[max(3rem,calc((100vw-84rem)/2+3rem))]"
        >
          {experiences.map((experience, i) => (
            <Reveal
              key={experience.slug}
              delay={i * 0.08}
              className="w-[78vw] shrink-0 snap-start sm:w-[44vw] lg:w-[24rem]"
            >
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
          <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map((experience, i) => (
              <Reveal key={experience.slug} as="li" delay={(i % 3) * 0.1} className={cn(i % 3 === 1 && 'lg:mt-16')}>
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
