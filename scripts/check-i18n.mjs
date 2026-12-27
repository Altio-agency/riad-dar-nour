/** Every language must have the same keys and the same {placeholders}, with no empty text. */
import fs from 'node:fs';

const flatten = (value, prefix = '') =>
  Object.entries(value).flatMap(([key, item]) =>
    typeof item === 'object' ? flatten(item, `${prefix}${key}.`) : [[`${prefix}${key}`, item]],
  );
const slots = (text) => [...new Set(text.match(/\{\w+\}/g) ?? [])].sort().join();
const load = (locale) => new Map(flatten(JSON.parse(fs.readFileSync(`messages/${locale}.json`, 'utf8'))));

const base = load('en');
const problems = [];
for (const locale of ['fr', 'es', 'ar']) {
  const other = load(locale);
  for (const [key, text] of base) {
    if (!other.get(key)?.trim()) problems.push(`${locale}: "${key}" is missing or empty`);
    else if (slots(text) !== slots(other.get(key))) problems.push(`${locale}: "${key}" has different placeholders`);
  }
  for (const key of other.keys()) if (!base.has(key)) problems.push(`${locale}: "${key}" is not in English`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Translations: ${base.size} keys match in 4 languages.`);
