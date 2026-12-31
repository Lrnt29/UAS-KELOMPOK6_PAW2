import z from 'zod'

const passwordSchema = z
  .string()
  .trim()
  .min(8, 'Password minimal 8 karakter')
  .refine((value) => Buffer.byteLength(value, 'utf-8') <= 72, {
    error: 'Password maksimal 72 byte UTF-8',
  })

const emailSchema = z.string().trim().toLowerCase().pipe(z.email('Format email tidak valid'))

export const registerSchema = z.object({
  name: z.string().trim().min(3, 'Nama minimal 3 karakter'),
  email: emailSchema,
  password: passwordSchema,
})

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})
