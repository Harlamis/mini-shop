import type { Order, OrderDetails } from '../model/types'
import type { OrderResponseDto } from './dto'

export function mapOrderResponse(response: OrderResponseDto, details: OrderDetails): Order {
  return {
    id: crypto.randomUUID(),
    remoteCartId: response.id,
    createdAt: new Date().toISOString(),
    status: 'placed',
    customer: { ...details.customer },
    delivery: { ...details.delivery },
    comment: details.comment,
    lines: response.products.map((product) => ({
      productId: product.id,
      title: product.title,
      price: product.price,
      quantity: product.quantity,
      thumbnail: product.thumbnail,
    })),
    total: response.total,
    discountedTotal: response.discountedTotal,
  }
}
