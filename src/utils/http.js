import axios from 'axios'

import { clearSession, getToken } from './auth'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api',
})

http.interceptors.request.use(
  (config) => {
    const token = getToken()

    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  (error) => Promise.reject(error)
)

http.interceptors.response.use(
  (response) => response,
  (error) => {
    // Token kedaluwarsa atau tidak valid: hapus sesi lalu kembali ke halaman login.
    // Saat login gagal belum ada token, jadi kasus "password salah" tidak ikut terpicu.
    if (error.response?.status === 401 && getToken()) {
      clearSession()
      window.location.assign('/login')
    }

    return Promise.reject(error)
  }
)

export default http
