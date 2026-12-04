// npm run media: builds the video files the site serves from the originals (brief, section 9).
//
// In:  media-src/samples/<id>/raw.mp4 and edit.mp4 (or .mov, .m4v), the originals. Never served.
//      media-src/samples/<id>/edit.pl.vtt and edit.en.vtt (or .srt), captions for the edit, optional.
// Out: public/media/<id>/edit.mp4 (720 by 1280), edit-540.mp4 (540 by 960), raw.mp4 (540 on its
//      short side), edit.webp and raw.webp (posters), edit.pl.vtt and edit.en.vtt.
//
// Usage:
//   npm run media                 every sample with originals in media-src/samples/
//   npm run media -- <id> <id>    only these
//   npm run media -- --fixture    the synthetic test sample for /styleguide/ (public/media/fixture/)
//
// Video: H.264 with faststart, yuv420p, at most 30 frames a second, AAC audio, BT.709 colour.
// HDR phone footage (HLG or PQ) is tone mapped to SDR. Location and other metadata are stripped.
// Then each sample's entry in src/content/samples.ts is checked against the files (lengths, paths,
// sync pairs, moments, captions). A sample without an entry gets one printed, ready to fill in.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const srcRoot = join(root, 'media-src', 'samples');
const outRoot = join(root, 'public', 'media');
const MB = 1024 * 1024;
/** Budget per 30 seconds (brief, section 9). */
const BUDGET = { 540: 5 * MB, 720: 9 * MB };

for (const tool of ['ffmpeg', 'ffprobe']) {
  if (spawnSync(tool, ['-version']).status !== 0) {
    console.error(`${tool} is missing. Install it (on macOS: brew install ffmpeg; on Ubuntu: apt-get install ffmpeg) and run this again.`);
    process.exit(1);
  }
}

function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`${cmd} failed:\n${(r.stderr || '').split('\n').slice(-12).join('\n')}`);
  return r.stdout;
}
const ffmpeg = (args) => run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);

