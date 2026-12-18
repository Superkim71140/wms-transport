#!/usr/bin/env node
/**
 * Deterministic Brand Logo & Favicon Generator for WMS TRANSPORT.
 * Uses already-installed `sharp` (zero new dependencies).
 *
 * Key algorithm:
 *   4-connected BFS flood-fill from image borders removes ONLY exterior near-white background
 *   while preserving 100% of interior white outlines, star fills, and "TRANSPORT" text.
 */

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const PUBLIC_SOURCE = path.join(ROOT, "public", "S__12492818.jpg");
const RAW_DIR = path.join(ROOT, "assets-raw");
const RAW_SOURCE = path.join(RAW_DIR, "S__12492818.jpg");

const inputPath = fs.existsSync(PUBLIC_SOURCE)
  ? PUBLIC_SOURCE
  : fs.existsSync(RAW_SOURCE)
    ? RAW_SOURCE
    : null;

if (!inputPath) {
  console.error("❌ Source logo not found at public/S__12492818.jpg or assets-raw/S__12492818.jpg");
  process.exit(1);
}

/**
 * Build a valid multi-frame ICO binary wrapping PNG payloads (supported by all modern browsers & OSes).
 */
function buildIcoFromPngs(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = ICO
  header.writeUInt16LE(count, 4);

  const dirEntries = [];
  let offset = 6 + count * 16;

  for (const { size, data } of pngBuffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8); // image size
    entry.writeUInt32LE(offset, 12); // image offset
    dirEntries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...dirEntries, ...pngBuffers.map((p) => p.data)]);
}

async function generateSquareBadgePng(trimmedPngBuf, size, paddingRatio, roundedCorners) {
  const innerSize = Math.round(size * (1 - paddingRatio * 2));
  const resizedLogo = await sharp(trimmedPngBuf)
    .resize(innerSize, innerSize, { fit: "inside", withoutEnlargement: false })
    .png()
    .toBuffer();

  const meta = await sharp(resizedLogo).metadata();
  const left = Math.round((size - (meta.width || innerSize)) / 2);
  const top = Math.round((size - (meta.height || innerSize)) / 2);

  if (roundedCorners) {
    const radius = Math.max(3, Math.round(size * 0.18));
    const roundedBgSvg = Buffer.from(
      `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}" fill="#FFFFFF"/></svg>`
    );
    return sharp(roundedBgSvg)
      .composite([{ input: resizedLogo, left, top }])
      .png({ compressionLevel: 9 })
      .toBuffer();
  }

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 255, g: 255, b: 255, alpha: 1 },
    },
  })
    .composite([{ input: resizedLogo, left, top }])
    .flatten({ background: "#FFFFFF" })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

