import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

import recipeSchema from '../pages/home/schemas/recipe-schema'
import { RECIPE_CATEGORIES } from '../utils/categories'
import { applyFieldErrors, getErrorMessage } from '../utils/error'
import http from '../utils/http'
import { toLines } from '../utils/text'
import FormField from './FormField'

/**
 * Form tambah / edit resep (pop-up).
 * - `recipe` kosong -> mode tambah
 * - `recipe` terisi -> mode edit
 * Bahan dan langkah ditulis satu per baris di textarea, lalu dikirim sebagai array.
 */
const RecipeFormModal = ({ recipe, onClose, onSaved }) => {
  const isEdit = Boolean(recipe)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(recipeSchema),
    defaultValues: {
      title: recipe?.title ?? '',
      category: recipe?.category ?? '',
      cookTime: recipe?.cookTime ?? '',
      servings: recipe?.servings ?? '',
      description: recipe?.description ?? '',
      ingredients: recipe ? recipe.ingredients.join('\n') : '',
      steps: recipe ? recipe.steps.join('\n') : '',
    },
  })

  // Pindahkan fokus keyboard ke dalam pop-up saat dibuka
  useEffect(() => {
    setFocus('title')
  }, [setFocus])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isSubmitting, onClose])

  const onSubmit = async (data) => {
    setServerError('')

    const payload = {
      ...data,
      ingredients: toLines(data.ingredients),
      steps: toLines(data.steps),
    }

    try {
      if (isEdit) {
        await http.put(`/recipes/${recipe._id}`, payload)
      } else {
        await http.post('/recipes', payload)
      }

      await onSaved()
    } catch (error) {
      if (!applyFieldErrors(error, setError)) {
        setServerError(getErrorMessage(error))
      }
    }
  }

  return (
    <div
      className="modal modal-open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-form-title"
    >
      <div className="modal-box max-w-2xl">
        <h3 id="recipe-form-title" className="text-lg font-bold">
          {isEdit ? 'Edit Resep' : 'Tambah Resep'}
        </h3>

        {serverError && (
          <div role="alert" className="alert alert-error alert-soft mt-3">
            <span>{serverError}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-4 space-y-4"
          noValidate
        >
          <FormField
            id="title"
            label="Nama resep"
            error={errors.title?.message}
          >
            <input
              id="title"
              type="text"
              placeholder="Mis. Nasi Goreng Sederhana"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'title-error' : undefined}
              className="input input-md w-full"
              {...register('title')}
            />
          </FormField>

          <div className="grid gap-4 sm:grid-cols-3">
            <FormField
              id="category"
              label="Kategori"
              error={errors.category?.message}
            >
              <select
                id="category"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={
                  errors.category ? 'category-error' : undefined
                }
                className="select w-full"
                {...register('category')}
              >
                <option value="">Pilih kategori</option>
                {RECIPE_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="cookTime"
              label="Waktu masak (menit)"
              error={errors.cookTime?.message}
            >
              <input
                id="cookTime"
                type="number"
                min="1"
                inputMode="numeric"
                placeholder="Waktu masak (menit)"
                aria-invalid={Boolean(errors.cookTime)}
                aria-describedby={
                  errors.cookTime ? 'cookTime-error' : undefined
                }
                className="input input-md w-full"
                {...register('cookTime')}
              />
            </FormField>

            <FormField
              id="servings"
              label="Jumlah porsi"
              error={errors.servings?.message}
            >
              <input
                id="servings"
                type="number"
                min="1"
                inputMode="numeric"
                placeholder="Jumlah porsi"
                aria-invalid={Boolean(errors.servings)}
                aria-describedby={
                  errors.servings ? 'servings-error' : undefined
                }
                className="input input-md w-full"
                {...register('servings')}
              />
            </FormField>
          </div>

          <FormField
            id="description"
            label="Deskripsi singkat (opsional)"
            error={errors.description?.message}
          >
            <textarea
              id="description"
              rows={2}
              placeholder="Cerita singkat tentang resep ini"
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? 'description-error' : undefined
              }
              className="textarea w-full"
              {...register('description')}
            />
          </FormField>

          <FormField
            id="ingredients"
            label="Bahan-bahan (satu bahan per baris)"
            error={errors.ingredients?.message}
          >
            <textarea
              id="ingredients"
              rows={5}
              placeholder={
                '2 piring nasi putih\n2 butir telur\n2 sdm kecap manis'
              }
              aria-invalid={Boolean(errors.ingredients)}
              aria-describedby={
                errors.ingredients ? 'ingredients-error' : undefined
              }
              className="textarea w-full"
              {...register('ingredients')}
            />
          </FormField>

          <FormField
            id="steps"
            label="Langkah memasak (satu langkah per baris, tanpa nomor)"
            error={errors.steps?.message}
          >
            <textarea
              id="steps"
              rows={5}
              placeholder={
                'Tumis bawang putih sampai harum\nMasukkan nasi, aduk rata'
              }
              aria-invalid={Boolean(errors.steps)}
              aria-describedby={errors.steps ? 'steps-error' : undefined}
              className="textarea w-full"
              {...register('steps')}
            />
          </FormField>

          <div className="modal-action">
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="loading loading-spinner loading-xs"
                    aria-hidden="true"
                  ></span>
                  <span className="sr-only">Menyimpan…</span>
                </>
              ) : (
                'Simpan'
              )}
            </button>
          </div>
        </form>
      </div>
      <div
        className="modal-backdrop"
        onClick={isSubmitting ? undefined : onClose}
      ></div>
    </div>
  )
}

export default RecipeFormModal
