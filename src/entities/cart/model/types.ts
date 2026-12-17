export interface CartLine {
  productId: number
  title: string
  price: number
  thumbnail: string
  maxQuantity: number
  quantity: number
}

export type CartItemInput = Omit<CartLine, 'quantity'>
