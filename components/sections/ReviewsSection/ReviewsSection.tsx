'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Rating } from '@/components/ui/Rating';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn, format, formatDate, intlLocale } from '@/lib/utils';
import type { Locale, Review, ReviewSourceSummary } from '@/types';
import type { ReviewLabels } from '@/types/labels';
import styles from './ReviewsSection.module.scss';

export interface ReviewsSectionProps {
  eyebrow?: string;
  title?: string;
  sources?: ReviewSourceSummary[];
  reviews?: Review[];
  locale?: Locale;
  labels: ReviewLabels;
  /** Marks the reviews as invented demo content. */
  sample?: boolean;
  className?: string;
}

/** Platform ratings with source labels, and a calm, manually-advanced review carousel. */
export function ReviewsSection({
  eyebrow = 'Kind words',
  title = 'What our guests carry home',
  sources = [],
  reviews = [],
  locale = 'en',
  labels,
  sample = false,
  className,
}: ReviewsSectionProps) {
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false);
  const review = reviews[index];
  const nf = new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 1, minimumFractionDigits: 1 });

  const go = (step: number) => {
    setMoved(true);
    setIndex((i) => (i + step + reviews.length) % reviews.length);
  };

  return (
    <section className={cn(styles.reviewsSection, className)} aria-roledescription="carousel">
      <ZelligePattern opacity={0.05} size={72} className={styles.reviewsSectionPattern} fade />
      <Container className={styles.reviewsSectionInner}>
        <SectionTitle eyebrow={eyebrow} title={title} align="center" className={styles.reviewsSectionHeading} />
        {sample ? <p className={styles.reviewsSectionSample}>{labels.sample}</p> : null}

        {sources.length > 0 ? (
          <ul className={styles.reviewsSectionSources}>
            {sources.map((s) => (
              <li key={s.source}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.reviewsSectionSource}
                  aria-label={`${labels.sources[s.source]}: ${format(labels.outOf, { rating: nf.format(s.rating), scale: s.scale })} — ${format(labels.readOn, { source: labels.sources[s.source] })}`}
                >
                  <span className={styles.reviewsSectionSourceName}>{labels.sources[s.source]}</span>
                  <span className={styles.reviewsSectionSourceScore}>
                    {nf.format(s.rating)}
                    <span className={styles.reviewsSectionSourceScale}>/{s.scale}</span>
                  </span>
                  <Rating value={s.rating} scale={s.scale} className={styles.reviewsSectionSourceRating} label="" />
                  <span className={styles.reviewsSectionSourceCount}>{format(labels.basedOn, { count: s.count })}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        {review ? (
          <div className={styles.reviewsSectionCarousel}>
            <span aria-hidden className={styles.reviewsSectionQuoteMark}>
              “
            </span>
            <div className={styles.reviewsSectionStage} aria-live="polite">
              <figure
                key={review.id}
                className={cn(styles.reviewsSectionFigure, moved && styles.reviewsSectionFigureIsNew)}
              >
                <Rating
                  value={review.rating}
                  label={format(labels.outOf, { rating: review.rating, scale: 5 })}
                  className={styles.reviewsSectionRating2}
                />
                <p className={styles.reviewsSectionTitle}>{review.title}</p>
                <blockquote lang={review.language} className={styles.reviewsSectionQuote}>
                  <p>{review.text}</p>
                </blockquote>
                <figcaption className={styles.reviewsSectionCaption}>
                  <span className={styles.reviewsSectionAuthor}>
                    {review.author} · {review.country}
                  </span>
                  <span className={styles.reviewsSectionMeta}>
                    {review.source ? `${labels.sources[review.source]} · ` : ''}
                    {formatDate(review.date, locale, { month: 'long', year: 'numeric' })}
                  </span>
                </figcaption>
              </figure>
            </div>

            {reviews.length > 1 ? (
              <div className={styles.reviewsSectionControls}>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={labels.previous}
                  className={styles.reviewsSectionArrow}
                >
                  <Icon name="chevronLeft" />
                </button>
                <div className={styles.reviewsSectionDots} aria-hidden>
                  {reviews.map((r, i) => (
                    <span
                      key={r.id}
                      className={cn(
                        styles.reviewsSectionDot,
                        i === index ? styles.reviewsSectionDotIsActive : styles.reviewsSectionDotIsIdle,
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={labels.next}
                  className={styles.reviewsSectionArrow}
                >
                  <Icon name="chevronRight" />
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
