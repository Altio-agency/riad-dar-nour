import en from '@/messages/en.json';
import type { Messages } from '@/types/labels';

/**
 * English messages — used as default `labels` so every component renders on
 * its own (Storybook, tests, a new page) without an i18n provider.
 */
export const defaultLabels: Messages = en;

/** Labels for RoomCard / RoomGrid, combining room and booking strings. */
export function roomCardLabels(ui: Messages = en) {
  return {
    sleeps: ui.rooms.sleeps,
    size: ui.rooms.size,
    viewRoom: ui.rooms.viewRoom,
    views: ui.rooms.views,
    beds: ui.rooms.beds,
    from: ui.booking.from,
    perNight: ui.booking.perNight,
  };
}

export type RoomCardLabels = ReturnType<typeof roomCardLabels>;

/** Labels for Lightbox, built from common strings. */
export function lightboxLabels(ui: Messages = en) {
  return {
    close: ui.common.close,
    previous: ui.common.previous,
    next: ui.common.next,
    imageCount: ui.common.imageCount,
    dialog: ui.common.dialog,
  };
}
