import { createBrowserRouter, redirect } from 'react-router'

import PageLoader from '../components/PageLoader'
import ProtectedLayout from '../layouts/ProtectedLayout'
import PublicLayout from '../layouts/PublicLayout'
import ErrorPage from '../pages/error/ErrorPage'
import homeLoader from '../pages/home/home.loader'
import { getToken, getUser } from '../utils/auth'

// Halaman yang butuh login: kalau belum login, lempar ke /login
const requireAuth = () => {
  if (!getToken()) {
    throw redirect('/login')
  }

  return { currentUser: getUser() }
}

// Halaman login/register: kalau sudah login, langsung ke /home
const redirectIfLoggedIn = () => {
  if (getToken()) {
    throw redirect('/home')
  }

  return null
}

const lazyPage = (importer) => async () => {
  const module = await importer()

  return {
    Component: module.default,
  }
}

const router = createBrowserRouter([
  {
    path: '/',
    loader: () => redirect(getToken() ? '/home' : '/login'),
    HydrateFallback: PageLoader,
  },
  {
    id: 'root-user',
    loader: requireAuth,
    Component: ProtectedLayout,
    HydrateFallback: PageLoader,
    children: [
      {
        path: '/home',
        loader: homeLoader,
        lazy: lazyPage(() => import('../pages/home/Home')),
        ErrorBoundary: ErrorPage,
      },
    ],
  },
  {
    loader: redirectIfLoggedIn,
    Component: PublicLayout,
    HydrateFallback: PageLoader,
    children: [
      {
        path: '/login',
        lazy: lazyPage(() => import('../pages/login/Login')),
      },
      {
        path: '/register',
        lazy: lazyPage(() => import('../pages/register/Register')),
      },
    ],
  },
  {
    path: '*',
    loader: () => {
      throw new Response('Not Found', { status: 404 })
    },
    ErrorBoundary: ErrorPage,
    HydrateFallback: PageLoader,
  },
])

export default router
