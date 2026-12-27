import { BookButton } from '@/components/booking/BookButton';
import { BookingBar } from '@/components/booking/BookingBar';
import { BookDirectSection } from '@/components/sections/BookDirectSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { DiningSection } from '@/components/sections/DiningSection';
import { ExperiencesSection } from '@/components/sections/ExperiencesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { GallerySection } from '@/components/sections/GallerySection';
import { HeroSection } from '@/components/sections/HeroSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { OffersSection } from '@/components/sections/OffersSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { RoomsPreview } from '@/components/sections/RoomsPreview';
import { StorySection } from '@/components/sections/StorySection';
import { siteConfig } from '@/config/site.config';
import { hero, sections, story } from '@/data/content';
import { experiences } from '@/data/experiences';
import { faq } from '@/data/faq';
import { gallery } from '@/data/gallery';
import { reviews, reviewsAreSamples, reviewSources } from '@/data/reviews';
import { getOffers, getRooms } from '@/server/catalog';
import { initPage, type LocaleParams } from '@/lib/i18n';
import { lightboxLabels, roomCardLabels } from '@/lib/labels';
import { routes } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';
import { resolve } from '@/lib/utils';
import styles from './page.module.scss';

export const generateMetadata = pageMetadata('home', { absoluteTitle: true });

export default async function HomePage({ params }: LocaleParams) {
  const { locale, ui } = await initPage(params);

  const heroCopy = resolve(hero, locale);
  const storyCopy = resolve(story, locale);
  const copy = resolve(sections, locale);
  const [rooms, offers] = await Promise.all([getRooms(), getOffers()]);
  const featured = rooms.filter((r) => r.featured);
  const featuredRooms = resolve(
    // Something must be shown when every featured room is hidden.
    featured.length ? featured : rooms.slice(0, 1),
    locale,
  );
  const signature = featuredRooms[0];

  return (
    <>
      <HeroSection
        eyebrow={heroCopy.eyebrow}
        title={heroCopy.title}
        subtitle={heroCopy.subtitle}
        image={heroCopy.image}
        video={heroCopy.video || undefined}
        scrollHint={heroCopy.scrollHint}
        booking={
          <>
            <div className={styles.homePageBar}>
              <BookingBar
                locale={locale}
                labels={ui.booking}
                maxAdults={siteConfig.booking.maxAdults}
                maxChildren={siteConfig.booking.maxChildren}
                minNights={siteConfig.booking.minNights}
              />
            </div>
            <div className={styles.homePageButton}>
              <BookButton variant="light" shape="arch" size="lg" fullWidth icon="calendar" iconPosition="start">
                {ui.booking.checkAvailability}
              </BookButton>
            </div>
          </>
        }
      />

      <StorySection
        eyebrow={storyCopy.eyebrow}
        title={storyCopy.title}
        paragraphs={storyCopy.paragraphs}
        signature={storyCopy.signature}
        stats={storyCopy.stats}
        images={storyCopy.images}
        cta={{ label: storyCopy.cta, href: routes.about }}
      />

      <RoomsPreview
        eyebrow={copy.rooms.eyebrow}
        title={copy.rooms.title}
        intro={copy.rooms.intro}
        rooms={featuredRooms}
        locale={locale}
        labels={roomCardLabels(ui)}
        cta={{ label: ui.rooms.allRooms, href: routes.rooms }}
      />

      <BookDirectSection
        eyebrow={copy.bookDirect.eyebrow}
        title={copy.bookDirect.title}
        text={copy.bookDirect.text}
        perks={copy.bookDirect.perks}
        comparison={
          signature?.otaPrice
            ? { directPrice: signature.price, otaPrice: signature.otaPrice, caption: signature.name }
            : undefined
        }
        locale={locale}
        labels={ui.booking}
      />

      <ExperiencesSection
        eyebrow={copy.experiences.eyebrow}
        title={copy.experiences.title}
        intro={copy.experiences.intro}
        experiences={resolve(experiences, locale)}
        locale={locale}
        labels={{ ...ui.common }}
        cta={{ label: ui.common.viewAll, href: routes.experiences }}
      />

      <DiningSection
        eyebrow={copy.dining.eyebrow}
        title={copy.dining.title}
        text={copy.dining.text}
        images={copy.dining.images}
        hours={copy.dining.hours}
        locale={locale}
        cta={{ label: ui.common.discover, href: routes.dining }}
      />

      <ReviewsSection
        eyebrow={copy.reviews.eyebrow}
        title={copy.reviews.title}
        sources={reviewSources}
        reviews={reviews}
        locale={locale}
        labels={ui.reviews}
        sample={reviewsAreSamples}
      />

      <GallerySection
        eyebrow={copy.gallery.eyebrow}
        title={copy.gallery.title}
        images={resolve(gallery, locale)}
        limit={7}
        labels={{ ...ui.gallery, ...lightboxLabels(ui), openPhoto: ui.rooms.openPhoto }}
        cta={{ label: ui.common.viewAll, href: routes.gallery }}
      />

      <LocationSection
        eyebrow={copy.location.eyebrow}
        title={copy.location.title}
        text={copy.location.text}
        distances={copy.location.distances}
        image={copy.location.image}
        cta={{ label: copy.location.cta, href: routes.location }}
      />

      <OffersSection
        eyebrow={copy.offers.eyebrow}
        title={copy.offers.title}
        intro={copy.offers.intro}
        offers={resolve(offers, locale)}
        locale={locale}
        labels={{ ...ui.offers, from: ui.booking.from }}
        cta={{ label: ui.common.viewAll, href: routes.offers }}
      />

      <FaqSection
        eyebrow={copy.faq.eyebrow}
        title={copy.faq.title}
        items={resolve(faq.slice(0, 5), locale)}
        labels={ui.faq}
        whatsappNumber={siteConfig.contact.whatsapp}
      />

      <CtaSection
        eyebrow={copy.cta.eyebrow}
        title={copy.cta.title}
        text={copy.cta.text}
        image={copy.cta.image}
        ctaLabel={ui.booking.checkAvailability}
        secondary={{ label: ui.nav.contact, href: routes.contact }}
      />
    </>
  );
}
