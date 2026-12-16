import { http } from '@/shared/api'
import type { CategoryDto } from './dto'
import { mapCategory } from './mappers'
import type { Category } from '../model/types'

export const categoryRepository = {
  getAll: async (signal?: AbortSignal): Promise<Category[]> => {
    const { data } = await http.get<CategoryDto[]>('/products/categories', { signal })
    return data.map(mapCategory)
  },
}
