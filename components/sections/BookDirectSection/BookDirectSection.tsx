import { BookButton } from '@/components/booking/BookButton';
import { PriceComparison } from '@/components/booking/PriceComparison';
import { ArchDivider } from '@/components/ui/ArchFrame';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { defaultLabels } from '@/lib/labels';
import { cn } from '@/lib/utils';
import type { Locale, PerkData } from '@/types';
import type { BookingLabels } from '@/types/labels';
import styles from './BookDirectSection.module.scss';

export interface BookDirectSectionProps {
  eyebrow?: string;
  title?: string;
  text?: string;
  perks?: PerkData[];
  /** Sample comparison, usually the signature room. */
  comparison?: { directPrice: number; otaPrice: number; caption?: string };
  locale?: Locale;
  labels?: BookingLabels;
  ctaLabel?: string;
  /** 'alt' uses the darker section background. */
  tone?: 'default' | 'alt';
  className?: string;
}

/** The case for booking direct: perks plus a direct-vs-platform price comparison. */
export function BookDirectSection({
  eyebrow = 'Book direct',
  title = 'Book with us, not with a platform',
  text,
  perks = [],
  comparison,
  locale = 'en',
  labels = defaultLabels.booking,
  ctaLabel,
  tone = 'default',
  className,
}: BookDirectSectionProps) {
  return (
    <section className={cn(styles.bookDirectSection, tone === 'alt' && styles.bookDirectSectionIsAlt, className)}>
      <ZelligePattern opacity={0.05} size={90} className={styles.bookDirectSectionPattern} fade />
      <Container className={styles.bookDirectSectionInner}>
        <ArchDivider className={styles.bookDirectSectionHeading} />
        <div className={styles.bookDirectSectionGrid}>
          <div className={styles.bookDirectSectionMain}>
            <SectionTitle eyebrow={eyebrow} title={title} intro={text} />
            <ul className={styles.bookDirectSectionList}>
              {perks.map((perk) => (
                <Reveal key={perk.title} as="li" className={styles.bookDirectSectionPerk}>
                  <span className={styles.bookDirectSectionPerkIcon}>
                    <Icon name={perk.icon} size={22} />
                  </span>
                  <div>
                    <h3 className={styles.bookDirectSectionPerkTitle}>{perk.title}</h3>
                    <p className={styles.bookDirectSectionPerkText}>{perk.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className={styles.bookDirectSectionAside}>
            {comparison ? (
              <PriceComparison
                directPrice={comparison.directPrice}
                otaPrice={comparison.otaPrice}
                caption={comparison.caption}
                perks={perks.map((p) => p.title)}
                locale={locale}
                labels={labels}
              />
            ) : null}
            <BookButton size="lg" shape="arch" icon="arrow" fullWidth className={styles.bookDirectSectionAction}>
              {ctaLabel ?? labels.checkAvailability}
            </BookButton>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
