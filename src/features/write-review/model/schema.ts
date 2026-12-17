import { z } from 'zod'

export const reviewSchema = z.object({
  authorName: z
    .string()
    .trim()
    .min(2, 'Ім’я має містити щонайменше 2 символи')
    .max(50, 'Ім’я не може перевищувати 50 символів'),

  rating: z.number().int().min(1, 'Поставте оцінку').max(5, 'Максимальна оцінка — 5'),

  comment: z
    .string()
    .trim()
    .min(10, 'Відгук має містити щонайменше 10 символів')
    .max(500, 'Відгук не може перевищувати 500 символів'),
})

export type ReviewFormValues = z.infer<typeof reviewSchema>
