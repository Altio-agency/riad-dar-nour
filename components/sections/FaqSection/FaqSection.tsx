import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { defaultLabels } from '@/lib/labels';
import { cn, whatsappUrl } from '@/lib/utils';
import type { FaqData } from '@/types';
import type { FaqLabels } from '@/types/labels';
import styles from './FaqSection.module.scss';

export interface FaqSectionProps {
  eyebrow?: string;
  title?: string;
  intro?: string;
  items?: FaqData[];
  /** Group questions under category headings (FAQ page) or show a flat list (other pages). */
  grouped?: boolean;
  labels?: FaqLabels;
  /** WhatsApp number for the "still have a question?" prompt. */
  whatsappNumber?: string;
  /** 'alt' uses the darker section background. */
  tone?: 'default' | 'alt';
  className?: string;
}

export function FaqSection({
  eyebrow,
  title = 'Before you arrive',
  intro,
  items = [],
  grouped = false,
  labels = defaultLabels.faq,
  whatsappNumber,
  tone = 'default',
  className,
}: FaqSectionProps) {
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const toAccordion = (list: FaqData[]) =>
    list.map((i) => ({ id: i.id, title: i.question, content: <p>{i.answer}</p> }));

  return (
    <section className={cn(styles.faqSection, tone === 'alt' && styles.faqSectionIsAlt, className)}>
      <Container>
        <div className={styles.faqSectionGrid}>
          <div className={styles.faqSectionAside}>
            <div className={styles.faqSectionAsideInner}>
              <SectionTitle eyebrow={eyebrow} title={title} intro={intro} size="md" />
              {whatsappNumber ? (
                <div className={styles.faqSectionHelp}>
                  <p className={styles.faqSectionHelpTitle}>{labels.stillQuestions}</p>
                  <Button
                    href={whatsappUrl(undefined, whatsappNumber)}
                    external
                    variant="outline"
                    icon="whatsapp"
                    iconPosition="start"
                    className={styles.faqSectionHelpAction}
                  >
                    {labels.askUs}
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
          <div className={styles.faqSectionMain}>
            {grouped ? (
              <div className={styles.faqSectionGroups}>
                {categories.map((cat) => (
                  <div key={cat}>
                    <h2 className={styles.faqSectionGroupTitle}>{labels.categories[cat]}</h2>
                    <Accordion items={toAccordion(items.filter((i) => i.category === cat))} headingLevel="h3" />
                  </div>
                ))}
              </div>
            ) : (
              <Accordion items={toAccordion(items)} />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
