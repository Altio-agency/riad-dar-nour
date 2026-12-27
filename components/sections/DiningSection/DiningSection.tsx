import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ImageReveal } from '@/components/ui/ImageReveal';
import { Price } from '@/components/ui/Price';
import { Reveal } from '@/components/ui/Reveal';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { cn } from '@/lib/utils';
import type { ImageView, Locale } from '@/types';
import styles from './DiningSection.module.scss';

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
    <section className={cn(styles.diningSection, className)}>
      <ZelligePattern opacity={0.06} size={96} className={styles.diningSectionPattern} />
      <div aria-hidden className={styles.diningSectionGlow} />

      <Container className={styles.diningSectionInner}>
        <div className={styles.diningSectionGrid}>
          <div className={styles.diningSectionText}>
            <Reveal>
              <p className={styles.diningSectionEyebrow}>
                <span aria-hidden className={styles.diningSectionEyebrowLine} />
                {eyebrow}
              </p>
              <h2 className={styles.diningSectionTitle}>{title}</h2>
              <p className={styles.diningSectionIntro}>{text}</p>
            </Reveal>

            {hours.length > 0 ? (
              <dl className={styles.diningSectionHours}>
                {hours.map((h) => (
                  <div key={h.label} className={styles.diningSectionHoursRow}>
                    <dt className={styles.diningSectionHoursLabel}>{h.label}</dt>
                    <span aria-hidden className={styles.diningSectionHoursLine} />
                    <dd className={styles.diningSectionHoursValue}>{h.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {menu.length > 0 ? (
              <Reveal className={styles.diningSectionMenu}>
                <div className={styles.diningSectionMenuCard}>
                  <span aria-hidden className={styles.diningSectionMenuFrame} />
                  <h3 className={styles.diningSectionMenuTitle}>{menuTitle}</h3>
                  <ul className={styles.diningSectionMenuList}>
                    {menu.map((item) => (
                      <li key={item.course}>
                        <p className={styles.diningSectionMenuCourse}>{item.course}</p>
                        <p className={styles.diningSectionMenuDish}>{item.dish}</p>
                      </li>
                    ))}
                  </ul>
                  {price ? (
                    <p className={styles.diningSectionMenuPriceLabel}>
                      <Price amount={price} locale={locale} className={styles.diningSectionMenuPrice} /> · {priceLabel}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ) : null}

            {cta ? (
              <Button href={cta.href} variant="light" shape="arch" icon="arrow" className={styles.diningSectionAction}>
                {cta.label}
              </Button>
            ) : null}
          </div>

          <div className={styles.diningSectionPictures}>
            <div className={styles.diningSectionPicturesGrid}>
              {a ? (
                <div className={styles.diningSectionPictureLarge}>
                  <ImageReveal
                    src={a.src}
                    alt={a.alt}
                    arch="pointed"
                    aspect="4 / 5"
                    sizes="(min-width: 1024px) 38vw, 65vw"
                  />
                </div>
              ) : null}
              <div className={styles.diningSectionPictureColumn}>
                {b ? (
                  <ImageReveal src={b.src} alt={b.alt} aspect="3 / 4" sizes="(min-width: 1024px) 18vw, 33vw" />
                ) : null}
              </div>
              {c ? (
                <div className={styles.diningSectionPictureLow}>
                  <ImageReveal
                    src={c.src}
                    alt={c.alt}
                    arch="round"
                    aspect="1 / 1"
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
