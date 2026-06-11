#!/usr/bin/env node

import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join, basename, extname } from 'path';
import { unlinkSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// --- Parse CLI args ---
let INPUT = '';
let GIF_WIDTH = '960';
let USE_MINTERPOLATE = false;

for (const arg of process.argv.slice(2)) {
  switch (arg) {
    case '--minterpolate':
      USE_MINTERPOLATE = true;
      break;
    default:
      if (arg.startsWith('--')) {
        console.error(`Unknown flag: ${arg}`);
        process.exit(1);
      }
      if (!INPUT) {
        INPUT = arg;
      } else {
        GIF_WIDTH = arg;
      }
      break;
  }
}

if (!INPUT) {
  console.error('Usage: node convert-formats.mjs input.mp4 [gif_width] [--minterpolate]');
  process.exit(1);
}

// --- Derive paths ---
const dir = dirname(INPUT);
const base = basename(INPUT, extname(INPUT));
const OUT60 = join(dir, `${base}-60fps.mp4`);
const OUTGIF = join(dir, `${base}.gif`);
const PAL = join(dir, `.palette-${base}.png`);

// --- Build video filter ---
const VFILTER = USE_MINTERPOLATE
  ? 'minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1'
  : 'fps=60';

// --- Helper: call ffmpeg ---
function ffmpeg(...args) {
  execFileSync('ffmpeg', args, { stdio: 'inherit' });
}

// --- Step 1: Produce 60fps MP4 ---
ffmpeg(
  '-y', '-loglevel', 'error', '-i', INPUT,
  '-vf', VFILTER,
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
  '-profile:v', 'high', '-level', '4.0',
  '-crf', '18', '-preset', 'medium',
  '-movflags', '+faststart',
  OUT60
);

// --- Step 2: Generate palette ---
console.log(`▸ GIF (${GIF_WIDTH}w, 15fps, palette-optimized): ${OUTGIF}`);

ffmpeg(
  '-y', '-loglevel', 'error', '-i', INPUT,
  '-vf', `fps=15,scale=${GIF_WIDTH}:-1:flags=lanczos,palettegen=stats_mode=diff`,
  PAL
);

// --- Step 3: Produce palette-optimized GIF ---
ffmpeg(
  '-y', '-loglevel', 'error',
  '-i', INPUT, '-i', PAL,
  '-lavfi', `fps=15,scale=${GIF_WIDTH}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle`,
  OUTGIF
);

// --- Cleanup temp palette ---
if (existsSync(PAL)) {
  unlinkSync(PAL);
}
