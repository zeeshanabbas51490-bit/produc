#!/usr/bin/env node
/**
 * add-music.mjs — 给视频添加背景音乐（跨平台 Node.js 版）
 *
 * 用法：
 *   node add-music.mjs <input.mp4> [--mood=<name>] [--music=<path>] [--out=<path>]
 *   node add-music.mjs <input.mp4> [music.mp3] [output.mp4] --mood=tech
 *
 * 行为：
 *   - 将音乐裁剪到视频时长
 *   - 0.3s 淡入，1.0s 淡出
 *   - 视频流直接复制，音频转 AAC 192k
 *
 * 依赖：ffmpeg, ffprobe（需在 PATH 中可找到）
 */

import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';

// ─── 路径工具 ────────────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ASSETS_DIR = path.resolve(__dirname, '..', 'assets');

// ─── 查找可执行文件 ──────────────────────────────────────
function findExe(name) {
  try {
    // 用 where (Windows) / which (Unix) 查找
    const cmd = process.platform === 'win32' ? 'where' : 'which';
    const result = execFileSync(cmd, [name], { encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
    // where 可能返回多行，取第一行
    return result.split(/\r?\n/)[0];
  } catch {
    return null;
  }
}

const FFMPEG  = findExe('ffmpeg')  || 'ffmpeg';
const FFPROBE = findExe('ffprobe') || 'ffprobe';

// ─── CLI 参数解析 ────────────────────────────────────────
function parseArgs(argv) {
  let input = '';
  let mood = 'tech';
  let customMusic = '';
  let output = '';
  const positional = [];

  for (const arg of argv) {
    if (arg.startsWith('--mood=')) {
      mood = arg.slice('--mood='.length);
    } else if (arg.startsWith('--music=')) {
      customMusic = arg.slice('--music='.length);
    } else if (arg.startsWith('--out=')) {
      output = arg.slice('--out='.length);
    } else {
      positional.push(arg);
    }
  }

  input = positional[0] || '';
  if (!customMusic && positional[1]) customMusic = positional[1];
  if (!output && positional[2]) output = positional[2];

  return { input, mood, customMusic, output };
}

// ─── 主逻辑 ──────────────────────────────────────────────
function main() {
  const { input, mood, customMusic, output } = parseArgs(process.argv.slice(2));

  // 校验输入文件
  if (!input || !fs.existsSync(input) || !fs.statSync(input).isFile()) {
    console.error('Usage: node add-music.mjs <input.mp4> [--mood=<name>] [--music=<path>] [--out=<path>]');
    process.exit(1);
  }

  // 确定音乐来源
  let music;
  let sourceLabel;
  if (customMusic) {
    music = customMusic;
    sourceLabel = `custom: ${music}`;
  } else {
    music = path.join(ASSETS_DIR, `bgm-${mood}.mp3`);
    sourceLabel = `mood: ${mood}`;
  }

  // 校验音乐文件
  if (!fs.existsSync(music) || !fs.statSync(music).isFile()) {
    console.error(`[FAIL] Music not found: ${music}`);
    process.exit(1);
  }

  // 确定输出路径
  const inputDir  = path.resolve(path.dirname(input));
  const inputName = path.basename(input, path.extname(input));
  const finalOutput = output || path.join(inputDir, `${inputName}-bgm.mp4`);

  // 用 ffprobe 获取视频时长
  let duration;
  try {
    const probeOut = execFileSync(
      FFPROBE,
      ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', input],
      { encoding: 'utf8' }
    ).trim();
    duration = parseFloat(probeOut);
    if (Number.isNaN(duration) || duration <= 0) {
      throw new Error(`Invalid duration: ${probeOut}`);
    }
  } catch (err) {
    console.error(`[FAIL] ffprobe failed: ${err.message}`);
    process.exit(1);
  }

  // 淡出起始时间 = 时长 - 1，最小为 0
  const fadeOutStart = Math.max(0, duration - 1);

  console.log('▸ Mixing BGM into video');
  console.log(`  input:    ${input}`);
  console.log(`  music:    ${sourceLabel}`);
  console.log(`  duration: ${duration}s`);
  console.log(`  output:   ${finalOutput}`);

  // 构建 ffmpeg 命令
  const filterComplex = `[1:a]atrim=0:${duration},asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.3,afade=t=out:st=${fadeOutStart}:d=1[a]`;

  const ffmpegArgs = [
    '-y',
    '-loglevel', 'error',
    '-i', input,
    '-i', music,
    '-filter_complex', filterComplex,
    '-map', '0:v',
    '-map', '[a]',
    '-c:v', 'copy',
    '-c:a', 'aac',
    '-b:a', '192k',
    '-shortest',
    finalOutput
  ];

  try {
    execFileSync(FFMPEG, ffmpegArgs, { encoding: 'utf8' });
  } catch (err) {
    console.error(`[FAIL] ffmpeg failed: ${err.message}`);
    if (err.stderr) console.error(err.stderr);
    process.exit(1);
  }

  // 输出结果文件大小
  let sizeLabel;
  try {
    const stats = fs.statSync(finalOutput);
    const mb = stats.size / (1024 * 1024);
    if (mb >= 1) {
      sizeLabel = `${mb.toFixed(1)}M`;
    } else {
      const kb = stats.size / 1024;
      sizeLabel = `${kb.toFixed(0)}K`;
    }
  } catch {
    sizeLabel = 'unknown';
  }

  console.log(`[PASS] Done: ${finalOutput} (${sizeLabel})`);
}

main();
