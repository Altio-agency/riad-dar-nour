import * as z from 'zod/mini';

/** Seconds a person needs at least to fill the form. Faster means a robot. */
export const MIN_FILL_SECONDS = 3;

const oneLine = /^[^\r\n]*$/;
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

/** Enquiry rules, shared by the form and the API. Unknown fields are dropped. */
export const enquirySchema = z
  .object({
    name: z
      .string()
      .check(z.trim(), z.minLength(1, 'required'), z.maxLength(120, 'tooLong'), z.regex(oneLine, 'required')),
    email: z
      .string()
      .check(z.trim(), z.maxLength(200, 'invalidEmail'), z.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'invalidEmail')),
    phone: z.string().check(z.trim(), z.maxLength(40, 'tooLong'), z.regex(oneLine, 'tooLong')),
    message: z.string().check(z.trim(), z.maxLength(2000, 'tooLong')),
    checkIn: z.string().check(z.regex(isoDate, 'invalidDates')),
    checkOut: z.string().check(z.regex(isoDate, 'invalidDates')),
    adults: z.int().check(z.minimum(1), z.maximum(20)),
    children: z.int().check(z.minimum(0), z.maximum(20)),
    roomSlug: z.optional(z.string().check(z.maxLength(80))),
    offer: z.optional(z.string().check(z.maxLength(120))),
    locale: z.enum(['en', 'fr', 'es', 'ar']),
  })
  .check(z.refine((value) => value.checkOut > value.checkIn, { path: ['checkIn'], error: 'invalidDates' }));

export type EnquiryInput = z.infer<typeof enquirySchema>;
