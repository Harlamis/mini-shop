export const RouteName = {
  Catalog: 'catalog',
  ProductDetails: 'product-details',
  Favorites: 'favorites',
  Cart: 'cart',
  Checkout: 'checkout',
  Orders: 'orders',
  OrderDetails: 'order-details',
  NotFound: 'not-found',
} as const

export type RouteName = (typeof RouteName)[keyof typeof RouteName]
