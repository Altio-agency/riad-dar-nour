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
import { defaultLabels } from '@/lib/labels';
import { cn, format, formatDate } from '@/lib/utils';
import type { Locale, OfferData } from '@/types';
import type { OfferLabels } from '@/types/labels';

export interface OffersSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  offers?: OfferData[];
  locale?: Locale;
  labels?: OfferLabels & { from: string };
  /** 'cards' for a teaser row; 'list' for the full offers page with alternating rows. */
  layout?: 'cards' | 'list';
  cta?: { label: string; href: string };
  className?: string;
}

const claimRequest = (offer: OfferData) => ({
  offer: { title: offer.title, code: offer.code, minNights: offer.minNights },
});

function OfferMeta({
  offer,
  locale,
  labels,
}: {
  offer: OfferData;
  locale: Locale;
  labels: OfferLabels & { from: string };
}) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
      <li className="flex items-center gap-1.5">
        <Icon name="calendar" size={16} />
        {format(labels.validUntil, {
          date: formatDate(offer.validTo, locale, { day: 'numeric', month: 'long', year: 'numeric' }),
        })}
      </li>
      {offer.minNights ? (
        <li className="flex items-center gap-1.5">
          <Icon name="moon" size={16} />
          {format(labels.minNights, { count: offer.minNights })}
        </li>
      ) : null}
      {offer.code ? (
        <li className="flex items-center gap-1.5">
          <Icon name="key" size={16} />
          {labels.code}: <span className="font-medium tracking-widest text-ink">{offer.code}</span>
        </li>
      ) : null}
    </ul>
  );
}

export function OffersSection({
  eyebrow = 'Offers',
  title = 'Only when you book with us',
  intro,
  offers = [],
  locale = 'en',
  labels = { ...defaultLabels.offers, from: defaultLabels.booking.from },
  layout = 'cards',
  cta,
  className,
}: OffersSectionProps) {
  return (
    <section className={cn('plaster py-24 md:py-36', className)}>
      <Container>
        <div className="mb-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className="shrink-0 self-start md:self-auto">
              {cta.label}
            </Button>
          ) : null}
        </div>

        {layout === 'cards' ? (
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {offers.map((offer, i) => (
              <Reveal key={offer.slug} as="li" delay={i * 0.1}>
                <article
                  id={offer.slug}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface"
                >
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <Image
                      src={offer.image.src}
                      alt={offer.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-[1.6s] ease-calm group-hover:scale-105"
                    />
                    {offer.discountPercent ? (
                      <Badge tone="accent" className="absolute start-4 top-4">
                        {format(labels.save, { percent: offer.discountPercent })}
                      </Badge>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-2xl leading-tight">{offer.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink-soft">{offer.description}</p>
                    {offer.price ? (
                      <p className="mt-4 text-sm text-ink-soft">
                        {labels.from}{' '}
                        <Price amount={offer.price} locale={locale} className="font-heading text-2xl text-ink" />
                      </p>
                    ) : null}
                    <BookButton request={claimRequest(offer)} variant="link" icon="arrow" className="mt-5 self-start">
                      {labels.claim}
                    </BookButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
          <ul className="space-y-24 md:space-y-32">
            {offers.map((offer, i) => (
              <li key={offer.slug} id={offer.slug} className="scroll-mt-28">
                <article className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                  <Reveal className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-last')}>
                    <ArchFrame variant={i % 2 === 0 ? 'pointed' : 'round'} aspect="5 / 4" outlined>
                      <Image
                        src={offer.image.src}
                        alt={offer.image.alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className="object-cover"
                      />
                    </ArchFrame>
                  </Reveal>
                  <Reveal delay={0.15} className="lg:col-span-6">
                    {offer.discountPercent ? (
                      <Badge tone="accent">{format(labels.save, { percent: offer.discountPercent })}</Badge>
                    ) : null}
                    <h3 className="mt-5 text-display-md">{offer.title}</h3>
                    <p className="mt-5 text-lg leading-relaxed text-ink-soft">{offer.description}</p>
                    {offer.price ? (
                      <p className="mt-6 text-ink-soft">
                        {labels.from}{' '}
                        <Price amount={offer.price} locale={locale} className="font-heading text-4xl text-ink" />
                      </p>
                    ) : null}
                    <div className="mt-6">
                      <OfferMeta offer={offer} locale={locale} labels={labels} />
                    </div>
                    <p className="mt-4 text-sm italic text-ink-soft">{offer.conditions}</p>
                    <BookButton request={claimRequest(offer)} shape="arch" size="lg" icon="arrow" className="mt-8">
                      {labels.claim}
                    </BookButton>
                  </Reveal>
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
