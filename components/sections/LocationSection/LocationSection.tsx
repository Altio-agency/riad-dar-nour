import { MapEmbed } from '@/components/shared/MapEmbed';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { cn } from '@/lib/utils';
import type { ImageView } from '@/types';

export interface Distance {
  place: string;
  time: string;
}

export interface LocationSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  distances?: Distance[];
  image?: ImageView;
  address?: string;
  /** When provided, shows the interactive (click-to-load) map instead of the image. */
  map?: { embedUrl: string; directionsUrl: string; labels: { loadMap: string; openMap: string } };
  cta?: { label: string; href: string };
  className?: string;
}

/** Neighbourhood introduction with walking distances and a map or photo. */
export function LocationSection({
  eyebrow = 'Location',
  title = 'In the heart of the old city',
  text,
  distances = [],
  image,
  address,
  map,
  cta,
  className,
}: LocationSectionProps) {
  return (
    <section className={cn('plaster plaster-alt py-24 md:py-36', className)}>
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow={eyebrow} title={title} intro={text} />
            {distances.length > 0 ? (
              <Reveal delay={0.15}>
                <dl className="mt-10 divide-y divide-line border-y border-line">
                  {distances.map((d) => (
                    <div key={d.place} className="flex items-baseline justify-between gap-6 py-4">
                      <dt className="font-heading text-xl">{d.place}</dt>
                      <dd className="shrink-0 text-sm text-ink-soft">{d.time}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ) : null}
            {cta ? (
              <Button href={cta.href} variant="outline" icon="arrow" className="mt-10">
                {cta.label}
              </Button>
            ) : null}
          </div>

          <div className="lg:col-span-7">
            {map ? (
              <Reveal>
                <MapEmbed
                  embedUrl={map.embedUrl}
                  directionsUrl={map.directionsUrl}
                  labels={map.labels}
                  title={title}
                  address={address}
                  aspect="5 / 4"
                />
              </Reveal>
            ) : image ? (
              <ImageReveal
                src={image.src}
                alt={image.alt}
                arch="horseshoe"
                aspect="5 / 4"
                outlined
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
