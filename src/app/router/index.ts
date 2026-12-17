import { RouteName } from '@/shared/config'
import { useCartStore } from '@/entities/cart'
import { createRouter, createWebHistory } from 'vue-router'
import { pinia } from '../providers/pinia'

export const router = createRouter({
  routes: [
    {
      path: '/',
      redirect: { name: RouteName.Catalog },
    },
    {
      path: '/products',
      name: RouteName.Catalog,
      component: () => import('@/pages/catalog').then((m) => m.CatalogPage),
      meta: {
        title: 'Каталог',
      },
    },
    {
      path: '/products/:id(\\d+)',
      props: (route) => ({ id: Number(route.params.id) }),
      name: RouteName.ProductDetails,
      component: () => import('@/pages/product-details').then((m) => m.ProductDetailsPage),
      meta: {
        title: 'Деталі продукту',
      },
    },
    {
      path: '/favorites',
      name: RouteName.Favorites,
      component: () => import('@/pages/favorites').then((m) => m.FavoritesPage),
      meta: {
        title: 'Обране',
      },
    },
    {
      path: '/cart',
      name: RouteName.Cart,
      component: () => import('@/pages/cart').then((m) => m.CartPage),
      meta: {
        title: 'Кошик',
      },
    },
    {
      path: '/checkout',
      name: RouteName.Checkout,
      component: () => import('@/pages/checkout').then((m) => m.CheckoutPage),
      meta: {
        title: 'Оформлення замовлення',
        requiresNonEmptyCart: true,
      },
    },
    {
      path: '/orders',
      name: RouteName.Orders,
      component: () => import('@/pages/orders').then((m) => m.OrdersPage),
      meta: {
        title: 'Мої замовлення',
      },
    },
    {
      path: '/orders/:orderId',
      name: RouteName.OrderDetails,
      component: () => import('@/pages/order-details').then((m) => m.OrderDetailsPage),
      props: true,
      meta: {
        title: 'Деталі замовлення',
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: RouteName.NotFound,
      component: () => import('@/pages/not-found').then((m) => m.NotFoundPage),
      meta: {
        title: 'Сторінку не знайдено',
      },
    },
  ],
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, from, savedPos) => savedPos ?? { top: 0 },
})

router.beforeEach((to) => {
  if (to.meta.requiresNonEmptyCart) {
    const cart = useCartStore(pinia)

    if (cart.isEmpty) {
      return { name: RouteName.Cart }
    }
  }

  return true
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} - Mini Shop` : 'Mini Shop'
})
