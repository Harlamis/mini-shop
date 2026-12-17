export type OrderStatus = 'placed' | 'cancelled'

export interface OrderLine {
  productId: number
  title: string
  price: number
  quantity: number
  thumbnail: string
}

export interface Order {
  id: string
  remoteCartId: number
  createdAt: string
  status: OrderStatus
  customer: {
    fullName: string
    email: string
    phone: string
  }
  delivery: {
    city: string
    address: string
    method: 'courier' | 'pickup'
  }
  comment: string
  lines: OrderLine[]
  total: number
  discountedTotal: number
}

export type OrderDetails = Pick<Order, 'customer' | 'delivery' | 'comment'>
