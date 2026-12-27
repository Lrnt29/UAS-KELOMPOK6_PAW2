import http from '../../utils/http'

/**
 * Loader halaman /home: ambil resep sesuai filter di URL,
 * mis. /home?favorite=true&category=Sarapan&q=telur
 */
const homeLoader = async ({ request }) => {
  const searchParams = new URL(request.url).searchParams

  const category = searchParams.get('category')
  const favorite = searchParams.get('favorite')
  const search = searchParams.get('q')?.trim()

  const response = await http.get('/recipes', {
    params: {
      ...(category ? { category } : {}),
      ...(favorite === 'true' ? { favorite: 'true' } : {}),
      ...(search ? { search } : {}),
    },
    signal: request.signal,
  })

  return response.data.data
}

export default homeLoader
