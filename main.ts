import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE_PATH = join(import.meta.dirname, 'assets', 'entry.png');
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const OUTPUT_PATH = join(OUTPUT_DIR, 'entry.png');
const MAX_BYTES = 1048576;

const stats = statSync(SOURCE_PATH);
if (stats.size === 0 || stats.size > MAX_BYTES) {
  throw new Error(`Invalid image size: ${stats.size} bytes`);
}

const header = readFileSync(SOURCE_PATH).subarray(0, 4);
const isPng = header[0] === 0x89 && header[1] === 0x50 && header[2] === 0x4e && header[3] === 0x47;
const isJpeg = header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
if (!isPng && !isJpeg) {
  throw new Error('Image must be PNG or JPEG');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(SOURCE_PATH, OUTPUT_PATH);
