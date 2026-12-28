/* Pure zero-dependency Node.js PNG icon generator for Rift Tactics */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 table for valid PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}
function encodePng(size, rgba) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// Signed distance to a regular pointy-top hexagon centered at (32, 32)
function sdHex(px, py, r) {
  let x = Math.abs(px - 32);
  let y = Math.abs(py - 32);
  const kx = -0.866025404;
  const ky = 0.5;
  const kz = 0.577350269;
  const d = Math.min(0, kx * x + ky * y);
  x -= 2 * d * kx;
  y -= 2 * d * ky;
  x -= Math.max(-kz * r, Math.min(kz * r, x));
  y -= r;
  return Math.hypot(x, y) * Math.sign(y);
}
function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}
function blend(dst, idx, r, g, b, a) {
  const inv = 1 - a;
  dst[idx] = Math.round(r * a + dst[idx] * inv);
  dst[idx + 1] = Math.round(g * a + dst[idx + 1] * inv);
  dst[idx + 2] = Math.round(b * a + dst[idx + 2] * inv);
  dst[idx + 3] = 255;
}
function cov(d, w) {
  return Math.max(0, Math.min(1, 0.5 - d / Math.max(0.05, w)));
}

function renderIcon(size, scale) {
  const rgba = Buffer.alloc(size * size * 4);
  const aa = (64 / (size * scale)) * 1.1;
  const gridStep = size / 8;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const t = (x + y) / (size * 2);
      // Obsidian-slate diagonal background gradient
      rgba[idx] = Math.round(20 * (1 - t) + 10 * t);
      rgba[idx + 1] = Math.round(26 * (1 - t) + 13 * t);
      rgba[idx + 2] = Math.round(36 * (1 - t) + 19 * t);
      rgba[idx + 3] = 255;

      // Subtle radial amber glow
      const distC = Math.hypot(x - size / 2, y - size / 2) / (size * 0.48);
      if (distC < 1) {
        const g = (1 - distC) * (1 - distC) * 0.30;
        blend(rgba, idx, 245, 158, 11, g);
      }

      // Faint tactical grid lines
      const gx = x % gridStep;
      const gy = y % gridStep;
      if ((x > 0 && gx < 1.2) || (y > 0 && gy < 1.2)) {
        blend(rgba, idx, 203, 213, 225, 0.08);
      }

      // Transform pixel into 64x64 emblem coordinate space
      const px = 32 + ((x + 0.5) - size / 2) * (64 / (size * scale));
      const py = 32 + ((y + 0.5) - size / 2) * (64 / (size * scale));

      // Outer filled hexagon
      const dHex = sdHex(px, py, 25);
      const aFill = cov(dHex, aa);
      if (aFill > 0) {
        const ht = Math.max(0, Math.min(1, (py - 3) / 58));
        blend(rgba, idx, 29 * (1 - ht) + 16 * ht, 37 * (1 - ht) + 21 * ht, 50 * (1 - ht) + 29 * ht, aFill);
      }

      // Amber hexagon border
      const aBorder = cov(Math.abs(dHex) - 1.55, aa);
      if (aBorder > 0) blend(rgba, idx, 245, 158, 11, aBorder);

      // Subtle inner dashed hexagon
      const dInner = sdHex(px, py, 19);
      const aInnerRing = cov(Math.abs(dInner) - 0.65, aa);
      if (aInnerRing > 0) {
        const ang = Math.atan2(py - 32, px - 32);
        const dash = Math.sin(ang * 12) > -0.1 ? 1 : 0;
        if (dash) blend(rgba, idx, 251, 191, 36, aInnerRing * 0.34);
      }

      // Kinetic amber arrow shaft + arrowhead
      const dShaft = sdSegment(px, py, 18, 32, 44, 32);
      const dTop = sdSegment(px, py, 34, 21, 45, 32);
      const dBot = sdSegment(px, py, 34, 43, 45, 32);
      const dArrow = Math.min(dShaft, dTop, dBot) - 2.15;
      const aArrow = cov(dArrow, aa);
      if (aArrow > 0) blend(rgba, idx, 251, 191, 36, aArrow);

      // Cyan energy core dot + soft halo + specular highlight
      const dCore = Math.hypot(px - 20, py - 32);
      const aHalo = cov(dCore - 6.2, aa);
      if (aHalo > 0) blend(rgba, idx, 56, 189, 248, aHalo * 0.28);
      const aDot = cov(dCore - 3.9, aa);
      if (aDot > 0) blend(rgba, idx, 56, 189, 248, aDot);
      const dSpec = Math.hypot(px - 18.8, py - 30.8);
      const aSpec = cov(dSpec - 1.25, aa);
      if (aSpec > 0) blend(rgba, idx, 224, 242, 254, aSpec * 0.85);
    }
  }
  return encodePng(size, rgba);
}

const outDir = path.join(__dirname, 'icons');
fs.mkdirSync(outDir, { recursive: true });
const specs = [
  ['icon-180.png', 180, 0.80],
  ['icon-192.png', 192, 0.82],
  ['icon-512.png', 512, 0.82],
  ['icon-maskable-512.png', 512, 0.62],
];
for (const [name, size, scale] of specs) {
  const buf = renderIcon(size, scale);
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log(`Generated ${name} (${buf.length} B)`);
}
