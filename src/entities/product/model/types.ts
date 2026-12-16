export type ProductSortField = 'title' | 'price' | 'rating'

export type SortOrder = 'asc' | 'desc'

export interface ProductListParams {
  page: number
  pageSize: number
  q?: string
  category?: string
  sortBy?: ProductSortField
  order?: SortOrder
}

export interface ProductPreview {
  id: number
  title: string
  price: number
  finalPrice: number
  discountPercent: number
  rating: number
  stock: number
  inStock: boolean
  thumbnail: string
  categorySlug: string
  brand: string | null
}

export interface ProductReview {
  rating: number
  comment: string
  date: Date
  author: string
}

export interface ProductDetails extends ProductPreview {
  description: string
  images: string[]
  reviews: ProductReview[]
}
