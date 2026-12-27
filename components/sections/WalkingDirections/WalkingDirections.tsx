import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { defaultLabels } from '@/lib/labels';
import { cn, format } from '@/lib/utils';
import type { DirectionStepData } from '@/types';
import type { DirectionLabels } from '@/types/labels';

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
    <section id={id} className={cn('plaster plaster-alt scroll-mt-24 py-24 md:py-36', className)}>
      <Container>
        <SectionTitle eyebrow={eyebrow} title={title} intro={intro} align="center" className="mx-auto" />

        {samplePhotos ? <p className="mt-6 text-center text-sm text-ink-soft">{labels.samplePhotos}</p> : null}

        <ol className="relative mt-20">
          <span
            aria-hidden
            className="absolute bottom-0 start-6 top-0 w-px border-s border-dashed border-brass/60 md:start-1/2"
          />
          {steps.map((step, i) => {
            const even = i % 2 === 0;
            return (
              <li key={step.title} className="relative pb-20 last:pb-0 md:pb-28">
                <div className="grid items-center gap-8 ps-20 md:grid-cols-2 md:gap-24 md:ps-0">
                  <div className={cn(even ? 'md:order-1' : 'md:order-2')}>
                    <ImageReveal
                      src={step.image.src}
                      alt={step.image.alt}
                      aspect="4 / 3"
                      arch={i === steps.length - 1 ? 'pointed' : undefined}
                      className="rounded-lg"
                      sizes="(min-width: 768px) 40vw, 80vw"
                    />
                  </div>
                  <Reveal delay={0.1} className={cn(even ? 'md:order-2' : 'md:order-1 md:text-end')}>
                    <p className="eyebrow">{format(labels.step, { index: i + 1 })}</p>
                    <h3 className="mt-3 font-heading text-3xl leading-tight">{step.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-ink-soft">{step.text}</p>
                  </Reveal>
                </div>
                <span
                  aria-hidden
                  className="absolute start-0 top-0 grid h-14 w-12 place-items-center rounded-t-[999px] rounded-b-md bg-accent font-heading text-xl text-on-accent shadow-lg md:start-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 rtl:md:translate-x-1/2"
                >
                  {i + 1}
                </span>
              </li>
            );
          })}
        </ol>

        {mapUrl || phone ? (
          <div className="mt-20 flex flex-wrap items-center justify-center gap-4">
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
