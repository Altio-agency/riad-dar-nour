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
import styles from './Footer.module.scss';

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
    <footer className={styles.footer}>
      <ZelligePattern opacity={0.06} size={88} className={styles.footerPattern} />
      {/* Arched opening at the top edge echoes a doorway */}
      <div aria-hidden className={styles.footerDoorway}>
        <div className={styles.footerDoorwayArch} />
      </div>

      <div className={styles.footerInner}>
        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <Logo {...logo} size="md" />
            <p className={styles.footerStory}>{story}</p>
            {social.length > 0 ? (
              <div className={styles.footerSocial}>
                <p className={styles.footerSmallTitle}>{labels.follow}</p>
                <SocialLinks links={social} />
              </div>
            ) : null}
          </div>

          <div className={styles.footerLinks}>
            <div>
              <h2 className={styles.footerColumnTitle}>{labels.explore}</h2>
              <ul className={styles.footerList}>
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.footerLink}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={styles.footerColumnTitle}>{labels.contact}</h2>
              <address className={styles.footerAddress}>
                <p>
                  {contact.addressLines.map((line) => (
                    <span key={line} className={styles.footerAddressLine}>
                      {line}
                    </span>
                  ))}
                </p>
                {mapUrl ? (
                  <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={styles.footerMapLink}>
                    <Icon name="mapPin" size={16} />
                    {labels.openMap}
                  </a>
                ) : null}
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className={styles.footerPhoneLink} dir="ltr">
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} className={styles.footerEmailLink}>
                  {contact.email}
                </a>
                {contact.whatsapp ? (
                  <a
                    href={whatsappUrl(undefined, contact.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.footerWhatsApp}
                  >
                    <Icon name="whatsapp" size={16} />
                    {labels.whatsapp}
                  </a>
                ) : null}
                {hours ? (
                  <p>
                    <span className={styles.footerLabel}>{hours.label}</span>
                    {hours.value}
                  </p>
                ) : null}
                <p>
                  <span className={styles.footerLabel}>{labels.payment}</span>
                  {labels.paymentValue}
                </p>
              </address>
            </div>
          </div>

          <div className={styles.footerColumn}>
            <h2 className={styles.footerColumnTitle}>{labels.legal}</h2>
            <ul className={styles.footerList}>
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={styles.footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className={styles.footerSocial}>
              <CurrencySwitcher locale={locale} label={labels.currency} variant="list" />
              <p className={styles.footerCurrencyNote}>{labels.currencyNote}</p>
            </div>
          </div>

          {newsletterEndpoint ? (
            <div className={styles.footerColumn}>
              <h2 className={styles.footerNewsletterTitle}>{labels.newsletterTitle}</h2>
              <p className={styles.footerNewsletterText}>{labels.newsletterText}</p>
              <NewsletterForm labels={labels} endpoint={newsletterEndpoint} className={styles.footerNewsletter} />
            </div>
          ) : null}
        </div>

        <div className={styles.footerBottom}>
          <p>
            © {year} {propertyName}. {labels.rights}
          </p>
          <LanguageSwitcher locale={locale} label={labels.language} variant="list" />
        </div>
      </div>
    </footer>
  );
}
