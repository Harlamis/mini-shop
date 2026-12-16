import { http, type Paginated } from '@/shared/api'
import type { ProductDetails, ProductListParams, ProductPreview } from '../model/types'
import type { ProductDto, ProductListResponseDto } from './dto'
import { mapProductDetails, mapProductList } from './mappers'

const PREVIEW_FIELDS = 'id,title,price,discountPercentage,rating,stock,thumbnail,category,brand'

function resolveListUrl(params: ProductListParams) {
  if (params.q) return '/products/search'
  if (params.category) return `/products/category/${encodeURIComponent(params.category)}`
  return '/products'
}

export const productRepository = {
  getList: async (
    params: ProductListParams,
    signal?: AbortSignal,
  ): Promise<Paginated<ProductPreview>> => {
    const q = params.q?.trim() || undefined
    const { data } = await http.get<ProductListResponseDto>(resolveListUrl(params), {
      params: {
        q: q,
        limit: params.pageSize,
        skip: (params.page - 1) * params.pageSize,
        sortBy: params.sortBy,
        order: params.sortBy ? params.order : undefined,
        select: PREVIEW_FIELDS,
      },
      signal,
    })
    return mapProductList(data, params)
  },

  getById: async (id: number, signal?: AbortSignal): Promise<ProductDetails> => {
    const { data } = await http.get<ProductDto>(`/products/${id}`, { signal })
    return mapProductDetails(data)
  },
}
