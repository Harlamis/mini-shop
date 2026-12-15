import axios from 'axios'
import { API_BASE_URL, API_TIMEOUT_MS } from '../config/env'
import { toApiError } from './ApiError'

export const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
})
http.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
)
