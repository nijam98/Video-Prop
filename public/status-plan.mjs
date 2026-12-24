// Keputusan saiz, potongan dan kadar bit untuk Status Clear.
// Tiada kod pelayar di sini, jadi ia boleh diuji terus dalam Node.

export const PHOTO_BOX = [1080, 1920];
export const VIDEO_BOX = [720, 1280];
export const MAX_FPS = 30;
export const PART_CHOICES = [90, 60, 30];

const VIDEO_BITRATE = 4_500_000; // untuk 720x1280 pada 30 fps
const MIN_BITRATE = 1_000_000;
const COPY_MAX_BITRATE = 6_000_000;
const TINY_TAIL = 0.5;

const even = (n) => Math.max(2, Math.round(n / 2) * 2);

// Output size for a source. "original" keeps the shape and never enlarges;
// "blur" and "fill" always give the full portrait screen.
export function outputSize(mode, sw, sh, [bw, bh]) {
  if (mode !== 'original') return { width: bw, height: bh };
  const [w, h] = sw > sh ? [bh, bw] : [bw, bh];
  const scale = Math.min(1, w / sw, h / sh);
  return { width: even(sw * scale), height: even(sh * scale) };
}

// Where to draw the source so it fits inside ("contain") or covers the output.
export function placement(fit, sw, sh, width, height) {
  const pick = fit === 'cover' ? Math.max : Math.min;
  const scale = pick(width / sw, height / sh);
  const w = sw * scale;
  const h = sh * scale;
  return { x: (width - w) / 2, y: (height - h) / 2, w, h };
}

// Cut a long video into status-sized parts. A leftover shorter than half a
// second (a "90 s" clip is often 90.03 s) is dropped instead of becoming a part.
export function splitParts(duration, max) {
  const parts = [];
  for (let start = 0; start === 0 || duration - start > TINY_TAIL; start += max) {
    parts.push({ start, end: Math.min(start + max, duration) });
  }
  return parts;
}

export function videoBitrate(width, height, fps) {
  const ratio = (width * height * Math.min(fps || MAX_FPS, MAX_FPS)) / (720 * 1280 * MAX_FPS);
  return Math.round(Math.max(MIN_BITRATE, VIDEO_BITRATE * Math.min(1, ratio)));
}

// Re-encoding costs quality, so leave alone a file that already fits.
export function canKeepVideo({ mode, parts, codec, hdr, rotation, width, height, fps, bitrate }) {
  const size = outputSize(mode, width, height, VIDEO_BOX);
  return parts === 1 && codec === 'avc' && !hdr && !rotation
    && size.width === width && size.height === height
    && fps <= MAX_FPS + 1 && bitrate <= COPY_MAX_BITRATE;
}
