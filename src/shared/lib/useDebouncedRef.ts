import { onScopeDispose, readonly, shallowRef, watch, type Ref } from 'vue'

export function useDebouncedRef<T>(source: Ref<T>, delay: number) {
  const debounced = shallowRef(source.value)
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })

  onScopeDispose(() => clearTimeout(timer))

  return readonly(debounced)
}
