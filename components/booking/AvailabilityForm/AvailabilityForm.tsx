'use client';

import { useId, useState, type FormEvent } from 'react';
import { useBooking } from '@/components/providers/BookingProvider';
import { Button } from '@/components/ui/Button';
import { DatePicker } from '@/components/ui/DatePicker';
import { GuestSelector, guestSummary } from '@/components/ui/GuestSelector';
import { Icon } from '@/components/ui/Icon';
import { defaultLabels } from '@/lib/labels';
import { cn, format, formatDate, nightsBetween, toISODate, whatsappUrl } from '@/lib/utils';
import type { Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';

export interface RoomOption {
  value: string;
  label: string;
}

export interface AvailabilityFormProps {
  locale?: Locale;
  labels?: BookingLabels;
  rooms?: RoomOption[];
  propertyName?: string;
  /** Address receiving enquiries (used for the mailto fallback). */
  email?: string;
  whatsappNumber?: string;
  /** Form endpoint (Formspree, Basin, your API…) that emails the enquiry as JSON. */
  endpoint?: string;
  /** Open WhatsApp with a pre-filled message after submitting. */
  openWhatsApp?: boolean;
  maxAdults?: number;
  maxChildren?: number;
  minNights?: number;
  className?: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';
type Errors = Partial<Record<'dates' | 'name' | 'email', string>>;

/**
 * Enquiry form: emails the request (via `endpoint` or the guest's mail app)
 * and opens WhatsApp with the dates and party already written out.
 */
export function AvailabilityForm({
  locale = 'en',
  labels = defaultLabels.booking,
  rooms = [],
  propertyName = 'Riad Dar Nour',
  email = 'stay@example.com',
  whatsappNumber = '212600000000',
  endpoint,
  openWhatsApp = true,
  maxAdults = 8,
  maxChildren = 6,
  minNights = 1,
  className,
}: AvailabilityFormProps) {
  const { request, setRequest } = useBooking();
  const [fields, setFields] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [mailto, setMailto] = useState<string | null>(null);
  const id = useId();

  const roomLabel = rooms.find((r) => r.value === request.roomSlug)?.label;

  const buildMessage = () => {
    const nights = nightsBetween(request.checkIn, request.checkOut);
    const fmt = (d: Date | null) => (d ? formatDate(d, locale, { day: 'numeric', month: 'long', year: 'numeric' }) : '—');
    const lines = [
      format(labels.whatsappGreeting, { property: propertyName }),
      format(labels.whatsappBody, {
        checkIn: fmt(request.checkIn),
        checkOut: fmt(request.checkOut),
        nights: nights === 1 ? labels.nightsOne : format(labels.nightsMany, { count: nights }),
        guests: guestSummary(request, labels),
      }),
      roomLabel ? format(labels.whatsappRoom, { room: roomLabel }) : '',
      fields.message.trim(),
      format(labels.whatsappSign, { name: fields.name.trim() }),
    ];
    return lines.filter(Boolean).join('\n\n');
  };

  const validate = (): boolean => {
    const next: Errors = {};
    if (!request.checkIn || !request.checkOut) next.dates = labels.invalidDates;
    if (!fields.name.trim()) next.name = labels.required;
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) next.email = labels.invalidEmail;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const message = buildMessage();
    const subject = format(labels.emailSubject, {
      checkIn: request.checkIn ? formatDate(request.checkIn, locale) : '',
      checkOut: request.checkOut ? formatDate(request.checkOut, locale) : '',
    });

    // Open WhatsApp synchronously so the browser treats it as a user action.
    if (openWhatsApp) window.open(whatsappUrl(message, whatsappNumber), '_blank', 'noopener,noreferrer');

    if (!endpoint) {
      setMailto(`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`);
      setStatus('success');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: subject,
          name: fields.name,
          email: fields.email,
          phone: fields.phone,
          checkIn: request.checkIn ? toISODate(request.checkIn) : '',
          checkOut: request.checkOut ? toISODate(request.checkOut) : '',
          adults: request.adults,
          children: request.children,
          room: roomLabel ?? '',
          message,
          locale,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={cn('rounded-xl border border-olive/40 bg-olive/10 p-6', className)} role="status">
        <Icon name="check" size={28} className="text-olive" />
        <p className="mt-3 text-lg leading-relaxed">{labels.success}</p>
        {mailto ? (
          <a href={mailto} className="mt-4 inline-flex items-center gap-2 font-medium text-accent-text underline-offset-4 hover:underline">
            <Icon name="mail" size={18} />
            {labels.email}
          </a>
        ) : null}
      </div>
    );
  }

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} className="mt-1.5 text-sm text-accent-text">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className={cn('space-y-5', className)}>
      <div>
        <DatePicker
          variant="field"
          value={{ checkIn: request.checkIn, checkOut: request.checkOut }}
          onChange={(range) => setRequest(range)}
          locale={locale}
          labels={labels}
          minNights={minNights}
        />
        {fieldError('dates')}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <GuestSelector
          variant="field"
          value={{ adults: request.adults, children: request.children }}
          onChange={(guests) => setRequest(guests)}
          labels={labels}
          maxAdults={maxAdults}
          maxChildren={maxChildren}
        />
        {rooms.length > 0 ? (
          <div>
            <label htmlFor={`${id}-room`} className="sr-only">
              {labels.room}
            </label>
            <select
              id={`${id}-room`}
              value={request.roomSlug ?? ''}
              onChange={(e) => setRequest({ roomSlug: e.target.value || undefined })}
              className="field h-full min-h-[3.4rem]"
            >
              <option value="">{labels.anyRoom}</option>
              {rooms.map((room) => (
                <option key={room.value} value={room.value}>
                  {room.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="field-label">
            {labels.name}
          </label>
          <input
            id={`${id}-name`}
            className="field"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => setFields({ ...fields, name: e.target.value })}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            required
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="field-label">
            {labels.email}
          </label>
          <input
            id={`${id}-email`}
            type="email"
            className="field"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => setFields({ ...fields, email: e.target.value })}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            required
          />
          {fieldError('email')}
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className="field-label">
          {labels.phone}
        </label>
        <input
          id={`${id}-phone`}
          type="tel"
          className="field"
          autoComplete="tel"
          dir="ltr"
          value={fields.phone}
          onChange={(e) => setFields({ ...fields, phone: e.target.value })}
        />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="field-label">
          {labels.message}
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          className="field resize-y"
          placeholder={labels.messagePlaceholder}
          value={fields.message}
          onChange={(e) => setFields({ ...fields, message: e.target.value })}
        />
      </div>

      {status === 'error' ? (
        <p role="alert" className="rounded-md bg-accent/10 p-4 text-sm text-accent-text">
          {labels.error}
        </p>
      ) : null}

      <Button type="submit" size="lg" shape="arch" fullWidth icon={openWhatsApp ? 'whatsapp' : 'arrow'} disabled={status === 'sending'}>
        {status === 'sending' ? labels.sending : openWhatsApp ? labels.submitWhatsApp : labels.submit}
      </Button>
    </form>
  );
}
