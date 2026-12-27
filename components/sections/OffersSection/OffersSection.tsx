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
import styles from './OffersSection.module.scss';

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
    <ul className={styles.offersSectionMeta}>
      <li className={styles.offersSectionMetaItem}>
        <Icon name="calendar" size={16} />
        {format(labels.validUntil, {
          date: formatDate(offer.validTo, locale, { day: 'numeric', month: 'long', year: 'numeric' }),
        })}
      </li>
      {offer.minNights ? (
        <li className={styles.offersSectionMetaItem}>
          <Icon name="moon" size={16} />
          {format(labels.minNights, { count: offer.minNights })}
        </li>
      ) : null}
      {offer.code ? (
        <li className={styles.offersSectionMetaItem}>
          <Icon name="key" size={16} />
          {labels.code}: <span className={styles.offersSectionMetaCode}>{offer.code}</span>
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
    <section className={cn(styles.offersSection, className)}>
      <Container>
        <div className={styles.offersSectionTop}>
          <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
          {cta ? (
            <Button href={cta.href} variant="outline" icon="arrow" className={styles.offersSectionTopAction}>
              {cta.label}
            </Button>
          ) : null}
        </div>

        {layout === 'cards' ? (
          <ul className={styles.offersSectionCards}>
            {offers.map((offer) => (
              <Reveal key={offer.slug} as="li">
                <article id={offer.slug} className={styles.offersSectionCard}>
                  <div className={styles.offersSectionCardFrame}>
                    <Image
                      src={offer.image.src}
                      alt={offer.image.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                      className={styles.offersSectionCardPhoto}
                    />
                    {offer.discountPercent ? (
                      <Badge tone="accent" className={styles.offersSectionCardBadge}>
                        {format(labels.save, { percent: offer.discountPercent })}
                      </Badge>
                    ) : null}
                  </div>
                  <div className={styles.offersSectionCardBody}>
                    <h3 className={styles.offersSectionCardTitle}>{offer.title}</h3>
                    <p className={styles.offersSectionCardText}>{offer.description}</p>
                    {offer.price ? (
                      <p className={styles.offersSectionCardRate}>
                        {labels.from}{' '}
                        <Price amount={offer.price} locale={locale} className={styles.offersSectionCardPrice} />
                      </p>
                    ) : null}
                    <BookButton
                      request={claimRequest(offer)}
                      variant="link"
                      icon="arrow"
                      className={styles.offersSectionCardAction}
                    >
                      {labels.claim}
                    </BookButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
          <ul className={styles.offersSectionRows}>
            {offers.map((offer, i) => (
              <li key={offer.slug} id={offer.slug} className={styles.offersSectionRow}>
                <article className={styles.offersSectionRowGrid}>
                  <Reveal className={cn(styles.offersSectionRowCell, i % 2 === 1 && styles.offersSectionRowCellIsLast)}>
                    <ArchFrame variant={i % 2 === 0 ? 'pointed' : 'round'} aspect="5 / 4" outlined>
                      <Image
                        src={offer.image.src}
                        alt={offer.image.alt}
                        fill
                        sizes="(min-width: 1024px) 45vw, 100vw"
                        className={styles.offersSectionRowPhoto}
                      />
                    </ArchFrame>
                  </Reveal>
                  <Reveal className={styles.offersSectionRowCell}>
                    {offer.discountPercent ? (
                      <Badge tone="accent">{format(labels.save, { percent: offer.discountPercent })}</Badge>
                    ) : null}
                    <h3 className={styles.offersSectionRowTitle}>{offer.title}</h3>
                    <p className={styles.offersSectionRowText}>{offer.description}</p>
                    {offer.price ? (
                      <p className={styles.offersSectionRowRate}>
                        {labels.from}{' '}
                        <Price amount={offer.price} locale={locale} className={styles.offersSectionRowPrice} />
                      </p>
                    ) : null}
                    <div className={styles.offersSectionRowMeta}>
                      <OfferMeta offer={offer} locale={locale} labels={labels} />
                    </div>
                    <p className={styles.offersSectionRowConditions}>{offer.conditions}</p>
                    <BookButton
                      request={claimRequest(offer)}
                      shape="arch"
                      size="lg"
                      icon="arrow"
                      className={styles.offersSectionRowAction}
                    >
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
