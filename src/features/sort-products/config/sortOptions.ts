import type { ProductSortField, SortOrder } from '@/entities/product'

export type SortValue = 'price-asc' | 'price-desc' | 'rating-desc' | 'title-asc'

interface SortOption {
  value: SortValue
  label: string
  sortBy: ProductSortField
  order: SortOrder
}

export const sortOptions: SortOption[] = [
  { value: 'price-asc', label: 'Спочатку дешевші', sortBy: 'price', order: 'asc' },
  { value: 'price-desc', label: 'Спочатку дорожчі', sortBy: 'price', order: 'desc' },
  { value: 'rating-desc', label: 'За рейтингом', sortBy: 'rating', order: 'desc' },
  { value: 'title-asc', label: 'За назвою', sortBy: 'title', order: 'asc' },
]
