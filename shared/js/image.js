// Konversi foto ke WebP di sisi klien sebelum diunggah (hemat bandwidth & storage).
// Sekaligus membuang metadata EXIF (mis. lokasi GPS) dan mengoreksi orientasi foto ponsel.

const MAX_INPUT_BYTES = 20 * 1024 * 1024;  // foto asli (sebelum dikompres)
export const MAX_OUTPUT_BYTES = 2 * 1024 * 1024;  // hasil WebP yang disimpan
const INPUT_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

const MAX_DIMENSION = 1600; // sisi terpanjang, cukup jelas untuk bukti laporan
const QUALITIES = [0.82, 0.7, 0.55, 0.4];

const toBlob = (canvas, quality) => new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));

let wasmEncodePromise;
async function encodeWebpFallback(canvas, quality) {
  if (!wasmEncodePromise) {
    wasmEncodePromise = import('https://esm.sh/@jsquash/webp@1.4.0/encode').then((m) => m.default);
  }
  const encode = await wasmEncodePromise;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const buffer = await encode(imageData, { quality: Math.round(quality * 100) });
  return new Blob([buffer], { type: 'image/webp' });
}

async function loadBitmap(file) {
  try {
    return await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    return await createImageBitmap(file);
  }
}

function isSupportedInput(file) {
  if (INPUT_TYPES.includes(file.type)) return true;
  return !file.type && /\.(jpe?g|png|webp|heic|heif)$/i.test(file.name || '');
}

/**
 * @param {File} file foto asli (JPG/PNG/WEBP/HEIC)
 * @returns {Promise<File>} berkas .webp ≤ 2 MB
 * @throws {Error} dengan `code`: 'type' | 'too_big' | 'unsupported' | 'still_big'
 */
export async function convertToWebp(file) {
  if (!isSupportedInput(file)) throw Object.assign(new Error('Tipe foto tidak didukung'), { code: 'type' });
  if (file.size > MAX_INPUT_BYTES) throw Object.assign(new Error('Foto terlalu besar'), { code: 'too_big' });

  const bitmap = await loadBitmap(file);
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();

  let useFallback = false;
  for (const quality of QUALITIES) {
    let blob = useFallback ? null : await toBlob(canvas, quality);
    // Safari iOS tidak mendukung encoding canvas.toBlob('image/webp') dan diam-diam mengembalikan PNG.
    if (!blob || blob.type !== 'image/webp') {
      useFallback = true;
      try {
        blob = await encodeWebpFallback(canvas, quality);
      } catch {
        throw Object.assign(new Error('Peramban tidak mendukung WebP'), { code: 'unsupported' });
      }
    }
    if (blob && blob.type === 'image/webp' && blob.size <= MAX_OUTPUT_BYTES) {
      const name = (file.name || 'foto').replace(/\.[^.]+$/, '') || 'foto';
      return new File([blob], `${name}.webp`, { type: 'image/webp' });
    }
  }
  throw Object.assign(new Error('Foto masih terlalu besar'), { code: 'still_big' });
}

export const formatBytes = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export function photoErrorMessage(err) {
  switch (err?.code) {
    case 'too_big': return 'Foto terlalu besar. Maksimal 20 MB.';
    case 'still_big': return 'Foto terlalu besar untuk dikompres. Coba foto lain.';
    case 'unsupported': return 'Peramban Anda tidak mendukung konversi WebP. Perbarui peramban lalu coba lagi.';
    default: return 'Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB.';
  }
}
