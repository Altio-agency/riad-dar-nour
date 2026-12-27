import { describe, expect, it } from 'vitest';
import { enquirySchema } from '@/lib/validation/enquiry';

const good = {
  name: 'Lina',
  email: 'lina@example.com',
  phone: '',
  message: '',
  checkIn: '2027-03-01',
  checkOut: '2027-03-04',
  adults: 2,
  children: 0,
  locale: 'en',
};
const firstIssue = (patch: object) => enquirySchema.safeParse({ ...good, ...patch }).error?.issues[0]?.message;

describe('enquiry rules', () => {
  it('accepts a good enquiry and drops unknown fields', () => {
    expect(enquirySchema.parse({ ...good, isAdmin: true })).not.toHaveProperty('isAdmin');
  });
  it.each([
    [{ name: '  ' }, 'required'],
    [{ name: 'x'.repeat(121) }, 'tooLong'],
    [{ name: 'a\r\nBcc: b@c.d' }, 'required'],
    [{ email: 'nope' }, 'invalidEmail'],
    [{ email: 'a@b.co\nBcc: x@y.z' }, 'invalidEmail'],
    [{ message: 'x'.repeat(2001) }, 'tooLong'],
    [{ checkOut: '2027-03-01' }, 'invalidDates'],
    [{ checkIn: '' }, 'invalidDates'],
  ])('refuses %j', (patch, message) => expect(firstIssue(patch)).toBe(message));
  it('refuses impossible guest counts', () => {
    expect(enquirySchema.safeParse({ ...good, adults: 0 }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...good, children: 1.5 }).success).toBe(false);
  });
});
