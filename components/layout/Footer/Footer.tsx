import { CurrencySwitcher } from '@/components/layout/CurrencySwitcher';
import { LanguageSwitcher } from '@/components/layout/LanguageSwitcher';
import { Logo, type LogoProps } from '@/components/shared/Logo';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { Icon } from '@/components/ui/Icon';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { Link } from '@/i18n/navigation';
import { whatsappUrl } from '@/lib/utils';
import type { Locale, NavItem, SocialLink } from '@/types';
import { NewsletterForm, type NewsletterFormLabels } from './NewsletterForm';

export interface FooterLabels extends NewsletterFormLabels {
  contact: string;
  explore: string;
  follow: string;
  newsletterTitle: string;
  newsletterText: string;
  openMap: string;
  rights: string;
  language: string;
  whatsapp: string;
  legal: string;
  currency: string;
  currencyNote: string;
  payment: string;
  paymentValue: string;
}

export interface FooterContact {
  addressLines: string[];
  phone: string;
  email: string;
  whatsapp: string;
}

export interface FooterProps {
  locale?: Locale;
  propertyName?: string;
  logo?: LogoProps;
  story?: string;
  contact?: FooterContact;
  links?: NavItem[];
  legalLinks?: NavItem[];
  hours?: { label: string; value: string };
  social?: SocialLink[];
  mapUrl?: string;
  newsletterEndpoint?: string;
  labels?: FooterLabels;
}

const defaultLabels: FooterLabels = {
  contact: 'Contact',
  explore: 'Explore',
  follow: 'Follow us',
  newsletterTitle: 'Letters from the courtyard',
  newsletterText: 'A few times a year: seasonal offers, recipes and quiet news from the medina.',
  emailLabel: 'Email address',
  emailPlaceholder: 'you@example.com',
  subscribe: 'Subscribe',
  subscribed: 'Thank you — the next letter will find you.',
  subscribeError: 'Please enter a valid email address.',
  newsletterFailed: 'We could not save your address. Please try again later.',
  openMap: 'Open in Maps',
  rights: 'All rights reserved.',
  language: 'Language',
  whatsapp: 'WhatsApp',
  legal: 'Legal',
  currency: 'Currency',
  currencyNote: 'Prices in other currencies are approximate.',
  payment: 'Payment',
  paymentValue: 'At the riad, by card or cash',
};

export function Footer({
  locale = 'en',
  propertyName = 'Riad Dar Nour',
  logo,
  story = 'A six-room riad in the Marrakech medina, built around a courtyard of light.',
  contact = { addressLines: ['12 Derb el Ma', 'Marrakech'], phone: '', email: '', whatsapp: '' },
  links = [],
  legalLinks = [],
  hours,
  social = [],
  mapUrl,
  newsletterEndpoint,
  labels = defaultLabels,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-indigo pb-28 pt-20 text-sand md:pb-12 dark:bg-[rgb(13_19_36)]">
      <ZelligePattern opacity={0.06} size={88} className="text-brass" />
      {/* Arched opening at the top edge echoes a doorway */}
      <div aria-hidden className="absolute inset-x-0 -top-px flex justify-center">
        <div className="h-10 w-[min(36rem,80vw)] rounded-b-[999px] bg-canvas" />
      </div>

      <div className="relative mx-auto max-w-content px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo {...logo} size="md" />
            <p className="mt-6 max-w-sm font-heading text-2xl leading-snug text-sand/90">{story}</p>
            {social.length > 0 ? (
              <div className="mt-8">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-sand/60">{labels.follow}</p>
                <SocialLinks links={social} />
              </div>
            ) : null}
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-4">
            <div>
              <h2 className="mb-5 font-body text-xs uppercase tracking-[0.25em] text-brass">{labels.explore}</h2>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-underline pb-0.5 text-sand/85 hover:text-sand">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="mb-5 font-body text-xs uppercase tracking-[0.25em] text-brass">{labels.contact}</h2>
              <address className="space-y-3 not-italic text-sand/85">
                <p>
                  {contact.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                {mapUrl ? (
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-brass hover:text-sand"
                  >
                    <Icon name="mapPin" size={16} />
                    {labels.openMap}
                  </a>
                ) : null}
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="block hover:text-sand" dir="ltr">
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} className="block break-all hover:text-sand">
                  {contact.email}
                </a>
                {contact.whatsapp ? (
                  <a
                    href={whatsappUrl(undefined, contact.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-sand"
                  >
                    <Icon name="whatsapp" size={16} />
                    {labels.whatsapp}
                  </a>
                ) : null}
                {hours ? (
                  <p>
                    <span className="block text-sand/75">{hours.label}</span>
                    {hours.value}
                  </p>
                ) : null}
                <p>
                  <span className="block text-sand/75">{labels.payment}</span>
                  {labels.paymentValue}
                </p>
              </address>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h2 className="mb-5 font-body text-xs uppercase tracking-[0.25em] text-brass">{labels.legal}</h2>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-underline pb-0.5 text-sand/85 hover:text-sand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <CurrencySwitcher locale={locale} label={labels.currency} variant="list" />
              <p className="mt-3 text-sand/75">{labels.currencyNote}</p>
            </div>
          </div>

          {newsletterEndpoint ? (
            <div className="lg:col-span-4">
              <h2 className="font-heading text-3xl">{labels.newsletterTitle}</h2>
              <p className="mt-3 max-w-sm text-sand/75">{labels.newsletterText}</p>
              <NewsletterForm labels={labels} endpoint={newsletterEndpoint} className="mt-6" />
            </div>
          ) : null}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-sand/15 pt-8 text-sm text-sand/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {propertyName}. {labels.rights}
          </p>
          <LanguageSwitcher locale={locale} label={labels.language} variant="list" />
        </div>
      </div>
    </footer>
  );
}
