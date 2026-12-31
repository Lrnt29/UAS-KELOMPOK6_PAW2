import { RECIPE_CATEGORIES } from '../constants/recipe.js'
import RecipeModel from '../models/recipe.model.js'
import { recipeSchema } from '../schemas/recipe.schema.js'
import { apiResponse, apiResponseValidation } from '../utils/response.js'

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const recipeNotFound = (res) =>
  apiResponse({
    res,
    status: 404,
    message: 'Resep tidak ditemukan',
    data: null,
  })

class RecipeController {
  /**
   * GET /api/recipes?category=Sarapan&favorite=true&search=telur
   * Mengembalikan resep milik user yang login beserta ringkasan jumlahnya.
   * `search` mencari di nama resep dan di daftar bahan.
   */
  static async index(req, res) {
    const userId = req.user.sub
    const { category, favorite, search } = req.query

    const filter = { user: userId }

    if (RECIPE_CATEGORIES.includes(category)) filter.category = category
    if (favorite === 'true') filter.isFavorite = true

    if (typeof search === 'string' && search.trim()) {
      const keyword = { $regex: escapeRegex(search.trim()), $options: 'i' }
      filter.$or = [{ title: keyword }, { ingredients: keyword }]
    }

    // Ringkasan selalu dihitung dari semua resep user, tidak terpengaruh filter
    const [items, total, favorites] = await Promise.all([
      RecipeModel.find(filter).sort({ createdAt: -1 }),
      RecipeModel.countDocuments({ user: userId }),
      RecipeModel.countDocuments({ user: userId, isFavorite: true }),
    ])

    return apiResponse({
      res,
      status: 200,
      message: 'List resep',
      data: {
        items,
        summary: {
          total,
          favorites,
        },
      },
    })
  }

  static async show(req, res) {
    const recipe = await RecipeModel.findOne({ _id: req.params.id, user: req.user.sub })

    if (!recipe) return recipeNotFound(res)

    return apiResponse({ res, status: 200, message: 'Detail resep', data: recipe })
  }

  static async store(req, res) {
    const result = recipeSchema.safeParse(req.body)

    if (!result.success) {
      return apiResponseValidation({
        res,
        errors: result.error,
      })
    }

    const newRecipe = await RecipeModel.create({
      ...result.data,
      user: req.user.sub,
    })

    return apiResponse({
      res,
      status: 201,
      message: 'Resep berhasil dibuat',
      data: newRecipe,
    })
  }

  static async update(req, res) {
    const result = recipeSchema.safeParse(req.body)

    if (!result.success) {
      return apiResponseValidation({
        res,
        errors: result.error,
      })
    }

    const updatedRecipe = await RecipeModel.findOneAndUpdate(
      { _id: req.params.id, user: req.user.sub },
      result.data,
      { new: true },
    )

    if (!updatedRecipe) return recipeNotFound(res)

    return apiResponse({
      res,
      status: 200,
      message: 'Resep berhasil diperbarui',
      data: updatedRecipe,
    })
  }

  /** PATCH /api/recipes/:id/favorite: balik status favorit */
  static async toggleFavorite(req, res) {
    const recipe = await RecipeModel.findOne({ _id: req.params.id, user: req.user.sub })

    if (!recipe) return recipeNotFound(res)

    recipe.isFavorite = !recipe.isFavorite
    await recipe.save()

    return apiResponse({
      res,
      status: 200,
      message: recipe.isFavorite ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit',
      data: recipe,
    })
  }

  static async delete(req, res) {
    const recipe = await RecipeModel.findOneAndDelete({ _id: req.params.id, user: req.user.sub })

    if (!recipe) return recipeNotFound(res)

    return apiResponse({
      res,
      status: 200,
      message: 'Resep berhasil dihapus',
      data: null,
    })
  }
}

export default RecipeController
