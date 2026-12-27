import { Accordion } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { defaultLabels } from '@/lib/labels';
import { cn, whatsappUrl } from '@/lib/utils';
import type { FaqData } from '@/types';
import type { FaqLabels } from '@/types/labels';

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
  className,
}: FaqSectionProps) {
  const categories = Array.from(new Set(items.map((i) => i.category)));
  const toAccordion = (list: FaqData[]) =>
    list.map((i) => ({ id: i.id, title: i.question, content: <p>{i.answer}</p> }));

  return (
    <section className={cn('plaster py-24 md:py-36', className)}>
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionTitle eyebrow={eyebrow} title={title} intro={intro} size="md" />
              {whatsappNumber ? (
                <div className="mt-10 rounded-xl border border-line bg-surface p-6">
                  <p className="font-heading text-2xl">{labels.stillQuestions}</p>
                  <Button
                    href={whatsappUrl(undefined, whatsappNumber)}
                    external
                    variant="outline"
                    icon="whatsapp"
                    iconPosition="start"
                    className="mt-4"
                  >
                    {labels.askUs}
                  </Button>
                </div>
              ) : null}
            </div>
          </div>
          <div className="lg:col-span-8">
            {grouped ? (
              <div className="space-y-14">
                {categories.map((cat) => (
                  <div key={cat}>
                    <h2 className="eyebrow mb-2">{labels.categories[cat]}</h2>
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
