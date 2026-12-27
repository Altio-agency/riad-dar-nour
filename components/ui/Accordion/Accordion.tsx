'use client';

import { useId, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Icon } from '../Icon';
import styles from './Accordion.module.scss';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items?: AccordionItem[];
  /** Allow several panels open at once. */
  multiple?: boolean;
  defaultOpen?: string[];
  className?: string;
  /** Heading level wrapping each trigger, for a correct document outline. */
  headingLevel?: 'h2' | 'h3' | 'h4';
}

/** Disclosure list following the WAI-ARIA accordion pattern. */
export function Accordion({
  items = [{ id: 'example', title: 'What time is check-in?', content: 'Rooms are ready from 2 pm.' }],
  multiple = false,
  defaultOpen = [],
  className,
  headingLevel: Heading = 'h3',
}: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const baseId = useId();

  const toggle = (id: string) => {
    setOpen((current) => {
      const isOpen = current.includes(id);
      if (isOpen) return current.filter((x) => x !== id);
      return multiple ? [...current, id] : [id];
    });
  };

  return (
    <div className={cn(styles.accordion, className)}>
      {items.map((item) => {
        const isOpen = open.includes(item.id);
        const triggerId = `${baseId}-${item.id}-trigger`;
        const panelId = `${baseId}-${item.id}-panel`;
        return (
          <div key={item.id}>
            <Heading className={styles.accordionTitle}>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className={styles.accordionButton}
              >
                <span>{item.title}</span>
                <span aria-hidden className={cn(styles.accordionSign, isOpen && styles.accordionSignIsOpen)}>
                  <Icon name="plus" size={16} />
                </span>
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              inert={!isOpen}
              className={cn(styles.accordionPanel, isOpen && styles.accordionPanelIsOpen)}
            >
              <div className={styles.accordionPanelClip}>
                <div className={styles.accordionContent}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
