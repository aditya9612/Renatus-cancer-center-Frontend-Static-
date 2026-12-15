import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const IMAGES_DIR = path.join(ROOT, 'public', 'images');
const LOGO_PATH = path.join(ROOT, 'public', 'logo', 'renatus-logo.png');
const MANIFEST_OUT = path.join(ROOT, 'src', 'data', 'imageManifest.ts');

const SKIP_FILES = new Set([
  'public/images/doctor-breast-surgeon.jpg',
  'public/images/doctor-oncologist-1.jpg',
]);

function walkJpgs(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkJpgs(full));
    } else if (/\.jpe?g$/i.test(entry.name)) {
      const rel = path.relative(ROOT, full).replace(/\\/g, '/');
      if (!SKIP_FILES.has(rel)) {
        results.push(full);
      }
    }
  }
  return results.sort();
}

async function optimizeImage(filePath) {
  const relFromPublic = '/' + path.relative(path.join(ROOT, 'public'), filePath).replace(/\\/g, '/');
  const parsed = path.parse(filePath);
  const inputBuffer = fs.readFileSync(filePath);
  const meta = await sharp(inputBuffer).metadata();

  const origWidth = meta.width ?? 1024;
  const origHeight = meta.height ?? 768;

  // Re-encode JPEG cleanly (mozjpeg, progressive) without changing dimensions
  const jpgBuf = await sharp(inputBuffer)
    .jpeg({ quality: 82, mozjpeg: true, progressive: true })
    .toBuffer();

  if (jpgBuf.length < inputBuffer.length) {
    fs.writeFileSync(filePath, jpgBuf);
  }

  // Full-resolution WebP & AVIF
  const webpPath = path.join(parsed.dir, `${parsed.name}.webp`);
  const avifPath = path.join(parsed.dir, `${parsed.name}.avif`);

  await sharp(inputBuffer).webp({ quality: 80, effort: 5 }).toFile(webpPath);
  await sharp(inputBuffer).avif({ quality: 58, effort: 5 }).toFile(avifPath);

  const has640 = origWidth > 720;
  if (has640) {
    const webp640 = path.join(parsed.dir, `${parsed.name}-640w.webp`);
    const avif640 = path.join(parsed.dir, `${parsed.name}-640w.avif`);
    await sharp(inputBuffer)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toFile(webp640);
    await sharp(inputBuffer)
      .resize({ width: 640, withoutEnlargement: true })
      .avif({ quality: 56, effort: 5 })
      .toFile(avif640);
  }

  const webpBase = `${parsed.dir.replace(path.join(ROOT, 'public'), '').replace(/\\/g, '/')}/${parsed.name}`;
  return {
    key: relFromPublic,
    width: origWidth,
    height: origHeight,
    webpSrc: `${webpBase}.webp`,
    avifSrc: `${webpBase}.avif`,
    webpSrcSet: has640
      ? `${webpBase}-640w.webp 640w, ${webpBase}.webp ${origWidth}w`
      : `${webpBase}.webp ${origWidth}w`,
    avifSrcSet: has640
      ? `${webpBase}-640w.avif 640w, ${webpBase}.avif ${origWidth}w`
      : `${webpBase}.avif ${origWidth}w`,
  };
}

async function optimizeLogo() {
  if (!fs.existsSync(LOGO_PATH)) return;
  const inputBuffer = fs.readFileSync(LOGO_PATH);
  const parsed = path.parse(LOGO_PATH);

  // Resize crisp 256x256 (more than enough for 64px-74px @3x retina) + webp/avif
  const pngBuf = await sharp(inputBuffer)
    .resize({ width: 256, height: 256, fit: 'contain' })
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toBuffer();
  fs.writeFileSync(LOGO_PATH, pngBuf);

  await sharp(inputBuffer)
    .resize({ width: 256, height: 256, fit: 'contain' })
    .webp({ quality: 88, lossless: false })
    .toFile(path.join(parsed.dir, `${parsed.name}.webp`));

  await sharp(inputBuffer)
    .resize({ width: 256, height: 256, fit: 'contain' })
    .avif({ quality: 72 })
    .toFile(path.join(parsed.dir, `${parsed.name}.avif`));
}

async function main() {
  const files = walkJpgs(IMAGES_DIR);
  const entries = [];
  for (const file of files) {
    const entry = await optimizeImage(file);
    entries.push(entry);
    console.log(`Optimized ${entry.key} (${entry.width}x${entry.height})`);
  }

  await optimizeLogo();
  console.log('Optimized /logo/renatus-logo.png (+ .webp/.avif)');

  const manifestObj = Object.fromEntries(entries.map((e) => [e.key, {
    width: e.width,
    height: e.height,
    webpSrc: e.webpSrc,
    avifSrc: e.avifSrc,
    webpSrcSet: e.webpSrcSet,
    avifSrcSet: e.avifSrcSet,
  }]));

  const content = `export interface ImageVariantMetadata {
  width: number;
  height: number;
  webpSrc: string;
  avifSrc: string;
  webpSrcSet: string;
  avifSrcSet: string;
}

/**
 * Generated responsive AVIF/WebP image manifest for verified public images.
 */
export const IMAGE_MANIFEST: Record<string, ImageVariantMetadata> = ${JSON.stringify(manifestObj, null, 2)};
`;

  fs.writeFileSync(MANIFEST_OUT, content, 'utf8');
  console.log(`Wrote ${path.relative(ROOT, MANIFEST_OUT)} with ${entries.length} images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