function probe(file) {
  const info = JSON.parse(run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_streams', '-show_format', file]));
  const v = info.streams.find((s) => s.codec_type === 'video');
  if (!v) throw new Error(`${file} has no video`);
  const rot = Math.abs(Number(v.side_data_list?.find((d) => 'rotation' in d)?.rotation ?? v.tags?.rotate ?? 0)) % 180;
  return {
    width: rot ? v.height : v.width,
    height: rot ? v.width : v.height,
    seconds: Number(info.format.duration),
    audio: info.streams.some((s) => s.codec_type === 'audio'),
    hdr: ['arib-std-b67', 'smpte2084'].includes(v.color_transfer),
  };
}

const TONEMAP = 'zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv';

/** One H.264 file. crf keeps quality even, maxrate keeps it inside the budget. */
function encode(input, output, scale, { crf, maxrate }) {
  const info = probe(input);
  const vf = [info.hdr ? TONEMAP : null, scale, 'setsar=1', 'format=yuv420p'].filter(Boolean).join(',');
  ffmpeg([
    '-i', input,
    '-map', '0:v:0', '-map', '0:a:0?', '-map_metadata', '-1', '-map_chapters', '-1',
    '-vf', vf, '-fpsmax', '30',
    '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-crf', String(crf), '-maxrate', maxrate, '-bufsize', maxrate.replace(/[\d.]+/, (n) => String(Number(n) * 2)),
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:a', 'aac', '-b:a', '96k', '-ac', '2', '-ar', '48000',
    '-movflags', '+faststart',
    output,
  ]);
  return info;
}

function poster(video, output, at) {
  const { seconds } = probe(video);
  const t = Math.min(Math.max(at, 0), Math.max(seconds - 0.1, 0));
  ffmpeg(['-ss', String(t), '-i', video, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', output]);
}

function findOriginal(dir, name) {
  for (const ext of ['mp4', 'mov', 'm4v', 'MP4', 'MOV']) {
    const f = join(dir, `${name}.${ext}`);
    if (existsSync(f)) return f;
  }
  return null;
}

/** Build one sample from a folder of originals into public/media/<id>/. */
function build(id, dir, posterAt = {}) {
  const edit = findOriginal(dir, 'edit');
  const raw = findOriginal(dir, 'raw');
  if (!edit || !raw) throw new Error(`media-src/samples/${id}/ needs both edit.mp4 and raw.mp4`);
  const out = join(outRoot, id);
  mkdirSync(out, { recursive: true });

  const e = encode(edit, join(out, 'edit.mp4'), 'scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280', { crf: 22, maxrate: '2.1M' });
  encode(edit, join(out, 'edit-540.mp4'), 'scale=540:960:force_original_aspect_ratio=increase,crop=540:960', { crf: 23, maxrate: '1.1M' });
  const r = probe(raw);
  encode(raw, join(out, 'raw.mp4'), r.width >= r.height ? 'scale=-2:540' : 'scale=540:-2', { crf: 23, maxrate: '1.1M' });
  if (Math.abs(e.width / e.height - 9 / 16) > 0.01) console.warn(`  ${id}: the edit is ${e.width} by ${e.height}, not 9:16. It was cropped to fill.`);
  if (e.hdr || r.hdr) console.warn(`  ${id}: HDR footage was tone mapped to SDR. Check the colours on the page.`);

  poster(join(out, 'edit-540.mp4'), join(out, 'edit.webp'), posterAt.edit ?? 1);
  poster(join(out, 'raw.mp4'), join(out, 'raw.webp'), posterAt.raw ?? 1);

  for (const lang of ['pl', 'en']) {
    const vtt = join(dir, `edit.${lang}.vtt`);
    const srt = join(dir, `edit.${lang}.srt`);
    if (existsSync(vtt)) copyFileSync(vtt, join(out, `edit.${lang}.vtt`));
    else if (existsSync(srt)) ffmpeg(['-i', srt, join(out, `edit.${lang}.vtt`)]);
  }
  return report(id);
}

/** Sizes against the budget, and the real lengths. */
function report(id) {
  const out = join(outRoot, id);
  const files = {
    'edit.mp4': 720,
    'edit-540.mp4': 540,
    'raw.mp4': 540,
  };
  const lengths = { edit: probe(join(out, 'edit.mp4')).seconds, raw: probe(join(out, 'raw.mp4')).seconds };
  console.log(`\n${id}: edit ${lengths.edit.toFixed(1)} s, raw ${lengths.raw.toFixed(1)} s`);
  for (const [name, p] of Object.entries(files)) {
    const size = statSync(join(out, name)).size;
    const seconds = name.startsWith('raw') ? lengths.raw : lengths.edit;
    const budget = (BUDGET[p] * seconds) / 30;
    console.log(`  ${name.padEnd(13)} ${(size / MB).toFixed(2).padStart(6)} MB  ${size <= budget ? 'within' : 'OVER'} the budget of ${(budget / MB).toFixed(2)} MB`);
  }
  for (const name of ['edit.webp', 'raw.webp']) console.log(`  ${name.padEnd(13)} ${(statSync(join(out, name)).size / 1024).toFixed(0).padStart(6)} KB`);
  return lengths;
}

/** Compare the entry in samples.ts with the files, or print one to paste. */
function checkEntry(id, entry, lengths) {
  const out = join(outRoot, id);
  const problems = [];
  if (!entry) {
    const caps = ['pl', 'en'].filter((l) => existsSync(join(out, `edit.${l}.vtt`)));
    console.log(`\n  No entry for ${id} in src/content/samples.ts yet. Fill this in and add it:\n`);
    console.log(`  {
    id: '${id}',
    niche: 'renovation', // or 'agency' or 'other'
    cleared: false, // true once everyone shown or named said yes in writing
    edit: { src: '/media/${id}/edit.mp4', poster: '/media/${id}/edit.webp', seconds: ${lengths.edit.toFixed(1)} },
    raw: { src: '/media/${id}/raw.mp4', poster: '/media/${id}/raw.webp', seconds: ${lengths.raw.toFixed(1)} },
    sync: [[0, 0]], // [edit seconds, raw seconds] where each piece of the edit starts in the raw footage
    sentence: { pl: '', en: '' },
    moments: [
      { at: 0, title: { pl: '', en: '' }, text: { pl: '', en: '' } },
      { at: 0, title: { pl: '', en: '' }, text: { pl: '', en: '' } },
      { at: 0, title: { pl: '', en: '' }, text: { pl: '', en: '' } },
    ],
    captions: { ${caps.map((l) => `${l}: '/media/${id}/edit.${l}.vtt'`).join(', ')} },
    transcript: { pl: '', en: '' },
  },`);
    return;
  }
  const near = (a, b) => Math.abs(a - b) < 0.25;
  if (!near(entry.edit.seconds, lengths.edit)) problems.push(`edit.seconds is ${entry.edit.seconds}, the file is ${lengths.edit.toFixed(1)}`);
  if (!near(entry.raw.seconds, lengths.raw)) problems.push(`raw.seconds is ${entry.raw.seconds}, the file is ${lengths.raw.toFixed(1)}`);
  for (const [k, want] of [['edit.src', `/media/${id}/edit.mp4`], ['raw.src', `/media/${id}/raw.mp4`], ['edit.poster', `/media/${id}/edit.webp`], ['raw.poster', `/media/${id}/raw.webp`]]) {
    const [a, b] = k.split('.');
    if (entry[a][b] !== want) problems.push(`${k} should be ${want}`);
  }
  for (const [e, r] of entry.sync ?? []) {
    if (e < 0 || e > lengths.edit || r < 0 || r > lengths.raw) problems.push(`sync pair [${e}, ${r}] is outside the files`);
  }
  if (entry.moments.length !== 3) problems.push(`there are ${entry.moments.length} moments, the design has three`);
  for (const m of entry.moments) if (m.at < 0 || m.at > lengths.edit) problems.push(`a moment at ${m.at} s is past the end of the edit`);
  for (const [lang, path] of Object.entries(entry.captions)) {
    if (path && !existsSync(join(root, 'public', path))) problems.push(`captions.${lang} points to ${path}, which is missing`);
  }
  if (!entry.captions.pl && !entry.captions.en) problems.push('no captions yet (brief, section 9: nothing is published without checked captions)');
  if (!entry.transcript.pl && !entry.transcript.en) problems.push('no transcript yet');
  console.log(problems.length ? `  Entry needs attention:\n${problems.map((p) => `  - ${p}`).join('\n')}` : '  Entry matches the files.');
}

/** The test sample for /styleguide/: made from ffmpeg's own signals, no footage involved. */
function fixture() {
  const font = spawnSync('fc-match', ['-f', '%{file}', 'sans:bold'], { encoding: 'utf8' }).stdout?.trim();
  const tmp = mkdtempSync(join(tmpdir(), 'media-fixture-'));
  try {
    const clock = (label, file) => {
      writeFileSync(file, `${label} 0:%{eif:floor(t):d:2}.%{eif:mod(floor(t*10),10):d}`);
      return file;
    };
    const text = (file, size, y) => (font ? `,drawtext=fontfile='${font}':textfile='${file}':fontsize=${size}:fontcolor=white:x=(w-tw)/2:y=${y}` : '');
    // Raw: 16 s of landscape picture with the original's clock in the middle, a low test tone.
    ffmpeg([
      '-f', 'lavfi', '-i', `color=c=0x37453d:s=1920x1080:r=30:d=16${text(clock('oryginał', join(tmp, 'raw.txt')), 76, '(h-th)/2')}`,
      '-f', 'lavfi', '-i', 'sine=frequency=330:sample_rate=48000:duration=16,volume=0.12',
      '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', join(tmp, 'raw.mp4'),
    ]);
    // Edit: 0 to 4 s and 7 to 13 s of the raw footage, cropped to 9:16, graded, with its own clock.
    ffmpeg([
      '-i', join(tmp, 'raw.mp4'),
      '-f', 'lavfi', '-i', 'sine=frequency=440:sample_rate=48000:duration=10,volume=0.12',
      '-filter_complex',
      `[0:v]split[a][b];[a]trim=0:4,setpts=PTS-STARTPTS[p1];[b]trim=7:13,setpts=PTS-STARTPTS[p2];[p1][p2]concat=n=2:v=1:a=0,crop=608:1080,scale=1080:1920,eq=saturation=1.9:contrast=1.08${text(clock('montaż', join(tmp, 'edit.txt')), 64, 'h*0.72')}[v]`,
      '-map', '[v]', '-map', '1:a', '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', join(tmp, 'edit.mp4'),
    ]);
    writeFileSync(join(tmp, 'edit.pl.vtt'), 'WEBVTT\n\n00:00:00.000 --> 00:00:04.000\nNapis testowy, część pierwsza\n\n00:00:04.000 --> 00:00:10.000\nNapis testowy, część druga\n');
    writeFileSync(join(tmp, 'edit.en.vtt'), 'WEBVTT\n\n00:00:00.000 --> 00:00:04.000\nTest caption, part one\n\n00:00:04.000 --> 00:00:10.000\nTest caption, part two\n');
    build('fixture', tmp, { edit: 2, raw: 2 });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  if (!font) console.warn('  No system font found, so the fixture has no clocks on screen.');
}

const args = process.argv.slice(2);
if (args.includes('--fixture')) {
  fixture();
  process.exit(0);
}

const ids = args.length ? args : existsSync(srcRoot) ? readdirSync(srcRoot).filter((d) => statSync(join(srcRoot, d)).isDirectory()) : [];
if (!ids.length) {
  console.log('No originals in media-src/samples/. Put raw.mp4 and edit.mp4 in media-src/samples/<id>/ and run this again.');
  process.exit(0);
}
const { samples } = await import(pathToFileURL(join(root, 'src', 'content', 'samples.ts')).href);
let failed = false;
for (const id of ids) {
  try {
    const entry = samples.find((s) => s.id === id);
    const lengths = build(id, join(srcRoot, id), entry?.posterAt);
    checkEntry(id, entry, lengths);
  } catch (e) {
    failed = true;
    console.error(`\n${id}: ${e instanceof Error ? e.message : e}`);
  }
}
process.exit(failed ? 1 : 0);
