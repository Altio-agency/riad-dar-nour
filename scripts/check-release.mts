/**
 * Stops a real launch while contact details are still examples.
 * Runs before every build. A demo build (siteConfig.demo = true) is allowed,
 * because the site then says it is a demo. Use --strict for a real release.
 */
import { siteConfig } from '../config/site.config.ts';

const strict = process.argv.includes('--strict');
const { contact, demo, url } = siteConfig as { contact: Record<string, unknown>; demo: boolean; url: string };
const problems: string[] = [];

if (/00 00 00/.test(String(contact.phone)) || !contact.phone) problems.push('contact.phone is a placeholder');
if (/0{6,}/.test(String(contact.whatsapp))) problems.push('contact.whatsapp is a placeholder');
if (/\.example$|example\./.test(String(contact.email))) problems.push('contact.email is a placeholder');
if (/localhost|example/.test(url)) problems.push('url is a placeholder');
if (strict && demo) problems.push('siteConfig.demo is still true');

if (problems.length > 0 && (strict || !demo)) {
  console.error('Release check failed:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(demo ? 'Release check: demo build, placeholders allowed.' : 'Release check passed.');
