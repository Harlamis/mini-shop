import { ref, shallowRef, computed, onScopeDispose } from 'vue'
import { toApiError, type ApiError } from '@/shared/api'

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error'

export function useRequest<TArgs extends unknown[], TData>(
  fetcher: (signal: AbortSignal, ...args: TArgs) => Promise<TData>,
) {
  const status = ref<RequestStatus>('idle')
  const data = shallowRef<TData | null>(null)
  const error = shallowRef<ApiError | null>(null)
  const isLoading = computed<boolean>(() => status.value === 'loading')

  let controller: AbortController | null = null
  let lastArgs: TArgs | null = null

  async function execute(...args: TArgs): Promise<TData | null> {
    controller?.abort()
    const current = new AbortController()
    controller = current
    lastArgs = args
    status.value = 'loading'
    error.value = null
    try {
      const result = await fetcher(current.signal, ...args)
      data.value = result
      status.value = 'success'
      return result
    } catch (e) {
      const apiError = toApiError(e)
      if (apiError.kind === 'canceled') return null
      error.value = apiError
      status.value = 'error'
      return null
    } finally {
      if (controller === current) controller = null
    }
  }

  function retry() {
    if (lastArgs) return execute(...lastArgs)
    return Promise.resolve(null)
  }

  function abort() {
    controller?.abort()
    controller = null
  }
  onScopeDispose(abort)

  return {
    data,
    error,
    status,
    isLoading,
    execute,
    retry,
    abort,
  }
}
