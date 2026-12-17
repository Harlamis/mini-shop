import { toValue, watch, type MaybeRefOrGetter } from 'vue'
import { useRequest } from '@/shared/lib'
import { productRepository } from '../api/productRepository'
import type { ProductListParams } from './types'

export function useProductList(params: MaybeRefOrGetter<ProductListParams>) {
  const request = useRequest((signal, listParams: ProductListParams) =>
    productRepository.getList(listParams, signal),
  )

  watch(
    () => toValue(params),
    (value) => request.execute(value),
    { immediate: true, deep: true },
  )

  return request
}
