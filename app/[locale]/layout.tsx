import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import { LazyBookingPanel } from '@/components/booking/BookingPanel/LazyBookingPanel';
import { StickyMobileBookingBar } from '@/components/booking/StickyMobileBookingBar';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { BookingProvider } from '@/components/providers/BookingProvider';
import { CurrencyProvider } from '@/components/providers/CurrencyProvider';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import { DemoNotice } from '@/components/shared/DemoNotice';
import { JsonLd } from '@/components/shared/JsonLd';
import { LazyOfferPopup } from '@/components/shared/OfferPopup/LazyOfferPopup';
import { WhatsAppButton } from '@/components/shared/WhatsAppButton';
import { siteConfig } from '@/config/site.config';
import { themeConfig } from '@/config/theme.config';
import { footer as footerContent } from '@/data/content';
import { legalPages } from '@/data/legal';
import { enquiryEndpoint } from '@/lib/enquiry-endpoint';
import { getOffers, getRooms } from '@/server/catalog';
import { routing } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import { getUi } from '@/lib/i18n';
import { navItems } from '@/lib/routes';
import { hotelJsonLd } from '@/lib/seo';
import { buildThemeCss, themeInitScript } from '@/lib/theme';
import { isRtl, resolve } from '@/lib/utils';
import '../globals.scss';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: siteConfig.name, template: `%s · ${siteConfig.name}` },
    description: resolve(siteConfig.description, locale),
    applicationName: siteConfig.name,
    formatDetection: { telephone: false },
  };
}

/** Rebuild pages after 5 minutes, so admin changes appear and expired offers disappear. */
export const revalidate = 300;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: themeConfig.colors.light.canvas },
    { media: '(prefers-color-scheme: dark)', color: themeConfig.colors.evening.canvas },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const ui = await getUi(locale);
  const { contact, navigation } = siteConfig;
  const [rooms, offers] = await Promise.all([getRooms(), getOffers()]);
  const popupOffer = offers.find((item) => item.slug === siteConfig.offerPopup.offerSlug);
  const offer = popupOffer ? resolve(popupOffer, locale) : null;
  const roomOptions = rooms.map((room) => ({
    value: room.slug,
    label: resolve(room.name, locale),
    capacity: room.capacity,
  }));
  const fromPrice = Math.min(...rooms.map((room) => room.price));
  const logo = { wordmark: siteConfig.logo.wordmark, sub: siteConfig.logo.sub, src: siteConfig.logo.src || undefined };
  const contactShort = { phone: contact.phone, email: contact.email };

  return (
    <html lang={locale} dir={isRtl(locale) ? 'rtl' : 'ltr'} className={fontVariables} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: buildThemeCss() }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <CurrencyProvider>
            <BookingProvider>
              <Navbar
                locale={locale}
                links={navItems(navigation.primary, ui.nav)}
                menuLinks={navItems(navigation.menu, ui.nav)}
                logo={logo}
                labels={{ ...ui.navbar, ...ui.switchers }}
                social={[...siteConfig.social]}
                contact={contactShort}
              />

              <main id="main" tabIndex={-1}>
                {children}
              </main>

              {siteConfig.demo ? <DemoNotice text={ui.demo.notice} /> : null}
              <Footer
                locale={locale}
                propertyName={siteConfig.name}
                logo={logo}
                story={resolve(footerContent.story, locale)}
                contact={{
                  addressLines: [
                    contact.address.street,
                    `${contact.address.postalCode} ${contact.address.city}`,
                    contact.address.countryName,
                  ],
                  phone: contact.phone,
                  email: contact.email,
                  whatsapp: contact.whatsapp,
                }}
                links={navItems(navigation.footer, ui.nav)}
                social={[...siteConfig.social]}
                mapUrl={siteConfig.map.directionsUrl}
                newsletterEndpoint={siteConfig.newsletter.endpoint}
                legalLinks={legalPages.map((page) => ({
                  href: `/legal/${page.slug}`,
                  label: resolve(page.title, locale),
                }))}
                hours={{ label: ui.contact.hours, value: ui.contact.hoursValue }}
                labels={{
                  ...ui.footer,
                  currency: ui.switchers.currency,
                  language: ui.switchers.language,
                  whatsapp: ui.contact.whatsapp,
                }}
              />

              {contact.whatsapp ? (
                <WhatsAppButton number={contact.whatsapp} message={ui.contact.whatsappHello} label={ui.contact.chat} />
              ) : null}
              <StickyMobileBookingBar fromPrice={fromPrice} locale={locale} labels={ui.booking} />
              <LazyBookingPanel
                locale={locale}
                labels={ui.booking}
                demo={siteConfig.demo}
                mode={siteConfig.booking.mode}
                widgetUrl={siteConfig.booking.widget.url}
                rooms={roomOptions}
                propertyName={siteConfig.name}
                email={contact.email}
                whatsappNumber={contact.whatsapp}
                enquiryEndpoint={enquiryEndpoint()}
                maxAdults={siteConfig.booking.maxAdults}
                maxChildren={siteConfig.booking.maxChildren}
                minNights={siteConfig.booking.minNights}
              />
              {siteConfig.offerPopup.enabled && offer ? (
                <LazyOfferPopup
                  delayMs={siteConfig.offerPopup.delayMs}
                  snoozeDays={siteConfig.offerPopup.snoozeDays}
                  title={offer.title}
                  description={offer.description}
                  code={offer.code}
                  minNights={offer.minNights}
                  image={offer.image}
                  labels={{ ...ui.offers, close: ui.common.close }}
                />
              ) : null}
            </BookingProvider>
          </CurrencyProvider>
        </ThemeProvider>
        <JsonLd data={hotelJsonLd(locale, [rooms[0]?.images[0]?.src ?? ''].filter(Boolean))} />
      </body>
    </html>
  );
}
