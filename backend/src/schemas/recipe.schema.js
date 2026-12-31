import z from 'zod'

import { RECIPE_CATEGORIES } from '../constants/recipe.js'

const recipeFields = {
  title: z
    .string()
    .trim()
    .min(3, 'Nama resep minimal 3 karakter')
    .max(100, 'Nama resep maksimal 100 karakter'),
  category: z.enum(RECIPE_CATEGORIES, { error: 'Kategori tidak valid' }),
  description: z.string().trim().max(300, 'Deskripsi maksimal 300 karakter').default(''),
  cookTime: z.coerce
    .number({ error: 'Waktu masak harus berupa angka' })
    .int('Waktu masak harus bilangan bulat')
    .min(1, 'Waktu masak minimal 1 menit')
    .max(1440, 'Waktu masak maksimal 1440 menit'),
  servings: z.coerce
    .number({ error: 'Jumlah porsi harus berupa angka' })
    .int('Jumlah porsi harus bilangan bulat')
    .min(1, 'Jumlah porsi minimal 1')
    .max(100, 'Jumlah porsi maksimal 100'),
  ingredients: z
    .array(
      z
        .string()
        .trim()
        .min(1, 'Bahan tidak boleh kosong')
        .max(200, 'Satu bahan maksimal 200 karakter'),
      { error: 'Bahan harus berupa daftar' },
    )
    .min(1, 'Isi minimal 1 bahan')
    .max(50, 'Maksimal 50 bahan'),
  steps: z
    .array(
      z
        .string()
        .trim()
        .min(1, 'Langkah tidak boleh kosong')
        .max(500, 'Satu langkah maksimal 500 karakter'),
      { error: 'Langkah harus berupa daftar' },
    )
    .min(1, 'Isi minimal 1 langkah')
    .max(50, 'Maksimal 50 langkah'),
}

// Dipakai untuk tambah dan ubah resep (status favorit diubah lewat endpoint tersendiri)
export const recipeSchema = z.object(recipeFields)
