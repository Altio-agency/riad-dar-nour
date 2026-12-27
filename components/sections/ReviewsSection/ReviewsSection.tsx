'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Rating } from '@/components/ui/Rating';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { defaultLabels } from '@/lib/labels';
import { cn, format, formatDate, intlLocale } from '@/lib/utils';
import type { Locale, Review, ReviewSourceSummary } from '@/types';
import type { ReviewLabels } from '@/types/labels';

export interface ReviewsSectionProps {
  eyebrow?: string;
  title?: string;
  sources?: ReviewSourceSummary[];
  reviews?: Review[];
  locale?: Locale;
  labels?: ReviewLabels;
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
  labels = defaultLabels.reviews,
  sample = false,
  className,
}: ReviewsSectionProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduce = useReducedMotion();
  const review = reviews[index];
  const nf = new Intl.NumberFormat(intlLocale(locale), { maximumFractionDigits: 1, minimumFractionDigits: 1 });

  const go = (step: number) => {
    setDirection(step);
    setIndex((i) => (i + step + reviews.length) % reviews.length);
  };

  return (
    <section
      className={cn('plaster relative overflow-hidden py-24 md:py-36', className)}
      aria-roledescription="carousel"
    >
      <ZelligePattern opacity={0.05} size={72} className="text-accent" fade />
      <Container className="relative">
        <SectionTitle eyebrow={eyebrow} title={title} align="center" className="mx-auto" />
        {sample ? <p className="mt-6 text-center text-sm text-ink-soft">{labels.sample}</p> : null}

        {sources.length > 0 ? (
          <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
            {sources.map((s) => (
              <li key={s.source}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-center rounded-xl border border-line bg-surface/80 px-6 py-6 text-center transition-colors hover:border-brass"
                  aria-label={`${labels.sources[s.source]}: ${format(labels.outOf, { rating: nf.format(s.rating), scale: s.scale })} — ${format(labels.readOn, { source: labels.sources[s.source] })}`}
                >
                  <span className="text-xs font-medium uppercase tracking-[0.25em] text-ink-soft">
                    {labels.sources[s.source]}
                  </span>
                  <span className="mt-2 font-heading text-5xl">
                    {nf.format(s.rating)}
                    <span className="text-xl text-ink-soft">/{s.scale}</span>
                  </span>
                  <Rating value={s.rating} scale={s.scale} className="mt-2" label="" />
                  <span className="mt-2 text-sm text-ink-soft">{format(labels.basedOn, { count: s.count })}</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}

        {review ? (
          <div className="relative mx-auto mt-20 max-w-4xl">
            <span aria-hidden className="absolute -top-10 start-0 font-heading text-[10rem] leading-none text-brass/30">
              “
            </span>
            <div className="relative min-h-[18rem]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <motion.figure
                  key={review.id}
                  custom={direction}
                  initial={reduce ? false : { opacity: 0, x: 30 * direction }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -30 * direction }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="text-center"
                >
                  <Rating
                    value={review.rating}
                    label={format(labels.outOf, { rating: review.rating, scale: 5 })}
                    className="justify-center"
                  />
                  <p className="mt-6 font-heading text-2xl italic">{review.title}</p>
                  <blockquote lang={review.language} className="mt-5 text-lg leading-relaxed text-ink-soft md:text-xl">
                    <p>{review.text}</p>
                  </blockquote>
                  <figcaption className="mt-8 flex flex-col items-center gap-1 text-sm">
                    <span className="font-medium text-ink">
                      {review.author} · {review.country}
                    </span>
                    <span className="text-ink-soft">
                      {review.source ? `${labels.sources[review.source]} · ` : ''}
                      {formatDate(review.date, locale, { month: 'long', year: 'numeric' })}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {reviews.length > 1 ? (
              <div className="mt-10 flex items-center justify-center gap-6">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={labels.previous}
                  className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink"
                >
                  <Icon name="chevronLeft" />
                </button>
                <div className="flex gap-2" aria-hidden>
                  {reviews.map((r, i) => (
                    <span
                      key={r.id}
                      className={cn(
                        'h-1.5 rounded-full transition-all duration-500',
                        i === index ? 'w-8 bg-accent' : 'w-1.5 bg-ink/20',
                      )}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={labels.next}
                  className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-ink"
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
