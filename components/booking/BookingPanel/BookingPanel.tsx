'use client';

import { useState } from 'react';
import { AvailabilityForm, type RoomOption } from '@/components/booking/AvailabilityForm';
import { useBooking } from '@/components/providers/BookingProvider';
import { Icon } from '@/components/ui/Icon';
import { Modal } from '@/components/ui/Modal';
import { defaultLabels } from '@/lib/labels';
import { toISODate, whatsappUrl } from '@/lib/utils';
import type { BookingRequest, Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';

export interface BookingPanelProps {
  locale?: Locale;
  labels?: BookingLabels;
  /** 'enquiry' shows the AvailabilityForm; 'widget' embeds an external booking engine. */
  demo?: boolean;
  mode?: 'enquiry' | 'widget';
  /** Booking engine URL with {checkIn} {checkOut} {adults} {children} placeholders. */
  widgetUrl?: string;
  rooms?: RoomOption[];
  propertyName?: string;
  email?: string;
  whatsappNumber?: string;
  enquiryEndpoint?: string;
  maxAdults?: number;
  maxChildren?: number;
  minNights?: number;
}

export function buildWidgetUrl(template: string, request: BookingRequest): string {
  return template
    .replace('{checkIn}', request.checkIn ? toISODate(request.checkIn) : '')
    .replace('{checkOut}', request.checkOut ? toISODate(request.checkOut) : '')
    .replace('{adults}', String(request.adults))
    .replace('{children}', String(request.children));
}

/** Slide-over panel opened by every "Book now" / "Check availability" action. */
export function BookingPanel({
  locale = 'en',
  labels = defaultLabels.booking,
  demo = false,
  mode = 'enquiry',
  widgetUrl = '',
  rooms = [],
  propertyName = 'Riad Dar Nour',
  email,
  whatsappNumber = '',
  enquiryEndpoint,
  maxAdults,
  maxChildren,
  minNights,
}: BookingPanelProps) {
  const { isOpen, close, request } = useBooking();
  const [loaded, setLoaded] = useState(false);
  const useWidget = mode === 'widget' && widgetUrl;

  return (
    <Modal
      open={isOpen}
      onClose={close}
      variant="side"
      title={useWidget ? labels.widgetTitle : labels.panelTitle}
      description={useWidget ? undefined : labels.panelIntro}
      closeLabel={labels.close}
    >
      {useWidget ? (
        <div className="relative -mx-6 -my-6 h-[calc(100svh-6rem)] sm:-mx-8">
          {!loaded ? (
            <p className="absolute inset-0 grid place-items-center text-sm text-ink-soft" role="status">
              {labels.widgetLoading}
            </p>
          ) : null}
          <iframe
            key={buildWidgetUrl(widgetUrl, request)}
            src={buildWidgetUrl(widgetUrl, request)}
            title={labels.widgetTitle}
            className="relative h-full w-full border-0"
            onLoad={() => setLoaded(true)}
            loading="lazy"
          />
        </div>
      ) : (
        <>
          <AvailabilityForm
            locale={locale}
            labels={labels}
            rooms={rooms}
            propertyName={propertyName}
            email={email}
            whatsappNumber={whatsappNumber}
            demo={demo}
            endpoint={enquiryEndpoint}
            maxAdults={maxAdults}
            maxChildren={maxChildren}
            minNights={minNights}
          />
          {whatsappNumber ? (
            <p className="mt-8 border-t border-line pt-6 text-center text-sm text-ink-soft">
              <a
                href={whatsappUrl(undefined, whatsappNumber)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium text-ink underline-offset-4 hover:underline"
              >
                <Icon name="whatsapp" size={18} />
                {labels.orWhatsApp}
              </a>
            </p>
          ) : null}
        </>
      )}
    </Modal>
  );
}
