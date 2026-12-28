// Reads width, height and duration from an MP4/MOV file without any dependency.
// Used to choose between a Facebook Reel and a normal Facebook video.

const fsp = require('node:fs/promises');

const MAX_MOOV = 32 * 1024 * 1024;

function* boxes(buf, start = 0, end = buf.length) {
  let pos = start;
  while (pos + 8 <= end) {
    let size = buf.readUInt32BE(pos);
    const type = buf.toString('latin1', pos + 4, pos + 8);
    let header = 8;
    if (size === 1 && pos + 16 <= end) {
      size = Number(buf.readBigUInt64BE(pos + 8));
      header = 16;
    } else if (size === 0) size = end - pos;
    if (size < header || pos + size > end) return;
    yield { type, start: pos + header, end: pos + size };
    pos += size;
  }
}

function parseMoov(moov) {
  const info = {};
  for (const box of boxes(moov)) {
    if (box.type === 'mvhd') {
      const v1 = moov[box.start] === 1;
      const scale = moov.readUInt32BE(box.start + (v1 ? 20 : 12));
      const duration = v1 ? Number(moov.readBigUInt64BE(box.start + 24)) : moov.readUInt32BE(box.start + 16);
      if (scale) info.duration = duration / scale;
    }
    if (box.type !== 'trak') continue;
    for (const inner of boxes(moov, box.start, box.end)) {
      if (inner.type !== 'tkhd') continue;
      // The last 8 bytes are width and height (16.16 fixed point); before them, a 3x3 matrix.
      const w = moov.readUInt32BE(inner.end - 8) / 65536;
      const h = moov.readUInt32BE(inner.end - 4) / 65536;
      if (!w || !h) continue; // audio track
      const rotated = moov.readInt32BE(inner.end - 44) === 0; // phone video filmed upright
      info.width = rotated ? h : w;
      info.height = rotated ? w : h;
    }
  }
  return info;
}

// Returns {} when the file cannot be understood; callers treat that as "unknown".
async function videoInfo(file) {
  const fh = await fsp.open(file, 'r');
  try {
    const { size: total } = await fh.stat();
    let pos = 0;
    while (pos + 8 <= total) {
      const head = Buffer.alloc(16);
      await fh.read(head, 0, 16, pos);
      let size = head.readUInt32BE(0);
      let header = 8;
      if (size === 1) {
        size = Number(head.readBigUInt64BE(8));
        header = 16;
      } else if (size === 0) size = total - pos;
      if (size < header) return {};
      if (head.toString('latin1', 4, 8) === 'moov') {
        if (size > MAX_MOOV) return {};
        const moov = Buffer.alloc(size - header);
        await fh.read(moov, 0, moov.length, pos + header);
        return parseMoov(moov);
      }
      pos += size;
    }
    return {};
  } catch {
    return {};
  } finally {
    await fh.close();
  }
}

module.exports = { videoInfo };
