import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Price } from '@/components/ui/Price';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView, Locale } from '@/types';

export interface MenuCourse {
  course: string;
  dish: string;
}

export interface DiningHour {
  label: string;
  value: string;
}

export interface DiningSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Three images for the collage. */
  images?: ImageView[];
  menuTitle?: string;
  menu?: MenuCourse[];
  hours?: DiningHour[];
  /** Dinner price per person in the base currency. */
  price?: number;
  priceLabel?: string;
  locale?: Locale;
  cta?: { label: string; href: string };
  className?: string;
}

/** Lamp-lit evening section: an image collage and a framed menu card. */
export function DiningSection({
  eyebrow = 'Dining',
  title = 'Breakfast on the roof, dinner by lantern light',
  text = 'Everything is cooked the slow way, with what the market had that morning.',
  images = [],
  menuTitle = 'Tonight’s menu',
  menu = [],
  hours = [],
  price,
  priceLabel = 'per person',
  locale = 'en',
  cta,
  className,
}: DiningSectionProps) {
  const [a, b, c] = images;

  return (
    <section className={cn('relative overflow-hidden bg-indigo py-24 text-sand md:py-36', className)}>
      <ZelligePattern opacity={0.06} size={96} className="text-brass" />
      <div
        aria-hidden
        className="absolute -top-32 start-1/4 h-[36rem] w-[36rem] animate-flicker rounded-full bg-glow/20 blur-3xl"
      />

      <Container className="relative">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5 flex items-center gap-3 text-brass">
                <span aria-hidden className="h-px w-8 bg-current opacity-70" />
                {eyebrow}
              </p>
              <h2 className="text-display-md">{title}</h2>
              <p className="mt-6 text-lg leading-relaxed text-sand/80">{text}</p>
            </Reveal>

            {hours.length > 0 ? (
              <dl className="mt-10 space-y-3">
                {hours.map((h) => (
                  <div key={h.label} className="flex items-baseline gap-3">
                    <dt className="text-sm uppercase tracking-[0.2em] text-brass">{h.label}</dt>
                    <span aria-hidden className="flex-1 border-b border-dotted border-sand/30" />
                    <dd className="text-sand/90">{h.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {menu.length > 0 ? (
              <Reveal delay={0.15} className="mt-12">
                <div className="relative rounded-t-[999px] border border-brass/50 px-8 pb-10 pt-20 text-center">
                  <span aria-hidden className="absolute inset-2 rounded-t-[999px] border border-brass/20" />
                  <h3 className="relative font-heading text-3xl italic text-brass">{menuTitle}</h3>
                  <ul className="relative mt-8 space-y-6">
                    {menu.map((item) => (
                      <li key={item.course}>
                        <p className="text-xs uppercase tracking-[0.25em] text-sand/60">{item.course}</p>
                        <p className="mt-1 font-heading text-xl">{item.dish}</p>
                      </li>
                    ))}
                  </ul>
                  {price ? (
                    <p className="relative mt-8 text-sm text-sand/70">
                      <Price amount={price} locale={locale} className="font-heading text-2xl text-sand" /> ·{' '}
                      {priceLabel}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ) : null}

            {cta ? (
              <Button href={cta.href} variant="light" shape="arch" icon="arrow" className="mt-10">
                {cta.label}
              </Button>
            ) : null}
          </div>

          <div className="relative lg:col-span-7">
            <div className="grid grid-cols-6 gap-4 md:gap-6">
              {a ? (
                <div className="col-span-4">
                  <ImageReveal
                    src={a.src}
                    alt={a.alt}
                    arch="pointed"
                    aspect="4 / 5"
                    sizes="(min-width: 1024px) 38vw, 65vw"
                  />
                </div>
              ) : null}
              <div className="col-span-2 flex flex-col justify-end gap-4 md:gap-6">
                {b ? (
                  <ImageReveal
                    src={b.src}
                    alt={b.alt}
                    aspect="3 / 4"
                    delay={0.2}
                    sizes="(min-width: 1024px) 18vw, 33vw"
                  />
                ) : null}
              </div>
              {c ? (
                <div className="col-span-3 col-start-3 -mt-10 md:-mt-24">
                  <ImageReveal
                    src={c.src}
                    alt={c.alt}
                    arch="round"
                    aspect="1 / 1"
                    direction="center"
                    delay={0.35}
                    sizes="(min-width: 1024px) 28vw, 50vw"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
