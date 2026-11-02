import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'La contraseña debe tener al menos 8 caracteres'),
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').optional(),
})

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'La contraseña es requerida'),
})

export const investmentThesisSchema = z.object({
  companyId: z.string().min(1, 'Empresa requerida'),
  title: z.string().min(1, 'Título requerido').optional(),
  buyReason: z.string().min(10, 'El motivo de compra debe tener al menos 10 caracteres'),
  intrinsicValue: z.number().positive('Valor intrínseco debe ser positivo').optional(),
  targetPrice: z.number().positive('Precio objetivo debe ser positivo').optional(),
  risks: z.string().min(10, 'Los riesgos deben tener al menos 10 caracteres').optional(),
  catalysts: z.string().min(10, 'Los catalizadores deben tener al menos 10 caracteres').optional(),
  sellConditions: z.string().min(10, 'Las condiciones de venta deben tener al menos 10 caracteres').optional(),
  invalidationThesis: z.string().min(10, 'La invalidación debe tener al menos 10 caracteres').optional(),
  entryPrice: z.number().positive('Precio de entrada debe ser positivo').optional(),
  shares: z.number().positive('Cantidad de acciones debe ser positiva').optional(),
})

export const alertSchema = z.object({
  companyId: z.string().min(1, 'Empresa requerida'),
  type: z.enum(['PRICE_ABOVE', 'PRICE_BELOW']),
  threshold: z.number().positive('Umbral debe ser positivo'),
})

export type RegisterInput = z.infer<typeof registerSchema>
export type LoginInput = z.infer<typeof loginSchema>
export type InvestmentThesisInput = z.infer<typeof investmentThesisSchema>
export type AlertInput = z.infer<typeof alertSchema>
