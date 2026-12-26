/** Ubah teks multi-baris menjadi daftar: satu baris = satu item, baris kosong dibuang. */
export const toLines = (text) =>
  text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
