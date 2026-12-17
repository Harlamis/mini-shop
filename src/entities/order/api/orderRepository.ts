import { http } from '@/shared/api'
import type { Order, OrderDetails, OrderLine } from '../model/types'
import type { CreateOrderRequest, OrderResponseDto } from './dto'
import { mapOrderResponse } from './mappers'

export const orderRepository = {
  async create(lines: OrderLine[], details: OrderDetails, signal?: AbortSignal): Promise<Order> {
    const payload: CreateOrderRequest = {
      userId: 1,
      products: lines.map((line) => ({
        id: line.productId,
        quantity: line.quantity,
      })),
    }

    const { data } = await http.post<OrderResponseDto>('/carts/add', payload, { signal })

    return mapOrderResponse(data, details)
  },
}
