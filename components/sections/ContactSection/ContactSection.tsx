import type { ReactNode } from 'react';
import { SocialLinks } from '@/components/shared/SocialLinks';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Reveal } from '@/components/ui/Reveal';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ZelligePattern } from '@/components/ui/ZelligePattern';
import { defaultLabels } from '@/lib/labels';
import { cn, whatsappUrl } from '@/lib/utils';
import type { IconName, SocialLink } from '@/types';
import type { ContactLabels } from '@/types/labels';
import styles from './ContactSection.module.scss';

export interface ContactDetails {
  addressLines: string[];
  phone: string;
  email: string;
  whatsapp: string;
  mapUrl?: string;
}

export interface ContactSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  contact?: ContactDetails;
  social?: SocialLink[];
  labels?: ContactLabels;
  /** The enquiry form (usually <AvailabilityForm />). */
  form?: ReactNode;
  id?: string;
  className?: string;
}

/** Contact details beside the availability / enquiry form. */
export function ContactSection({
  eyebrow = 'Enquire',
  title = 'Ask us anything',
  intro,
  contact = { addressLines: ['12 Derb el Ma', 'Marrakech'], phone: '', email: '', whatsapp: '' },
  social = [],
  labels = defaultLabels.contact,
  form,
  id,
  className,
}: ContactSectionProps) {
  const items: { icon: IconName; label: string; value: ReactNode; href?: string; external?: boolean }[] = [
    {
      icon: 'mapPin',
      label: labels.address,
      value: contact.addressLines.map((l) => (
        <span key={l} className={styles.contactSectionLine}>
          {l}
        </span>
      )),
      href: contact.mapUrl,
      external: true,
    },
    ...(contact.whatsapp
      ? [
          {
            icon: 'whatsapp' as const,
            label: labels.whatsapp,
            value: labels.chat,
            href: whatsappUrl(labels.whatsappHello, contact.whatsapp),
            external: true,
          },
        ]
      : []),
    {
      icon: 'phone',
      label: labels.phone,
      value: <span dir="ltr">{contact.phone}</span>,
      href: `tel:${contact.phone.replace(/\s/g, '')}`,
    },
    { icon: 'mail', label: labels.email, value: contact.email, href: `mailto:${contact.email}` },
    { icon: 'clock', label: labels.hours, value: labels.hoursValue },
  ];

  return (
    <section id={id} className={cn(styles.contactSection, className)}>
      <ZelligePattern opacity={0.04} size={80} className={styles.contactSectionPattern} fade />
      <Container className={styles.contactSectionInner}>
        <div className={styles.contactSectionGrid}>
          <div className={styles.contactSectionDetails}>
            <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
            <ul className={styles.contactSectionList}>
              {items.map((item) => {
                const body = (
                  <>
                    <span className={styles.contactSectionIconBox}>
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span>
                      <span className={styles.contactSectionLabel}>{item.label}</span>
                      <span className={styles.contactSectionValue}>{item.value}</span>
                    </span>
                  </>
                );
                return (
                  <Reveal key={item.icon} as="li">
                    {item.href ? (
                      <a
                        href={item.href}
                        className={styles.contactSectionItemLink}
                        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={styles.contactSectionItemRow}>{body}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
            {social.length > 0 ? <SocialLinks links={social} className={styles.contactSectionMap} /> : null}
          </div>

          <Reveal className={styles.contactSectionFormColumn}>
            <div id="availability" className={styles.contactSectionFormCard}>
              {form}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
