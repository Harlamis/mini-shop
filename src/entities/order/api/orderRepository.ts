import { http } from '@/shared/api'
import type { OrderLine } from '../model/types'
import type { CreateOrderRequest, OrderResponseDto } from './types'

export const orderRepository = {
  async create(lines: OrderLine[], signal?: AbortSignal): Promise<OrderResponseDto> {
    const payload: CreateOrderRequest = {
      userId: 1,
      products: lines.map((line) => ({
        id: line.productId,
        quantity: line.quantity,
      })),
    }

    const { data } = await http.post<OrderResponseDto>('/carts/add', payload, { signal })

    return data
  },
}
