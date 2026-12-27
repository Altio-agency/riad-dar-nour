'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';

const never = () => () => undefined;

/** Calls `onDismiss` on outside click or Escape while `active`. */
export function useDismiss(ref: RefObject<HTMLElement | null>, onDismiss: () => void, active = true): void {
  useEffect(() => {
    if (!active) return;
    const onPointer = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) onDismiss();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // Only the top layer closes: a dialog behind this popover must stay open.
      event.stopPropagation();
      onDismiss();
      // Give focus back to the button that opened it.
      ref.current?.querySelector<HTMLElement>('[aria-expanded]')?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [ref, onDismiss, active]);
}

export function useMediaQuery(query: string, initial = false): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', notify);
      return () => list.removeEventListener('change', notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => initial,
  );
}

/** False on the server and during hydration, true afterwards. */
export function useMounted(): boolean {
  return useSyncExternalStore(
    never,
    () => true,
    () => false,
  );
}

function onScroll(notify: () => void) {
  window.addEventListener('scroll', notify, { passive: true });
  return () => window.removeEventListener('scroll', notify);
}

/** True once the page has scrolled past `threshold` pixels. */
export function useScrolled(threshold = 24): boolean {
  return useSyncExternalStore(
    onScroll,
    () => window.scrollY > threshold,
    () => false,
  );
}

/**
 * Keeps an element on the page while its closing animation plays.
 * Use `mounted` to render it and `closing` to style it.
 */
export function usePresence(open: boolean, ms = 400): { mounted: boolean; closing: boolean } {
  const [wasOpen, setWasOpen] = useState(open);
  const [leaving, setLeaving] = useState(false);
  if (wasOpen !== open) {
    setWasOpen(open);
    setLeaving(!open);
  }
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setLeaving(false), ms);
    return () => window.clearTimeout(timer);
  }, [leaving, ms]);
  return { mounted: open || leaving, closing: !open };
}

/** True while the guest scrolls down past `after` pixels; false on the way up. */
export function useHiddenOnScroll(after = 480): boolean {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);
  useEffect(
    () =>
      onScroll(() => {
        const y = window.scrollY;
        if (Math.abs(y - last.current) < 5) return;
        setHidden(y > last.current && y > after);
        last.current = y;
      }),
    [after],
  );
  return hidden;
}

/** Reads the document direction (set on <html dir>). */
export function useIsRtl(): boolean {
  return useSyncExternalStore(
    never,
    () => document.documentElement.dir === 'rtl',
    () => false,
  );
}

/** Locks page scroll while `locked` is true, compensating for the scrollbar. */
export function useLockBodyScroll(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const { body, documentElement } = document;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = previous.overflow;
      body.style.paddingRight = previous.paddingRight;
    };
  }, [locked]);
}

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/** Keeps keyboard focus inside `ref` while active and restores it afterwards. */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, active: boolean): void {
  useEffect(() => {
    if (!active || !ref.current) return;
    const container = ref.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const focusables = () =>
      Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null || el === document.activeElement,
      );

    const first = focusables()[0];
    (first ?? container).focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    container.addEventListener('keydown', onKey);
    return () => {
      container.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [ref, active]);
}

const STORAGE_EVENT = 'courtyard-storage';
/** Keeps the choice for this visit when the browser blocks localStorage. */
const memory = new Map<string, string>();

function readStored(key: string): string | null {
  try {
    return window.localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch {
    return memory.get(key) ?? null;
  }
}

function onStorage(notify: () => void) {
  window.addEventListener('storage', notify);
  window.addEventListener(STORAGE_EVENT, notify);
  return () => {
    window.removeEventListener('storage', notify);
    window.removeEventListener(STORAGE_EVENT, notify);
  };
}

/** localStorage-backed state that is safe during SSR and in private windows. */
export function usePersistentState<T extends string>(
  key: string,
  initial: T,
  validate: (value: string | null) => value is T,
): [T, (value: T) => void] {
  const stored = useSyncExternalStore(
    onStorage,
    () => readStored(key),
    () => null,
  );

  const update = useCallback(
    (next: T) => {
      memory.set(key, next);
      try {
        window.localStorage.setItem(key, next);
      } catch {
        /* storage unavailable: the choice lasts for this visit */
      }
      window.dispatchEvent(new Event(STORAGE_EVENT));
    },
    [key],
  );

  return [validate(stored) ? stored : initial, update];
}
