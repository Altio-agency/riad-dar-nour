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
  className,
}: BookDirectSectionProps) {
  return (
    <section className={cn('plaster mashrabiya-light relative overflow-hidden py-24 md:py-36', className)}>
      <ZelligePattern opacity={0.05} size={90} className="text-accent" fade />
      <Container className="relative">
        <ArchDivider className="mb-16" />
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionTitle eyebrow={eyebrow} title={title} intro={text} />
            <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {perks.map((perk, i) => (
                <Reveal key={perk.title} as="li" delay={i * 0.08} className="flex gap-5">
                  <span className="grid h-14 w-12 shrink-0 place-items-center rounded-t-[999px] rounded-b-md bg-accent/10 text-accent-text">
                    <Icon name={perk.icon} size={22} />
                  </span>
                  <div>
                    <h3 className="font-heading text-2xl">{perk.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-ink-soft">{perk.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={0.2} className="lg:col-span-5 lg:pt-8">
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
            <BookButton size="lg" shape="arch" icon="arrow" fullWidth className="mt-6">
              {ctaLabel ?? labels.checkAvailability}
            </BookButton>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
