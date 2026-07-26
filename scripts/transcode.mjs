#!/usr/bin/env node
/**
 * Transcodes source videos (project root, one level above site/) into
 * HLS ladders under public/media/<slug>/ :
 *   master.m3u8            — variant playlist (720w + 480w)
 *   v0/, v1/               — 2s .ts segments per rendition
 *   poster.webp            — hero frame
 * and writes src/lib/media-manifest.json with duration/aspect/blur data.
 *
 * Only the tiny poster + blur placeholder ship with the page; segments are
 * fetched on demand while watching (hls.js / native HLS in Safari).
 *
 * Usage: node scripts/transcode.mjs [--only slug1,slug2] [--force]
 */
import { execFileSync, execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs";
import path from "node:path";

const execFileP = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
const SRC_DIR = path.resolve(ROOT, "..");
const OUT_DIR = path.join(ROOT, "public", "media");
const MANIFEST_PATH = path.join(ROOT, "src", "lib", "media-manifest.json");

const SOURCES = {
  // framira portfolio (homepage hero / showreel)
  "work-1": "framira_work_1.mp4",
  "work-2": "framira_work_2.mp4",
  "work-3": "framira_work_3.mp4",
  // course page videos
  "course-1": "framira_course_1.mp4",
  "course-2": "framira_course_2.mp4",
  "course-3": "framira_course_3.mp4",
  "course-4": "framira_course_4.mp4",
  "course-5": "framira_course_5.mp4",
  // course page hero — plays with sound, so it gets the top rung too
  "course-intro": "course_intro.mp4",
  // client work (testimonials / success stories)
  "albadi-1": "mohammad_albadi.mp4",
  "albadi-2": "mohammad_albadi_1.mp4",
  "albadi-3": "mohammad_albadi_2.mp4",
  "albadi-4": "mohammad_albadi_3.mp4",
  "zainab-1": "zainab1.mp4",
  "zainab-2": "zainab2.mp4",
  "hala-1": "pharmacist_Hala_1.mp4",
  "hala-2": "pharmacist_Hala_2.mp4",
  "hala-3": "pharmacist_Hala_3.mp4",
  "bader-1": "bader_saaj_1.mp4",
  "bader-2": "bader_saaj_2.mp4",
  "bader-3": "bader_saif.mp4",
  "remedial-1": "remedial.mp4",
  "remedial-2": "remedial2.mp4",
  "albadi-5": "albadi_testimonial.mp4",
  "pure-1": "pure_cosmetic_1.mp4",
  "pure-2": "pure_cosmetic_2.mp4",
  "zainab-3": "zainab_story_1.mp4",
  "zainab-4": "zainab_story_2.mp4",
};

// width, maxrate kbps, crf
const LADDER = [
  { name: "v0", width: 1080, maxrate: 3200, crf: 23 },
  { name: "v1", width: 720, maxrate: 1500, crf: 22 },
  { name: "v2", width: 480, maxrate: 700, crf: 24 },
];

const args = process.argv.slice(2);
const force = args.includes("--force");
const onlyIdx = args.indexOf("--only");
const only = onlyIdx >= 0 ? args[onlyIdx + 1].split(",") : null;

function probe(file) {
  const json = execFileSync("ffprobe", [
    "-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", file,
  ]).toString();
  const data = JSON.parse(json);
  const v = data.streams.find((s) => s.codec_type === "video");
  const a = data.streams.find((s) => s.codec_type === "audio");
  return {
    width: v.width,
    height: v.height,
    duration: parseFloat(data.format.duration),
    hasAudio: Boolean(a),
  };
}

async function transcodeRendition(src, outDir, r, meta) {
  const dir = path.join(outDir, r.name);
  fs.mkdirSync(dir, { recursive: true });
  const w = Math.min(r.width, meta.width);
  const argsV = [
    "-y", "-v", "error", "-i", src,
    "-map", "0:v:0", ...(meta.hasAudio ? ["-map", "0:a:0"] : []),
    "-vf", `scale=${w}:-2`,
    "-c:v", "libx264", "-preset", "veryfast", "-crf", String(r.crf),
    "-maxrate", `${r.maxrate}k`, "-bufsize", `${r.maxrate * 2}k`,
    "-profile:v", "main", "-pix_fmt", "yuv420p",
    ...(meta.hasAudio ? ["-c:a", "aac", "-b:a", "96k", "-ac", "2"] : []),
    "-g", "48", "-keyint_min", "48", "-sc_threshold", "0",
    "-f", "hls", "-hls_time", "2", "-hls_playlist_type", "vod",
    "-hls_segment_filename", path.join(dir, "seg_%03d.ts"),
    path.join(dir, "index.m3u8"),
  ];
  await execFileP("ffmpeg", argsV, { maxBuffer: 64 * 1024 * 1024 });
  const h = Math.round((w * meta.height) / meta.width / 2) * 2;
  return { name: r.name, bandwidth: (r.maxrate + 120) * 1000, resolution: `${w}x${h}` };
}

async function makePoster(src, outDir, meta) {
  const t = Math.min(1.5, meta.duration / 3).toFixed(2);
  const posterPath = path.join(outDir, "poster.jpg");
  await execFileP("ffmpeg", [
    "-y", "-v", "error", "-ss", t, "-i", src, "-frames:v", "1",
    "-vf", "scale=720:-2", "-q:v", "4", posterPath,
  ]);
  const blurJpg = path.join(outDir, "_blur.jpg");
  await execFileP("ffmpeg", [
    "-y", "-v", "error", "-ss", t, "-i", src, "-frames:v", "1",
    "-vf", "scale=20:-2,gblur=sigma=1.2", "-q:v", "6", blurJpg,
  ]);
  const blur = `data:image/jpeg;base64,${fs.readFileSync(blurJpg).toString("base64")}`;
  fs.rmSync(blurJpg);
  return blur;
}

async function processOne(slug, filename) {
  const src = path.join(SRC_DIR, filename);
  if (!fs.existsSync(src)) {
    console.warn(`!! missing source: ${filename}`);
    return null;
  }
  const outDir = path.join(OUT_DIR, slug);
  const donePath = path.join(outDir, ".done");
  const meta = probe(src);
  if (!force && fs.existsSync(donePath)) {
    console.log(`== ${slug} (cached)`);
    const blur = fs.readFileSync(donePath, "utf8");
    return entry(slug, meta, blur);
  }
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  const t0 = Date.now();
  const variants = [];
  for (const r of LADDER) {
    if (r.width > meta.width && variants.length > 0) continue; // skip upscale duplicates
    variants.push(await transcodeRendition(src, outDir, r, meta));
  }
  const master = ["#EXTM3U", "#EXT-X-VERSION:3"];
  for (const v of variants) {
    master.push(`#EXT-X-STREAM-INF:BANDWIDTH=${v.bandwidth},RESOLUTION=${v.resolution},CODECS="avc1.4d401f,mp4a.40.2"`);
    master.push(`${v.name}/index.m3u8`);
  }
  fs.writeFileSync(path.join(outDir, "master.m3u8"), master.join("\n") + "\n");
  const blur = await makePoster(src, outDir, meta);
  fs.writeFileSync(donePath, blur);
  console.log(`ok ${slug} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  return entry(slug, meta, blur);
}

function entry(slug, meta, blur) {
  return [slug, {
    src: `/media/${slug}/master.m3u8`,
    poster: `/media/${slug}/poster.jpg`,
    blur,
    duration: Math.round(meta.duration),
    width: meta.width,
    height: meta.height,
  }];
}

const manifest = fs.existsSync(MANIFEST_PATH)
  ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"))
  : {};

for (const [slug, filename] of Object.entries(SOURCES)) {
  if (only && !only.includes(slug)) continue;
  const res = await processOne(slug, filename);
  if (res) {
    manifest[res[0]] = res[1];
    fs.mkdirSync(path.dirname(MANIFEST_PATH), { recursive: true });
    fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2));
  }
}
console.log(`manifest: ${Object.keys(manifest).length} entries`);
