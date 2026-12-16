import { useRequest } from '@/shared/lib'
import { toValue, watch, type MaybeRefOrGetter } from 'vue'
import { productRepository } from '../api/productRepository'

export function useProduct(id: MaybeRefOrGetter<number>) {
  const request = useRequest((signal, productId: number) =>
    productRepository.getById(productId, signal),
  )

  watch(
    () => toValue(id),
    (v) => request.execute(v),
    { immediate: true },
  )
  return request
}
