export interface CreateOrderRequest {
  userId: number
  products: {
    id: number
    quantity: number
  }[]
}

export interface OrderProductDto {
  id: number
  title: string
  price: number
  quantity: number
  total: number
  discountPercentage: number
  discountedTotal: number
  thumbnail: string
}

export interface OrderResponseDto {
  id: number
  products: OrderProductDto[]
  total: number
  discountedTotal: number
  totalProducts: number
  totalQuantity: number
}
