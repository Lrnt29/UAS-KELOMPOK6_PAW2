/** Ambil pesan error yang enak dibaca dari error axios. */
export const getErrorMessage = (
  error,
  fallback = 'Terjadi kesalahan, silakan coba lagi.'
) => {
  if (error.response) {
    return error.response.data?.meta?.message ?? fallback
  }

  return 'Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.'
}

/**
 * Tampilkan error validasi dari API (status 422 / 409) di field form yang sesuai.
 * @returns {boolean} true jika ada error field yang berhasil dipasang
 */
export const applyFieldErrors = (error, setError) => {
  const apiErrors = error.response?.data?.errors

  if (!apiErrors) return false

  for (const [field, messages] of Object.entries(apiErrors)) {
    setError(field, {
      message: Array.isArray(messages) ? messages[0] : String(messages),
    })
  }

  return true
}
