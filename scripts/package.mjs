/** Builds the ZIP for a buyer from the last commit: no secrets, databases or private photos. */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
if (git('status', '--porcelain')) {
  console.error('Commit your changes first: the package is made from the last commit.');
  process.exit(1);
}
execFileSync(process.execPath, ['scripts/check-leaks.mjs'], { stdio: 'inherit' });
const { name, version } = JSON.parse(fs.readFileSync('package.json', 'utf8'));
fs.mkdirSync('release', { recursive: true });
const file = `release/${name}-${version}.zip`;
git('archive', '--format=zip', `--prefix=${name}/`, '-o', file, 'HEAD');
console.log(`${file} written (${(fs.statSync(file).size / 1e6).toFixed(1)} MB).`);
