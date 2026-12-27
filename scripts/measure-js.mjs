/** Size of the JavaScript a page asks for, compressed. Usage: node scripts/measure-js.mjs [url] */
import { gzipSync } from 'node:zlib';

const url = process.argv[2] ?? 'http://localhost:3210/';
const html = await (await fetch(url)).text();
const sources = [
  ...new Set([...html.matchAll(/<script[^>]+src="([^"]+)"(?![^>]*nomodule)/gi)].map((match) => match[1])),
];
let total = 0;
for (const source of sources) {
  const size = gzipSync(Buffer.from(await (await fetch(new URL(source, url))).arrayBuffer())).length;
  total += size;
  console.log(`${(size / 1024).toFixed(1).padStart(7)} KB  ${source.split('/').pop()}`);
}
console.log(`${(total / 1024).toFixed(1).padStart(7)} KB  JavaScript in total (gzip)`);