async function main() {
  console.log(`🎨 Processing source logo: ${path.relative(ROOT, inputPath)}`);

  // 1. Decode to raw RGBA
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width: w, height: h } = info;
  const rgba = new Uint8Array(data);
  const exterior = new Uint8Array(w * h);

  // 2. 4-connected BFS flood-fill starting strictly from all border edges
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const isExteriorWhite = (idx) => {
    const o = idx * 4;
    const r = rgba[o];
    const g = rgba[o + 1];
    const b = rgba[o + 2];
    return r > 235 && g > 235 && b > 235;
  };

  const enqueue = (idx) => {
    if (exterior[idx] === 0 && isExteriorWhite(idx)) {
      exterior[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x);
    enqueue((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    enqueue(y * w);
    enqueue(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueue(idx - 1);
    if (x < w - 1) enqueue(idx + 1);
    if (y > 0) enqueue(idx - w);
    if (y < h - 1) enqueue(idx + w);
  }

  // Zero out exterior pixels completely
  for (let i = 0; i < w * h; i++) {
    if (exterior[i] === 1) {
      rgba[i * 4 + 3] = 0;
    }
  }

  // 3. Anti-aliased edge feathering along exterior contour (2 passes for crisp zero-halo edges)
  for (let pass = 0; pass < 2; pass++) {
    const toFeather = [];
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (rgba[idx * 4 + 3] === 0) continue;
        const touchesTransparent =
          rgba[(idx - 1) * 4 + 3] === 0 ||
          rgba[(idx + 1) * 4 + 3] === 0 ||
          rgba[(idx - w) * 4 + 3] === 0 ||
          rgba[(idx + w) * 4 + 3] === 0;
        if (!touchesTransparent) continue;

        const o = idx * 4;
        const lum = 0.299 * rgba[o] + 0.587 * rgba[o + 1] + 0.114 * rgba[o + 2];
        if (lum > 95) {
          toFeather.push({ o, lum });
        }
      }
    }
    for (const { o, lum } of toFeather) {
      if (lum >= 230) {
        rgba[o + 3] = 0;
      } else {
        const alphaNorm = Math.max(0, Math.min(1, (230 - lum) / (230 - 55)));
        rgba[o + 3] = Math.round(alphaNorm * 255);
        // Darken fringe pixel slightly toward contour black so zero white halo appears on dark navy
        rgba[o] = Math.min(rgba[o], 36);
        rgba[o + 1] = Math.min(rgba[o + 1], 34);
        rgba[o + 2] = Math.min(rgba[o + 2], 34);
      }
    }
  }

  // 4. Compute tight non-transparent bounding box & crop with uniform 8px safe padding
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (rgba[(y * w + x) * 4 + 3] > 16) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;

  const trimmedPngBuf = await sharp(Buffer.from(rgba), {
    raw: { width: w, height: h, channels: 4 },
  })
    .extract({ left: minX, top: minY, width: cropW, height: cropH })
    .extend({
      top: 8,
      bottom: 8,
      left: 8,
      right: 8,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  // 5. Generate 640px wide transparent WebP & PNG
  const webpPath = path.join(ROOT, "public", "images", "logoWMS.webp");
  const pngPath = path.join(ROOT, "public", "images", "logoWMS.png");

  await sharp(trimmedPngBuf)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 92, alphaQuality: 100, effort: 6 })
    .toFile(webpPath);

  await sharp(trimmedPngBuf)
    .resize({ width: 640, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(pngPath);

  // Verify alpha integrity on generated WebP (exterior corner = 0, interior white TRANSPORT text = 255)
  const verify = await sharp(webpPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const vw = verify.info.width;
  const vh = verify.info.height;
  const cornerAlpha = verify.data[3];
  let interiorSolidWhitePixels = 0;
  // Scan TRANSPORT text region (y: 82%..93%, x: 26%..66%)
  for (let y = Math.floor(vh * 0.82); y < Math.floor(vh * 0.93); y++) {
    for (let x = Math.floor(vw * 0.26); x < Math.floor(vw * 0.66); x++) {
      const o = (y * vw + x) * 4;
      if (verify.data[o] > 235 && verify.data[o + 1] > 235 && verify.data[o + 2] > 235 && verify.data[o + 3] === 255) {
        interiorSolidWhitePixels++;
      }
    }
  }
  if (cornerAlpha !== 0 || interiorSolidWhitePixels < 200) {
    throw new Error(
      `Alpha verification failed! cornerAlpha=${cornerAlpha}, interiorSolidWhitePixels=${interiorSolidWhitePixels}`
    );
  }
  console.log(
    `✅ Alpha verified: exterior corner alpha=${cornerAlpha}, interior solid white "TRANSPORT" pixels=${interiorSolidWhitePixels}`
  );

  // 6. Generate favicon & app icon suite
  const fav16 = await generateSquareBadgePng(trimmedPngBuf, 16, 0.06, true);
  const fav32 = await generateSquareBadgePng(trimmedPngBuf, 32, 0.08, true);
  const apple180 = await generateSquareBadgePng(trimmedPngBuf, 180, 0.12, false);
  const icon192 = await generateSquareBadgePng(trimmedPngBuf, 192, 0.12, false);
  const icon512 = await generateSquareBadgePng(trimmedPngBuf, 512, 0.12, false);
  const icoBuf = buildIcoFromPngs([
    { size: 16, data: fav16 },
    { size: 32, data: fav32 },
  ]);

  const outputs = [
    { rel: "public/favicon-16x16.png", buf: fav16 },
    { rel: "public/favicon-32x32.png", buf: fav32 },
    { rel: "public/favicon.ico", buf: icoBuf },
    { rel: "public/apple-touch-icon.png", buf: apple180 },
    { rel: "public/icon-192.png", buf: icon192 },
    { rel: "public/icon-512.png", buf: icon512 },
  ];

  for (const out of outputs) {
    fs.writeFileSync(path.join(ROOT, out.rel), out.buf);
  }

  // 7. Move raw JPG out of public/ into gitignored assets-raw/
  if (fs.existsSync(PUBLIC_SOURCE)) {
    fs.mkdirSync(RAW_DIR, { recursive: true });
    fs.renameSync(PUBLIC_SOURCE, RAW_SOURCE);
    console.log("📦 Moved public/S__12492818.jpg -> assets-raw/S__12492818.jpg (gitignored)");
  }

  // Print summary table
  const allGenerated = [
    "public/images/logoWMS.webp",
    "public/images/logoWMS.png",
    "public/favicon-16x16.png",
    "public/favicon-32x32.png",
    "public/favicon.ico",
    "public/apple-touch-icon.png",
    "public/icon-192.png",
    "public/icon-512.png",
  ];

  const report = [];
  for (const rel of allGenerated) {
    const full = path.join(ROOT, rel);
    const stat = fs.statSync(full);
    let dims = "16x16 + 32x32 ICO";
    let hasAlpha = false;
    if (!rel.endsWith(".ico")) {
      const m = await sharp(full).metadata();
      dims = `${m.width}x${m.height}`;
      hasAlpha = Boolean(m.hasAlpha);
    }
    report.push({ file: rel, bytes: stat.size, dims, hasAlpha });
  }
  console.log(JSON.stringify(report, null, 2));
}

main().catch((err) => {
  console.error("❌ Logo pipeline failed:", err);
  process.exit(1);
});
