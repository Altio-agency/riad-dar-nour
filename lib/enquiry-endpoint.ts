import { siteConfig } from '@/config/site.config';

/** Where the form sends enquiries: your own service, or the built-in admin when a database is set. */
export function enquiryEndpoint(): string {
  return siteConfig.booking.enquiryEndpoint || (process.env.DATABASE_URL ? '/api/enquiries' : '');
}
