import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router'

import FormField from '../../components/FormField'
import { applyFieldErrors, getErrorMessage } from '../../utils/error'
import http from '../../utils/http'
import registerSchema from './schemas/register-schema'

const Register = () => {
  const navigate = useNavigate()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data) => {
    setServerError('')

    try {
      await http.post('/register', {
        name: data.name,
        email: data.email,
        password: data.password,
      })

      navigate('/login', { state: { registered: true } })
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
            <h2 className="card-title">Buat Akun Baru</h2>
            <p className="text-base-content/70">
              Lengkapi data di bawah ini untuk membuat akun.
            </p>
          </div>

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
            <FormField
              id="name"
              label="Nama lengkap"
              error={errors.name?.message}
            >
              <input
                id="name"
                type="text"
                placeholder="Masukkan nama lengkap"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className="input input-md w-full"
                {...register('name')}
              />
            </FormField>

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
                placeholder="Minimal 8 karakter"
                autoComplete="new-password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? 'password-error' : undefined
                }
                className="input input-md w-full"
                {...register('password')}
              />
            </FormField>

            <FormField
              id="confirmPassword"
              label="Konfirmasi kata sandi"
              error={errors.confirmPassword?.message}
            >
              <input
                id="confirmPassword"
                type="password"
                placeholder="Ulangi kata sandi"
                autoComplete="new-password"
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword ? 'confirmPassword-error' : undefined
                }
                className="input input-md w-full"
                {...register('confirmPassword')}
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
                'Daftar'
              )}
            </button>
          </form>

          <p className="text-base-content/70 mt-2 text-center text-sm">
            Sudah punya akun?{' '}
            <Link to="/login" className="link link-primary">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register
