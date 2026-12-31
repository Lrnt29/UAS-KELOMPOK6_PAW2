import mongoose from 'mongoose'

import { RECIPE_CATEGORIES } from '../constants/recipe.js'

const schema = new mongoose.Schema(
  {
    // Pemilik resep: setiap user hanya boleh melihat dan mengubah resepnya sendiri
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'users',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: RECIPE_CATEGORIES,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    // Lama memasak dalam menit
    cookTime: {
      type: Number,
      required: true,
      min: 1,
    },
    // Jumlah porsi
    servings: {
      type: Number,
      required: true,
      min: 1,
    },
    ingredients: {
      type: [String],
      default: [],
    },
    steps: {
      type: [String],
      default: [],
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

const RecipeModel = mongoose.model('recipes', schema)
export default RecipeModel
