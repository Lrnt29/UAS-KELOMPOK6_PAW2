import { z } from 'zod';

const registerSchema = z.object({
    name: z.string().trim().min(3, 'nama lengkap minimal 3 karakter'),
    email: z.email('email tidak valid'),
    password: z.string().min(8, 'password minimal 8 karakter'),
    confirmPassword: z.string().min(1, 'konfirmasi password harus diisi'),
}).refine((data) => data.password === data.confirmPassword, {
    message: 'konfirmasi password tidak sesuai',
    path: ['confirmPassword'],
});

export default registerSchema