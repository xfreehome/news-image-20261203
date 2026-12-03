/**
 * news-image-20261203 — PNG validator + byte-identical copier.
 *
 * Reads entry.png next to this file, validates it as a real PNG
 * (signature, per-chunk CRC walk, IDAT inflate, expected raw-size
 * check), then writes a byte-identical copy to /output/entry.png.
 *
 * Run:  node main.ts   (Node 22; no dependencies)
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "entry.png");
const OUT_DIR = "/output";
const OUT = join(OUT_DIR, "entry.png");

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

function crc32(buf: Buffer): number {
  // Standard CRC-32 (IEEE 802.3) over the given bytes.
  let table: number[] | null = (crc32 as any)._table ?? null;
  if (!table) {
    table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    (crc32 as any)._table = table;
  }
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc = table[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function fail(message: string): never {
  throw new Error(`PNG validation failed: ${message}`);
}

const data = readFileSync(SRC);
if (data.length < 8 || !data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail("bad PNG signature");
}

let offset = 8;
let width = 0;
let height = 0;
let bitDepth = 0;
let colorType = 0;
const idatParts: Buffer[] = [];
let sawIhdr = false;
let sawIend = false;

while (offset + 12 <= data.length) {
  const length = data.readUInt32BE(offset);
  const type = data.toString("latin1", offset + 4, offset + 8);
  const chunkStart = offset + 8;
  const chunkEnd = chunkStart + length;
  if (chunkEnd + 4 > data.length) {
    fail(`chunk ${type} overruns file`);
  }
  const chunkData = data.subarray(chunkStart, chunkEnd);
  const storedCrc = data.readUInt32BE(chunkEnd);
  const typeBytes = data.subarray(offset + 4, offset + 8);
  const actualCrc = crc32(Buffer.concat([typeBytes, chunkData]));
  if (storedCrc !== actualCrc) {
    fail(`chunk ${type} CRC mismatch (stored ${storedCrc}, got ${actualCrc})`);
  }
  if (type === "IHDR") {
    if (sawIhdr) fail("duplicate IHDR");
    sawIhdr = true;
    if (length !== 13) fail("IHDR must be 13 bytes");
    width = chunkData.readUInt32BE(0);
    height = chunkData.readUInt32BE(4);
    bitDepth = chunkData[8];
    colorType = chunkData[9];
    if (chunkData[10] !== 0 || chunkData[11] !== 0 || chunkData[12] !== 0) {
      fail("unsupported compression/filter/interlace method");
    }
  } else if (type === "IDAT") {
    idatParts.push(Buffer.from(chunkData));
  } else if (type === "IEND") {
    if (length !== 0) fail("IEND must be empty");
    sawIend = true;
    offset = chunkEnd + 4;
    break;
  }
  offset = chunkEnd + 4;
}

if (!sawIhdr) fail("missing IHDR");
if (!sawIend) fail("missing IEND");
if (offset !== data.length) fail("trailing bytes after IEND");
if (idatParts.length === 0) fail("no IDAT chunks");
if (width !== 1024 || height !== 1024) {
  fail(`expected exactly 1024x1024, got ${width}x${height}`);
}

// Bytes per pixel for the colour types this entry uses.
const channelsByColorType: Record<number, number> = {
  0: 1, // greyscale
  2: 3, // RGB
  3: 1, // palette
  4: 2, // greyscale + alpha
  6: 4, // RGBA
};
const channels = channelsByColorType[colorType];
if (channels === undefined) fail(`unknown colour type ${colorType}`);
if (bitDepth !== 8) fail(`expected 8-bit depth, got ${bitDepth}`);

// Each scanline carries one filter byte plus width * channels bytes.
const expectedRawSize = height * (1 + width * channels);
const raw = inflateSync(Buffer.concat(idatParts));
if (raw.length !== expectedRawSize) {
  fail(
    `inflated IDAT size ${raw.length} != expected ${expectedRawSize} ` +
      `(${width}x${height}, colour type ${colorType})`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, data);
const written = readFileSync(OUT);
if (written.length !== data.length || !written.equals(data)) {
  fail("output is not byte-identical to the source PNG");
}
console.log(
  `OK: ${width}x${height} PNG, ${data.length} bytes, ` +
    `colour type ${colorType}, ${idatParts.length} IDAT chunk(s) ` +
    `-> ${OUT} (byte-identical)`,
);
