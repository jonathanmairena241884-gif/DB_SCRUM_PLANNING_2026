
import { z } from 'zod'

export const loginSchema = z.object({
  username: z
    .string()
    .min(1, 'Ingresá tu correo o usuario')
    .trim(),

  password: z
    .string()
    .min(1, 'Ingresá tu contraseña')
    .min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export type LoginFormData = z.infer<typeof loginSchema>
