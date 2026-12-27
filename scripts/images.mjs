/**
 * Builds public/images/*.webp and public/og.jpg from the private originals in
 * assets-src/photos. next/image makes the smaller sizes on request.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SOURCE = 'assets-src/photos';
const TARGET = 'public/images';
const MAX_WIDTH = 1920;

/** Part of the original to keep (0 to 1). The hammam photo is cropped so no face is shown. */
const crops = { hammam: { left: 0, top: 0, width: 0.7, height: 1 } };

await fs.mkdir(TARGET, { recursive: true });
const sizes = {};
for (const file of (await fs.readdir(SOURCE)).sort()) {
  const name = path.parse(file).name;
  let image = sharp(path.join(SOURCE, file)).rotate();
  const crop = crops[name];
  if (crop) {
    const { width, height } = await sharp(path.join(SOURCE, file)).metadata();
    image = image.extract({
      left: Math.round(crop.left * width),
      top: Math.round(crop.top * height),
      width: Math.round(crop.width * width),
      height: Math.round(crop.height * height),
    });
  }
  const info = await image
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(`${TARGET}/${name}.webp`);
  sizes[name] = [info.width, info.height];
}
await fs.writeFile('data/image-sizes.json', `${JSON.stringify(sizes, null, 2)}\n`);
await sharp(`${SOURCE}/fountain.jpg`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('public/og.jpg');
console.log(`${Object.keys(sizes).length} images written`);
