import axios from 'axios'

export type ApiErrorKind = 'canceled' | 'timeout' | 'network' | 'http' | 'unknown'

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status: number | null
  constructor(kind: ApiErrorKind, message: string, status: number | null = null) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
  }
}
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (axios.isCancel(error)) return new ApiError('canceled', 'Запит скасовано')

  if (!axios.isAxiosError(error)) return new ApiError('unknown', 'Сталась невідома помилка')

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return new ApiError('timeout', 'Сервер не відповідає')
  }

  if (!error.response) return new ApiError('network', "Немає з'єднання з мережею")

  return new ApiError('http', messageByStatus(error.response.status), error.response.status)
}

function messageByStatus(status: number): string {
  switch (true) {
    case status == 404:
      return 'Не знайдено'
    case status >= 500:
      return 'Помилка сервера'
    default:
      return `Помилка запиту: ${status}`
  }
}
