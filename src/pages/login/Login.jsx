import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router'

import FormField from '../../components/FormField'
import { saveSession } from '../../utils/auth'
import { applyFieldErrors, getErrorMessage } from '../../utils/error'
import http from '../../utils/http'
import loginSchema from './schemas/login-schema'

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = async (data) => {
    setServerError('')

    try {
      const response = await http.post('/login', {
        email: data.email,
        password: data.password,
      })

      const { access_token, user } = response.data.data

      saveSession(access_token, user)
      navigate('/home')
    } catch (error) {
      if (!applyFieldErrors(error, setError)) {
        setServerError(getErrorMessage(error))
      }
    }
  }

  return (
    <div className="flex w-full items-center justify-center px-4 py-8">
      <div className="card card-border card-md w-full max-w-md">
        <div className="card-body">
          <div className="space-y-1">
            <h2 className="card-title">Selamat Datang Kembali</h2>
            <p className="text-base-content/70">
              Masuk untuk melihat dan mengelola resep favoritmu.
            </p>
          </div>

          {location.state?.registered && !serverError && (
            <div role="status" className="alert alert-success alert-soft">
              <span>Akun berhasil dibuat. Silakan masuk.</span>
            </div>
          )}

          {serverError && (
            <div role="alert" className="alert alert-error alert-soft">
              <span>{serverError}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-2 space-y-4"
            noValidate
          >
            <FormField id="email" label="Email" error={errors.email?.message}>
              <input
                id="email"
                type="email"
                placeholder="nama@email.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className="input input-md w-full"
                {...register('email')}
              />
            </FormField>

            <FormField
              id="password"
              label="Kata sandi"
              error={errors.password?.message}
            >
              <input
                id="password"
                type="password"
                placeholder="Masukkan kata sandi"
                autoComplete="current-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'password-error' : undefined
                }
                className="input input-md w-full"
                {...register('password')}
              />
            </FormField>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span
                    className="loading loading-spinner loading-xs"
                    aria-hidden="true"
                  ></span>
                  <span className="sr-only">Memproses…</span>
                </>
              ) : (
                'Masuk'
              )}
            </button>
          </form>

          <p className="text-base-content/70 mt-2 text-center text-sm">
            Belum punya akun?{' '}
            <Link to="/register" className="link link-primary">
              Daftar di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login