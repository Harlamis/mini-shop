import type { Paginated } from '@/shared/api'
import type {
  ProductDetails,
  ProductListParams,
  ProductPreview,
  ProductReview,
} from '../model/types'
import type { ProductDto, ProductListResponseDto, ProductPreviewDto, ProductReviewDto } from './dto'

export function mapProductPreview(dto: ProductPreviewDto): ProductPreview {
  const discount = Math.round(dto.discountPercentage)
  const finalPrice = Math.round(dto.price * (1 - dto.discountPercentage / 100) * 100) / 100
  return {
    id: dto.id,
    title: dto.title,
    price: dto.price,
    discountPercent: discount,
    finalPrice: finalPrice,
    stock: dto.stock,
    inStock: dto.stock > 0,
    categorySlug: dto.category,
    brand: dto.brand ?? null,
    rating: dto.rating,
    thumbnail: dto.thumbnail,
  }
}

export function mapProductDetails(dto: ProductDto): ProductDetails {
  return {
    ...mapProductPreview(dto),
    description: dto.description,
    images: dto.images,
    reviews: dto.reviews.map((r) => mapProductReview(r)),
  }
}

export function mapProductList(
  dto: ProductListResponseDto,
  params: ProductListParams,
): Paginated<ProductPreview> {
  return {
    items: dto.products.map(mapProductPreview),
    page: params.page,
    pageSize: params.pageSize,
    totalPages: Math.max(1, Math.ceil(dto.total / params.pageSize)),
    total: dto.total,
  }
}

function mapProductReview(dto: ProductReviewDto): ProductReview {
  return {
    rating: dto.rating,
    comment: dto.comment,
    date: new Date(dto.date),
    author: dto.reviewerName,
  }
}
