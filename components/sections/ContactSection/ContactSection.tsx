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
        <span key={l} className="block">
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
    <section id={id} className={cn('plaster relative scroll-mt-24 py-24 md:py-36', className)}>
      <ZelligePattern opacity={0.04} size={80} className="text-ink" fade />
      <Container className="relative">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionTitle eyebrow={eyebrow} title={title} intro={intro} />
            <ul className="mt-12 space-y-7">
              {items.map((item, i) => {
                const body = (
                  <>
                    <span className="grid h-12 w-11 shrink-0 place-items-center rounded-t-[999px] rounded-b-md bg-brass/15 text-ink">
                      <Icon name={item.icon} size={20} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.2em] text-ink-soft">{item.label}</span>
                      <span className="mt-1 block text-lg">{item.value}</span>
                    </span>
                  </>
                );
                return (
                  <Reveal key={item.icon} as="li" delay={i * 0.06}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="group flex items-start gap-5 transition-colors hover:text-accent-text"
                        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="flex items-start gap-5">{body}</div>
                    )}
                  </Reveal>
                );
              })}
            </ul>
            {social.length > 0 ? <SocialLinks links={social} className="mt-10" /> : null}
          </div>

          <Reveal delay={0.15} className="lg:col-span-7">
            <div
              id="availability"
              className="scroll-mt-28 rounded-xl border border-line bg-surface p-6 shadow-[0_30px_60px_-40px_rgb(var(--color-overlay)/0.5)] sm:p-10"
            >
              {form}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
