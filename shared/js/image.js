// Konversi foto ke WebP di sisi klien sebelum diunggah (hemat bandwidth & storage).
// Sekaligus membuang metadata EXIF (mis. lokasi GPS) dan mengoreksi orientasi foto ponsel.

export const MAX_INPUT_BYTES = 10 * 1024 * 1024;  // foto asli (sebelum dikompres)
export const MAX_OUTPUT_BYTES = 2 * 1024 * 1024;  // hasil WebP yang disimpan (BR9)
export const INPUT_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

const MAX_DIMENSION = 1600; // sisi terpanjang, cukup jelas untuk bukti laporan
const QUALITIES = [0.82, 0.7, 0.55, 0.4];

const toBlob = (canvas, quality) => new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', quality));

/**
 * @param {File} file foto asli (JPG/PNG/WEBP)
 * @returns {Promise<File>} berkas .webp ≤ 2 MB
 * @throws {Error} dengan `code`: 'type' | 'too_big' | 'unsupported' | 'still_big'
 */
export async function convertToWebp(file) {
  if (!INPUT_TYPES.includes(file.type)) throw Object.assign(new Error('Tipe foto tidak didukung'), { code: 'type' });
  if (file.size > MAX_INPUT_BYTES) throw Object.assign(new Error('Foto terlalu besar'), { code: 'too_big' });

  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_DIMENSION / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();

  for (const quality of QUALITIES) {
    const blob = await toBlob(canvas, quality);
    // Peramban lama diam-diam mengembalikan PNG jika tidak bisa menulis WebP.
    if (!blob || blob.type !== 'image/webp') throw Object.assign(new Error('Peramban tidak mendukung WebP'), { code: 'unsupported' });
    if (blob.size <= MAX_OUTPUT_BYTES) {
      const name = file.name.replace(/\.[^.]+$/, '') || 'foto';
      return new File([blob], `${name}.webp`, { type: 'image/webp' });
    }
  }
  throw Object.assign(new Error('Foto masih terlalu besar'), { code: 'still_big' });
}

export const formatBytes = (n) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

export function photoErrorMessage(err) {
  switch (err?.code) {
    case 'too_big': return 'Foto terlalu besar. Maksimal 10 MB.';
    case 'still_big': return 'Foto terlalu besar untuk dikompres. Coba foto lain.';
    case 'unsupported': return 'Peramban Anda tidak mendukung konversi WebP. Perbarui peramban lalu coba lagi.';
    default: return 'Foto harus JPG, PNG, atau WEBP dan maksimal 2 MB.';
  }
}
