/** Stops secrets, private files and debug output from entering the repository. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const files = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n')
  .filter(Boolean);
const badFiles =
  /(^|\/)\.env(\.(?!example$)[^/]*)?$|\.(db|sqlite|pem|key|pfx)$|first-login\.txt$|playbook.*\.pdf$|START-PROMPT/i;
const badText = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['API key', /\b(sk_live_|re_[A-Za-z0-9]{16}|ghp_[A-Za-z0-9]{20}|AKIA[A-Z0-9]{16})/],
  ['password in a database URL', /mysql:\/\/[^:\s'"]+:(?!password@|PASSWORD@|\$)[^@\s'"]+@/],
];
const problems = [];
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  if (badFiles.test(file)) problems.push(`${file}: private file`);
  if (file === 'scripts/check-leaks.mjs') continue;
  if (!/\.(m?[jt]sx?|json|md|ya?ml|scss|css|prisma|example)$/.test(file) || file === 'package-lock.json') continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const [name, pattern] of badText) if (pattern.test(text)) problems.push(`${file}: ${name}`);
  if (/^(app|components|lib|server|pages)\//.test(file) && /console\.log\(|debugger;/.test(text))
    problems.push(`${file}: debug output`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Leaks: ${files.length} files clean.`);
