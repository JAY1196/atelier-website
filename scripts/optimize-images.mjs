import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const RAW_DIR = path.resolve('src/assets/raw');
const OUT_DIR = path.resolve('src/assets/images');
const MANIFEST_PATH = path.resolve('src/data/images.manifest.json');
const TARGET_WIDTHS = [640, 1280, 1920];
const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

async function run() {
  await fs.mkdir(RAW_DIR, { recursive: true });
  await fs.mkdir(OUT_DIR, { recursive: true });

  const entries = await fs.readdir(RAW_DIR, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && SUPPORTED_EXTS.has(path.extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort();

  const manifest = {};

  if (files.length === 0) {
    console.log('No source images found in src/assets/raw/. Writing empty manifest.');
    await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    return;
  }

  for (const file of files) {
    const slotName = path.basename(file, path.extname(file));
    const inputPath = path.join(RAW_DIR, file);
    const metadata = await sharp(inputPath).rotate().metadata();
    const origWidth = metadata.width ?? 1920;
    const origHeight = metadata.height ?? 1280;

    // Include standard breakpoints <= origWidth (never upscale)
    const widthsToGenerate = TARGET_WIDTHS.filter((w) => w <= origWidth);

    // Always also include native width if larger than the biggest generated size below it
    const maxBreakpoint = widthsToGenerate.length > 0 ? widthsToGenerate[widthsToGenerate.length - 1] : 0;
    if (origWidth > maxBreakpoint) {
      widthsToGenerate.push(origWidth);
    }

    for (const width of widthsToGenerate) {
      const outName = `${slotName}-${width}.webp`;
      const outPath = path.join(OUT_DIR, outName);

      const isHero = slotName === 'hero';
      const quality = isHero ? 80 : width > 1000 ? 68 : 76;

      await sharp(inputPath)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, effort: 5 })
        .toFile(outPath);
    }

    // Tiny blurred placeholder (24px wide WebP data URI)
    const blurBuffer = await sharp(inputPath)
      .rotate()
      .resize({ width: 24, withoutEnlargement: true })
      .blur(2)
      .webp({ quality: 45 })
      .toBuffer();

    manifest[slotName] = {
      width: origWidth,
      height: origHeight,
      widths: widthsToGenerate,
      placeholder: `data:image/webp;base64,${blurBuffer.toString('base64')}`,
    };

    console.log(
      `Optimized ${file} (${origWidth}x${origHeight}) -> widths: ${widthsToGenerate
        .map((w) => `${w}w`)
        .join(', ')}`
    );
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Manifest updated: ${MANIFEST_PATH}`);
}

run().catch((err) => {
  console.error('Image optimization failed:', err);
  process.exit(1);
});
