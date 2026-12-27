import path from 'node:path';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { siteConfig } from './config/site.config';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');
const isDev = process.env.NODE_ENV === 'development';

/** Origin of an external address, or nothing for an empty or local one. */
function originOf(url: string): string {
  return /^https:\/\//.test(url) ? new URL(url.replace(/\{\w+\}/g, '')).origin : '';
}

const connect = ["'self'", originOf(siteConfig.booking.enquiryEndpoint), originOf(siteConfig.newsletter.endpoint)];
const frames = ['https://www.google.com', originOf(siteConfig.booking.widget.url)];

const csp = [
  "default-src 'self'",
  // Pages are pre-rendered, so Next's inline scripts cannot carry a per-request nonce.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src ${connect.filter(Boolean).join(' ')}${isDev ? ' ws:' : ''}`,
  `frame-src ${frames.filter(Boolean).join(' ')}`,
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Only on Vercel, where HTTPS always exists; it would break http://localhost.
  ...(process.env.VERCEL ? ['upgrade-insecure-requests'] : []),
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: csp },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Packages with native parts are loaded by Node itself, not bundled.
  serverExternalPackages: [
    'better-sqlite3',
    '@prisma/adapter-better-sqlite3',
    '@prisma/adapter-mariadb',
    '@node-rs/argon2',
  ],
  // Lets every module write: @use "abstracts" as *;
  sassOptions: { loadPaths: [path.join(process.cwd(), 'styles')] },
  // AVIF is smaller; browsers without it get WebP.
  images: { formats: ['image/avif', 'image/webp'], qualities: [60, 75] },
  // Styles travel inside the page, so the first paint waits for no extra request.
  experimental: { inlineCss: true },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Social networks must be able to load the share image.
      { source: '/og.jpg', headers: [{ key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' }] },
    ];
  },
};

export default withNextIntl(nextConfig);
