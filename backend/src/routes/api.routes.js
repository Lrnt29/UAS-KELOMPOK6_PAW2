import express from 'express'

import AuthController from '../controllers/auth.controller.js'
import RecipeController from '../controllers/recipe.controller.js'
import { authenticateJwt } from '../middleware/auth.js'

const router = express.Router()

// Publik
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)

// Semua route di bawah ini wajib login (header: Authorization: Bearer <token>)
router.use(authenticateJwt)

router.get('/recipes', RecipeController.index)
router.get('/recipes/:id', RecipeController.show)
router.post('/recipes', RecipeController.store)
router.put('/recipes/:id', RecipeController.update)
router.patch('/recipes/:id/favorite', RecipeController.toggleFavorite)
router.delete('/recipes/:id', RecipeController.delete)

export default router
