'use client';

import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { useBooking } from '@/components/providers/BookingProvider';
import { Button } from '@/components/ui/Button';
import { DatePicker } from '@/components/ui/DatePicker';
import { GuestSelector, guestSummary } from '@/components/ui/GuestSelector';
import { Icon } from '@/components/ui/Icon';
import { Link } from '@/i18n/navigation';
import { enquirySchema, MIN_FILL_SECONDS } from '@/lib/validation/enquiry';
import { cn, format, formatDate, nightsBetween, toISODate, whatsappUrl } from '@/lib/utils';
import type { Locale } from '@/types';
import type { BookingLabels } from '@/types/labels';
import styles from './AvailabilityForm.module.scss';

export interface RoomOption {
  value: string;
  label: string;
  /** Most guests the room can take. */
  capacity?: number;
}

export interface AvailabilityFormProps {
  locale?: Locale;
  labels: BookingLabels;
  rooms?: RoomOption[];
  propertyName?: string;
  /** Address receiving enquiries (used for the mailto fallback). */
  email?: string;
  whatsappNumber?: string;
  /** Form endpoint (Formspree, Basin, your API…) that emails the enquiry as JSON. */
  endpoint?: string;
  /** Demo site: nothing is sent and the guest is told so. */
  demo?: boolean;
  maxAdults?: number;
  maxChildren?: number;
  minNights?: number;
  className?: string;
}

type Status = 'idle' | 'sending' | 'success' | 'ready' | 'demo' | 'error';
type Errors = Partial<Record<'dates' | 'guests' | 'name' | 'email' | 'phone' | 'message', string>>;

/**
 * Enquiry form. With an `endpoint` the request is sent for the guest. Without
 * one the message is only prepared, and the guest sends it by WhatsApp or email.
 */
