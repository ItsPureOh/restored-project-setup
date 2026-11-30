#!/usr/bin/env node
/**
 * Package the ADORIMMY website into a single downloadable .zip archive.
 *
 * The sandbox has no `zip`/`tar` binary and the bundled Python is trimmed
 * (`os.chmod` is missing, so `zipfile` cannot even import). This script writes
 * the ZIP container by hand using only Node's standard library: zlib for
 * DEFLATE and a small table-driven CRC-32.
 *
 * Usage:
 *   node scripts/export-zip.mjs                 # -> adorimmy-site.zip
 *   node scripts/export-zip.mjs release.zip     # custom output name
 *
 * Excluded by default:
 *   node_modules/   reinstall with `npm install`
 *   dist/           regenerate with `npm run build`
 *   .git/           version control history
 *   .cache/ .vite/  local build caches
 *   *.zip *.log     so re-runs never package themselves
 */

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUTPUT_NAME = process.argv[2] || 'adorimmy-site.zip';
const OUTPUT_PATH = path.join(ROOT, path.basename(OUTPUT_NAME));

const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', '.cache', '.vite', '.idea', '.vscode']);
const SKIP_SUFFIXES = ['.zip', '.log'];
const SKIP_FILES = new Set(['.DS_Store']);

/* ------------------------------------------------------------------ CRC-32 */

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c;
  }
  return table;
})();

function crc32(buffer) {
  let c = -1;
  for (let i = 0; i < buffer.length; i += 1) {
    c = (c >>> 8) ^ CRC_TABLE[(c ^ buffer[i]) & 0xff];
  }
  return (c ^ -1) >>> 0;
}

/* --------------------------------------------------------- DOS date / time */

function dosDateTime(mtime) {
  const year = Math.max(1980, mtime.getFullYear());
  return {
    time: (mtime.getHours() << 11) | (mtime.getMinutes() << 5) | (mtime.getSeconds() >> 1),
    date: ((year - 1980) << 9) | ((mtime.getMonth() + 1) << 5) | mtime.getDate(),
  };
}

/* -------------------------------------------------------------- file walker */

function collectFiles() {
  const files = [];

  const walk = (directory) => {
    const entries = fs.readdirSync(directory, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));

    for (const entry of entries) {
      const absolute = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        if (SKIP_DIRS.has(entry.name)) continue;
        walk(absolute);
        continue;
      }

      if (!entry.isFile()) continue;
      if (SKIP_FILES.has(entry.name)) continue;
      if (SKIP_SUFFIXES.some((suffix) => entry.name.endsWith(suffix))) continue;
      if (path.resolve(absolute) === OUTPUT_PATH) continue;

      files.push(absolute);
    }
  };

  walk(ROOT);
  return files;
}

/* ------------------------------------------------------------- ZIP writing */

const LOCAL_SIG = 0x04034b50;
const CENTRAL_SIG = 0x02014b50;
const EOCD_SIG = 0x06054b50;
const UTF8_FLAG = 0x0800;

const fd = fs.openSync(OUTPUT_PATH, 'w');
let offset = 0;
let rawBytes = 0;
const centralRecords = [];

function write(buffer) {
  fs.writeSync(fd, buffer, 0, buffer.length);
  offset += buffer.length;
}

for (const absolute of collectFiles()) {
  const relative = path.relative(ROOT, absolute).split(path.sep).join('/');
  const raw = fs.readFileSync(absolute);
  const deflated = zlib.deflateRawSync(raw, { level: 9 });

  // Only use DEFLATE when it actually saves space (tiny files can grow).
  const useDeflate = deflated.length < raw.length;
  const payload = useDeflate ? deflated : raw;
  const method = useDeflate ? 8 : 0;
  const checksum = crc32(raw);
  const nameBytes = Buffer.from(relative, 'utf8');
  const { time, date } = dosDateTime(fs.statSync(absolute).mtime);

  const local = Buffer.alloc(30);
  local.writeUInt32LE(LOCAL_SIG, 0);
  local.writeUInt16LE(20, 4); // version needed to extract
  local.writeUInt16LE(UTF8_FLAG, 6);
  local.writeUInt16LE(method, 8);
  local.writeUInt16LE(time, 10);
  local.writeUInt16LE(date, 12);
  local.writeUInt32LE(checksum, 14);
  local.writeUInt32LE(payload.length, 18);
  local.writeUInt32LE(raw.length, 22);
  local.writeUInt16LE(nameBytes.length, 26);
  local.writeUInt16LE(0, 28); // extra field length

  const localOffset = offset;
  write(local);
  write(nameBytes);
  write(payload);

  centralRecords.push({ nameBytes, method, time, date, checksum, compressed: payload.length, uncompressed: raw.length, localOffset });

  rawBytes += raw.length;
}

const centralStart = offset;

for (const record of centralRecords) {
  const central = Buffer.alloc(46);
  central.writeUInt32LE(CENTRAL_SIG, 0);
  central.writeUInt16LE(20, 4); // version made by
  central.writeUInt16LE(20, 6); // version needed
  central.writeUInt16LE(UTF8_FLAG, 8);
  central.writeUInt16LE(record.method, 10);
  central.writeUInt16LE(record.time, 12);
  central.writeUInt16LE(record.date, 14);
  central.writeUInt32LE(record.checksum, 16);
  central.writeUInt32LE(record.compressed, 20);
  central.writeUInt32LE(record.uncompressed, 24);
  central.writeUInt16LE(record.nameBytes.length, 28);
  central.writeUInt16LE(0, 30); // extra field length
  central.writeUInt16LE(0, 32); // comment length
  central.writeUInt16LE(0, 34); // disk number start
  central.writeUInt16LE(0, 36); // internal attributes
  central.writeUInt32LE(0, 38); // external attributes
  central.writeUInt32LE(record.localOffset, 42);

  write(central);
  write(record.nameBytes);
}

const centralSize = offset - centralStart;

const eocd = Buffer.alloc(22);
eocd.writeUInt32LE(EOCD_SIG, 0);
eocd.writeUInt16LE(0, 4); // this disk
eocd.writeUInt16LE(0, 6); // disk with central directory
eocd.writeUInt16LE(centralRecords.length, 8);
eocd.writeUInt16LE(centralRecords.length, 10);
eocd.writeUInt32LE(centralSize, 12);
eocd.writeUInt32LE(centralStart, 16);
eocd.writeUInt16LE(0, 20); // comment length

write(eocd);
fs.closeSync(fd);

/* ---------------------------------------------------------------- report */

const archiveSize = fs.statSync(OUTPUT_PATH).size;
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

console.log(`Archive : ${path.basename(OUTPUT_PATH)}`);
console.log(`Files   : ${centralRecords.length}`);
console.log(`Raw     : ${kb(rawBytes)}`);
console.log(`Zipped  : ${kb(archiveSize)}`);
console.log('');
console.log('Run it locally:');
console.log(`  unzip ${path.basename(OUTPUT_PATH)} -d adorimmy && cd adorimmy`);
console.log('  npm install');
console.log('  npm run dev');
