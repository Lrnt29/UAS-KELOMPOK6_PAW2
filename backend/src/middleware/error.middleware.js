import z, { ZodError } from 'zod'

import { AppError } from '../errors/app-error.js'

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Internal Server Error'
  let errors = err.errors || null

  if (err instanceof ZodError) {
    statusCode = 422
    message = 'Validation error'
    errors = z.flattenError(err).fieldErrors
  } else if (err.code === 11000) {
    // Nilai unik (mis. email) sudah dipakai
    statusCode = 409
    const fields = err.keyValue ? Object.keys(err.keyValue) : []
    message = `${fields.join(', ') || 'Data'} sudah terdaftar`
    errors = Object.fromEntries(fields.map((field) => [field, [`${field} sudah terdaftar`]]))
  } else if (err.name === 'CastError') {
    // ID di URL bukan ObjectId yang valid
    statusCode = 404
    message = 'Data tidak ditemukan'
  } else if (err.type === 'entity.parse.failed') {
    statusCode = 400
    message = 'Malformed JSON payload'
  }

  const isProduction = process.env.NODE_ENV === 'production'

  return res.status(statusCode).json({
    meta: {
      status: statusCode,
      message,
    },
    ...(errors && { errors }),
    ...(!isProduction && statusCode === 500 && { stack: err.stack }),
  })
}

export const notFoundHandler = (req, res, next) => {
  return next(new AppError(`Resource not found: ${req.method} ${req.originalUrl}`, 404))
}
