import axios from 'axios'

export type ApiErrorKind = 'canceled' | 'timeout' | 'network' | 'http' | 'unknown'

export class ApiError extends Error {
  readonly kind: ApiErrorKind
  readonly status: number | null
  constructor(kind: ApiErrorKind, status: number | null = null, message: string) {
    super(message)
    this.name = 'ApiError'
    this.kind = kind
    this.status = status
  }
}
export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error

  if (axios.isCancel(error)) return new ApiError('canceled', null, 'Запит скасовано')

  if (!axios.isAxiosError(error)) return new ApiError('unknown', null, 'Сталась невідома помилка')

  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return new ApiError('timeout', null, 'Сервер не відповідає')
  }

  if (!error.response) return new ApiError('network', null, "Немає з'єднання з мережею")

  return new ApiError('http', error.response.status, messageByStatus(error.response.status))
}

function messageByStatus(status: number | undefined): string {
  if (!status) return 'Статус код відсутній'
  switch (true) {
    case status == 404:
      return 'Не знайдено'
    case status >= 500:
      return 'Помилка сервера'
    default:
      return `Помилка запиту: ${status}`
  }
}
