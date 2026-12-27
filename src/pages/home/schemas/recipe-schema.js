import { z } from 'zod'

import { RECIPE_CATEGORIES } from '../../../utils/categories'
import { toLines } from '../../../utils/text'

// Bahan dan langkah diisi di textarea (satu baris = satu item), lalu diubah jadi array saat dikirim
const lineList = (emptyMessage, maxItems, maxMessage) =>
  z
    .string()
    .refine((value) => toLines(value).length > 0, emptyMessage)
    .refine((value) => toLines(value).length <= maxItems, maxMessage)

const recipeSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Nama resep minimal 3 karakter')
    .max(100, 'Nama resep maksimal 100 karakter'),
  category: z.enum(RECIPE_CATEGORIES, { error: 'Pilih kategori' }),
  cookTime: z.coerce
    .number({ error: 'Waktu masak harus berupa angka' })
    .int('Harus bilangan bulat')
    .min(1, 'Minimal 1 menit')
    .max(1440, 'Maksimal 1440 menit'),
  servings: z.coerce
    .number({ error: 'Jumlah porsi harus berupa angka' })
    .int('Harus bilangan bulat')
    .min(1, 'Minimal 1 porsi')
    .max(100, 'Maksimal 100 porsi'),
  description: z.string().trim().max(300, 'Deskripsi maksimal 300 karakter'),
  ingredients: lineList('Isi minimal 1 bahan', 50, 'Maksimal 50 bahan'),
  steps: lineList('Isi minimal 1 langkah', 50, 'Maksimal 50 langkah'),
})

export default recipeSchema
