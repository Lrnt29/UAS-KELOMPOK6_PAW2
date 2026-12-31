import mongoose from 'mongoose'

import { connectDB } from '../config/database.js'
import RecipeModel from '../models/recipe.model.js'
import UserModel from '../models/user.model.js'
import { PasswordHelper } from '../utils/bcrypt.js'

const DEMO_EMAIL = 'demo@mail.com'
const DEMO_PASSWORD = 'password123'

await connectDB()

const oldUser = await UserModel.findOne({ email: DEMO_EMAIL })

if (oldUser) {
  await RecipeModel.deleteMany({ user: oldUser._id })
  await UserModel.deleteOne({ _id: oldUser._id })
}

const user = await UserModel.create({
  name: 'Chef Demo',
  email: DEMO_EMAIL,
  password: await PasswordHelper.hash(DEMO_PASSWORD),
})

await RecipeModel.insertMany([
  {
    user: user._id,
    title: 'Nasi Goreng Sederhana',
    category: 'Makan Siang',
    description: 'Nasi goreng ala rumahan yang cepat dibuat, cocok untuk anak kos.',
    cookTime: 15,
    servings: 2,
    ingredients: [
      '2 piring nasi putih dingin',
      '2 butir telur',
      '3 siung bawang putih, cincang',
      '2 sdm kecap manis',
      '1 batang daun bawang, iris',
      'Garam dan merica secukupnya',
    ],
    steps: [
      'Panaskan minyak, tumis bawang putih sampai harum.',
      'Masukkan telur, orak-arik sampai matang.',
      'Tambahkan nasi, aduk rata dengan api besar.',
      'Bumbui kecap manis, garam, dan merica, lalu aduk.',
      'Taburi daun bawang dan angkat. Sajikan selagi hangat.',
    ],
    isFavorite: true,
  },
  {
    user: user._id,
    title: 'Pancake Pisang',
    category: 'Sarapan',
    description: 'Pancake empuk dengan potongan pisang manis.',
    cookTime: 20,
    servings: 3,
    ingredients: [
      '150 g tepung terigu',
      '1 butir telur',
      '200 ml susu cair',
      '1 sdm gula pasir',
      '1 sdt baking powder',
      '2 buah pisang, iris tipis',
    ],
    steps: [
      'Campur tepung, gula, dan baking powder dalam mangkuk.',
      'Tambahkan telur dan susu, aduk sampai adonan halus.',
      'Panaskan wajan anti lengket dengan sedikit mentega.',
      'Tuang satu sendok sayur adonan, letakkan irisan pisang.',
      'Balik saat muncul gelembung, masak sampai kecokelatan.',
    ],
  },
  {
    user: user._id,
    title: 'Es Teh Lemon',
    category: 'Minuman',
    description: 'Teh dingin segar dengan perasan lemon.',
    cookTime: 10,
    servings: 2,
    ingredients: [
      '2 kantong teh celup',
      '500 ml air panas',
      '2 sdm gula pasir',
      '1 buah lemon',
      'Es batu',
    ],
    steps: [
      'Seduh teh dengan air panas selama 3 menit, lalu angkat kantong tehnya.',
      'Larutkan gula dalam teh, biarkan dingin.',
      'Peras lemon ke dalam teh.',
      'Tuang ke gelas berisi es batu.',
    ],
    isFavorite: true,
  },
  {
    user: user._id,
    title: 'Pisang Goreng Crispy',
    category: 'Camilan',
    description: 'Pisang goreng dengan balutan tepung yang renyah.',
    cookTime: 25,
    servings: 4,
    ingredients: [
      '6 buah pisang kepok',
      '100 g tepung terigu',
      '50 g tepung beras',
      '1 sdm gula pasir',
      '150 ml air dingin',
      'Minyak untuk menggoreng',
    ],
    steps: [
      'Campur tepung terigu, tepung beras, dan gula.',
      'Tuang air dingin sedikit demi sedikit sambil diaduk.',
      'Celupkan pisang ke adonan sampai terbalut rata.',
      'Goreng dalam minyak panas sampai keemasan, lalu tiriskan.',
    ],
  },
])

console.log('Seeder selesai.')
console.log(`Akun demo -> email: ${DEMO_EMAIL} | password: ${DEMO_PASSWORD}`)

await mongoose.disconnect()
