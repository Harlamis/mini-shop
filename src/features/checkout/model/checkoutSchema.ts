import { z } from 'zod'

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Введіть ім’я та прізвище'),

  email: z.string().trim().email('Введіть коректну електронну адресу'),

  phone: z
    .string()
    .trim()
    .regex(/^\+380\d{9}$/, 'Введіть номер у форматі +380XXXXXXXXX'),

  city: z.string().trim().min(1, 'Вкажіть місто'),

  address: z.string().trim().min(1, 'Вкажіть адресу'),

  method: z.enum(['courier', 'pickup']),

  comment: z.string().trim().max(300, 'Коментар не може перевищувати 300 символів'),
})

export type CheckoutValues = z.infer<typeof checkoutSchema>