export function AvailabilityForm({
  locale = 'en',
  labels,
  rooms = [],
  propertyName = 'Riad Dar Nour',
  email = '',
  whatsappNumber = '',
  endpoint,
  demo = false,
  maxAdults = 8,
  maxChildren = 6,
  minNights = 1,
  className,
}: AvailabilityFormProps) {
  const { request, setRequest } = useBooking();
  const [fields, setFields] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [prepared, setPrepared] = useState({ mailto: '', whatsapp: '' });
  const id = useId();
  const openedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const room = rooms.find((r) => r.value === request.roomSlug);
  const roomLabel = room?.label;

  const requiredNights = Math.max(minNights, request.offer?.minNights ?? 1);

  const buildMessage = () => {
    const nights = nightsBetween(request.checkIn, request.checkOut);
    const fmt = (d: Date | null) =>
      d ? formatDate(d, locale, { day: 'numeric', month: 'long', year: 'numeric' }) : '—';
    const lines = [
      format(labels.whatsappGreeting, { property: propertyName }),
      format(labels.whatsappBody, {
        checkIn: fmt(request.checkIn),
        checkOut: fmt(request.checkOut),
        nights: nights === 1 ? labels.nightsOne : format(labels.nightsMany, { count: nights }),
        guests: guestSummary(request, labels),
      }),
      roomLabel ? format(labels.whatsappRoom, { room: roomLabel }) : '',
      request.offer
        ? `${labels.offerLabel}: ${request.offer.title}${request.offer.code ? ` (${request.offer.code})` : ''}`
        : '',
      fields.message.trim(),
      format(labels.whatsappSign, { name: fields.name.trim() }),
    ];
    return lines.filter(Boolean).join('\n\n');
  };

  const values = () => ({
    ...fields,
    checkIn: request.checkIn ? toISODate(request.checkIn) : '',
    checkOut: request.checkOut ? toISODate(request.checkOut) : '',
    adults: request.adults,
    children: request.children,
    roomSlug: request.roomSlug,
    offer: request.offer?.code ?? request.offer?.title,
    locale,
  });

  const validate = (): boolean => {
    const next: Errors = {};
    const result = enquirySchema.safeParse(values());
    for (const issue of result.error?.issues ?? []) {
      const field = String(issue.path[0]);
      const text = labels[issue.message as 'required' | 'tooLong' | 'invalidEmail' | 'invalidDates'] ?? labels.required;
      if (field === 'checkIn' || field === 'checkOut') next.dates ??= text;
      else if (field === 'name' || field === 'email' || field === 'phone' || field === 'message') next[field] ??= text;
    }
    if (!next.dates && nightsBetween(request.checkIn, request.checkOut) < requiredNights) {
      next.dates = format(labels.minNights, { count: requiredNights });
    }
    if (room?.capacity && request.adults + request.children > room.capacity) {
      next.guests = format(labels.tooManyGuests, { count: room.capacity });
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    // Robots fill the hidden field or answer within a moment.
    if (honeypot.current?.value || Date.now() - openedAt.current < MIN_FILL_SECONDS * 1000) {
      setStatus('error');
      return;
    }

    const message = buildMessage();
    const subject = format(labels.emailSubject, {
      checkIn: request.checkIn ? formatDate(request.checkIn, locale) : '',
      checkOut: request.checkOut ? formatDate(request.checkOut, locale) : '',
    });

    if (!endpoint) {
      setPrepared({
        mailto: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
        whatsapp: whatsappNumber ? whatsappUrl(message, whatsappNumber) : '',
      });
      setStatus(demo ? 'demo' : 'ready');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...enquirySchema.parse(values()),
          _subject: subject,
          website: honeypot.current?.value ?? '',
          filledInSeconds: Math.round((Date.now() - openedAt.current) / 1000),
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
      <div className={cn(styles.availabilityFormSent, className)} role="status">
        <Icon name="check" size={28} className={styles.availabilityFormIcon} />
        <p className={styles.availabilityFormSuccess}>{labels.success}</p>
      </div>
    );
  }

  if (status === 'demo') {
    return (
      <div className={cn(styles.availabilityFormDemo, className)} role="status">
        <p className={styles.availabilityFormDemoText}>{labels.demoText}</p>
      </div>
    );
  }

  if (status === 'ready') {
    return (
      <div className={cn(styles.availabilityFormDemo, className)} role="status">
        <p className={styles.availabilityFormReadyTitle}>{labels.readyTitle}</p>
        <p className={styles.availabilityFormReadyText}>{labels.readyText}</p>
        <div className={styles.availabilityFormActions}>
          {prepared.whatsapp ? (
            <Button href={prepared.whatsapp} external icon="whatsapp" iconPosition="start">
              {labels.sendWhatsApp}
            </Button>
          ) : null}
          <Button href={prepared.mailto} variant="outline" icon="mail" iconPosition="start">
            {labels.sendEmail}
          </Button>
        </div>
      </div>
    );
  }

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${id}-${key}-error`} role="alert" className={styles.availabilityFormError}>
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className={cn(styles.availabilityFormFields, className)}>
      {request.offer ? (
        <div className={styles.availabilityFormOffer}>
          <span>
            {labels.offerLabel}: <strong className={styles.availabilityFormOfferTitle}>{request.offer.title}</strong>
          </span>
          <button
            type="button"
            onClick={() => setRequest({ offer: undefined })}
            className={styles.availabilityFormRemoveOfferButton}
          >
            {labels.removeOffer}
          </button>
        </div>
      ) : null}
      <div>
        <DatePicker
          variant="field"
          value={{ checkIn: request.checkIn, checkOut: request.checkOut }}
          onChange={(range) => setRequest(range)}
          locale={locale}
          labels={labels}
          minNights={requiredNights}
        />
        {fieldError('dates')}
      </div>

      <div className={styles.availabilityFormPair}>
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
            <label htmlFor={`${id}-room`} className={styles.availabilityFormHiddenLabel}>
              {labels.room}
            </label>
            <select
              id={`${id}-room`}
              value={request.roomSlug ?? ''}
              onChange={(e) => setRequest({ roomSlug: e.target.value || undefined })}
              className={styles.availabilityFormSelect}
            >
              <option value="">{labels.anyRoom}</option>
              {rooms.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>
      {fieldError('guests')}

      <div className={styles.availabilityFormPair}>
        <div>
          <label htmlFor={`${id}-name`} className={styles.availabilityFormLabel}>
            {labels.name}
          </label>
          <input
            id={`${id}-name`}
            className={styles.availabilityFormInput}
            autoComplete="name"
            value={fields.name}
            onChange={(e) => setFields({ ...fields, name: e.target.value })}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            maxLength={120}
            required
          />
          {fieldError('name')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={styles.availabilityFormLabel}>
            {labels.email}
          </label>
          <input
            id={`${id}-email`}
            type="email"
            className={styles.availabilityFormInput}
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
        <label htmlFor={`${id}-phone`} className={styles.availabilityFormLabel}>
          {labels.phone}
        </label>
        <input
          id={`${id}-phone`}
          type="tel"
          className={styles.availabilityFormInput}
          autoComplete="tel"
          maxLength={40}
          aria-invalid={!!errors.phone}
          dir="ltr"
          value={fields.phone}
          onChange={(e) => setFields({ ...fields, phone: e.target.value })}
        />
        {fieldError('phone')}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={styles.availabilityFormLabel}>
          {labels.message}
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          maxLength={2000}
          className={styles.availabilityFormTextarea}
          placeholder={labels.messagePlaceholder}
          value={fields.message}
          onChange={(e) => setFields({ ...fields, message: e.target.value })}
        />
        {fieldError('message')}
      </div>

      {status === 'error' ? (
        <p role="alert" className={styles.availabilityFormFailure}>
          {labels.error}
        </p>
      ) : null}

      <div aria-hidden className={styles.availabilityFormTrap}>
        <label htmlFor={`${id}-website`}>{labels.honeypot}</label>
        <input ref={honeypot} id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className={styles.availabilityFormPrivacyNote}>
        {labels.privacyNote}{' '}
        <Link href="/legal/privacy" className={styles.availabilityFormPrivacyLink}>
          {labels.privacyLink}
        </Link>
      </p>

      <Button type="submit" size="lg" shape="arch" fullWidth icon="arrow" disabled={status === 'sending'}>
        {status === 'sending' ? labels.sending : labels.submit}
      </Button>
    </form>
  );
}
