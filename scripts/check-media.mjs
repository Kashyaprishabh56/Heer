import { open, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const workspaceRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const mediaDirectory = path.join(workspaceRoot, 'public', 'media');

const expectedMedia = [
  { name: 'blossom-garden.jpeg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'car-sketch.jpeg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'cassette-sketch.jpeg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'chai-stall.jpeg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'same-road.jpeg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'wine-sari.jpeg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-one.mp4', type: 'MP4', minimumBytes: 20_000 },
  { name: 'memory-two.mp4', type: 'MP4', minimumBytes: 20_000 },
  { name: 'hawa-banke.mp3', type: 'MP3', minimumBytes: 100_000 },
  { name: 'khaab.mp3', type: 'MP3', minimumBytes: 100_000 },
  { name: 'aaj-se-teri.mp3', type: 'MP3', minimumBytes: 100_000 },
  { name: 'memory-09b81388.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-7303ce78.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-8299a03d.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-d0bd6d02.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-whatsapp-20260913.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-whatsapp-20260916-1.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-whatsapp-20260916-2.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-whatsapp-20260916-3.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-whatsapp-20260916-4.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-whatsapp-20260916-5.jpg', type: 'JPEG', minimumBytes: 10_000 },
  { name: 'memory-42e797b9.mp4', type: 'MP4', minimumBytes: 20_000 },
  { name: 'memory-whatsapp-video-20260913.mp4', type: 'MP4', minimumBytes: 20_000 },
  { name: 'memory-whatsapp-video-20260916.mp4', type: 'MP4', minimumBytes: 20_000 },
];

async function readHeader(filePath, byteLength = 256 * 1024) {
  const handle = await open(filePath, 'r');
  try {
    const buffer = Buffer.alloc(byteLength);
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    return buffer.subarray(0, bytesRead);
  } finally {
    await handle.close();
  }
}

function isJpeg(header) {
  return header.length >= 3 && header[0] === 0xff && header[1] === 0xd8 && header[2] === 0xff;
}

function jpegDimensions(header) {
  if (!isJpeg(header)) return null;

  let offset = 2;
  while (offset + 8 <= header.length) {
    if (header[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    while (offset < header.length && header[offset] === 0xff) offset += 1;
    const marker = header[offset++];
    if (marker === undefined || marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > header.length) break;

    const segmentLength = header.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > header.length) break;
    const isStartOfFrame =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);

    if (isStartOfFrame && segmentLength >= 7) {
      return {
        width: header.readUInt16BE(offset + 5),
        height: header.readUInt16BE(offset + 3),
      };
    }

    offset += segmentLength;
  }

  return null;
}

function isMp4(header) {
  return header.length >= 8 && header.subarray(4, 8).toString('ascii') === 'ftyp';
}

function hasMpegAudioFrame(header) {
  for (let index = 0; index + 3 < header.length; index += 1) {
    const first = header[index];
    const second = header[index + 1];
    const versionBits = (second >> 3) & 0x03;
    const layerBits = (second >> 1) & 0x03;
    const bitrateIndex = (header[index + 2] >> 4) & 0x0f;

    if (
      first === 0xff &&
      (second & 0xe0) === 0xe0 &&
      versionBits !== 0x01 &&
      layerBits !== 0x00 &&
      bitrateIndex !== 0x00 &&
      bitrateIndex !== 0x0f
    ) {
      return true;
    }
  }
  return false;
}

function isMp3(header) {
  return (
    (header.length >= 3 && header.subarray(0, 3).toString('ascii') === 'ID3') ||
    hasMpegAudioFrame(header)
  );
}

function formatBytes(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

async function validateFile(media) {
  const filePath = path.join(mediaDirectory, media.name);
  let metadata;

  try {
    metadata = await stat(filePath);
  } catch {
    return { ...media, ok: false, reason: 'file is missing' };
  }

  if (!metadata.isFile()) {
    return { ...media, ok: false, reason: 'path is not a file' };
  }
  if (metadata.size === 0) {
    return { ...media, ok: false, reason: 'file is empty' };
  }
  if (metadata.size < media.minimumBytes) {
    return {
      ...media,
      ok: false,
      reason: `file is unexpectedly small (${formatBytes(metadata.size)}; minimum ${formatBytes(media.minimumBytes)})`,
    };
  }

  let header;
  try {
    header = await readHeader(filePath);
  } catch (error) {
    return { ...media, ok: false, reason: `could not read file (${error.message})` };
  }

  const signatureIsValid =
    (media.type === 'JPEG' && isJpeg(header)) ||
    (media.type === 'MP4' && isMp4(header)) ||
    (media.type === 'MP3' && isMp3(header));

  if (!signatureIsValid) {
    return { ...media, ok: false, reason: `${media.type} file signature is invalid` };
  }

  const dimensions = media.type === 'JPEG' ? jpegDimensions(header) : null;
  return { ...media, ok: true, size: metadata.size, dimensions };
}

const results = await Promise.all(expectedMedia.map(validateFile));
let failures = 0;

console.log(`Checking ${results.length} required media files in ${path.relative(workspaceRoot, mediaDirectory)}\n`);
for (const result of results) {
  if (result.ok) {
    const dimensions = result.dimensions ? ` · ${result.dimensions.width}×${result.dimensions.height}` : '';
    console.log(`✓ ${result.name} (${result.type} · ${formatBytes(result.size)}${dimensions})`);
  } else {
    failures += 1;
    console.error(`✗ ${result.name} (${result.type}) — ${result.reason}`);
  }
}

if (failures > 0) {
  console.error(`\nMedia verification failed: ${failures} file${failures === 1 ? '' : 's'} need attention.`);
  process.exitCode = 1;
} else {
  console.log('\nMedia verification passed. All memories and songs are ready.');
}
