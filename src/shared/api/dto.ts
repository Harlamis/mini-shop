export interface ProductReviewDto {
  rating: number
  comment: string
  date: string
  reviewerName: string
  reviewerEmail: string
}

export interface ProductDto {
  id: number
  title: string
  description: string
  category: string
  price: number
  discountPercentage: number
  rating: number
  stock: number
  brand?: string
  thumbnail: string
  images: string[]
  reviews: ProductReviewDto[]
}

export type ProductPreviewDto = Pick<
  ProductDto,
  | 'id'
  | 'title'
  | 'price'
  | 'discountPercentage'
  | 'rating'
  | 'stock'
  | 'thumbnail'
  | 'category'
  | 'brand'
>

export interface ProductListResponseDto {
  products: ProductPreviewDto[]
  total: number
  skip: number
  limit: number
}

interface CategoryDto {
  slug: string
  name: string
  url: string
}
