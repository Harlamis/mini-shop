import { categoryRepository } from '@/entities/category'
import { useRequest } from '@/shared/lib'

export function useCategories() {
  const request = useRequest((signal) => categoryRepository.getAll(signal))
  void request.execute()
  return request
}
