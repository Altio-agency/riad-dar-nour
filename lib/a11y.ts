import type { KeyboardEvent } from 'react';

const STEPS: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** Arrow keys for a group of role="radio" buttons: move to the next one and select it. */
export function radioGroupKeys(event: KeyboardEvent<HTMLElement>): void {
  let step = STEPS[event.key];
  if (!step) return;
  const horizontal = event.key === 'ArrowRight' || event.key === 'ArrowLeft';
  if (horizontal && document.documentElement.dir === 'rtl') step = -step;
  const radios = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'));
  const current = radios.indexOf(document.activeElement as HTMLElement);
  if (current < 0) return;
  event.preventDefault();
  const next = radios[(current + step + radios.length) % radios.length];
  next.focus();
  next.click();
}
