import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from '@nuxt/ui/composables'
import { useCartStore } from '@/entities/cart'
import { orderRepository, useOrdersStore } from '@/entities/order'
import type { Order, OrderDetails, OrderLine } from '@/entities/order'
import { useRequest } from '@/shared/lib'
import { RouteName } from '@/shared/config'
import type { CheckoutValues } from './checkoutSchema'

export function useCheckout() {
  const cart = useCartStore()
  const orders = useOrdersStore()
  const router = useRouter()
  const toast = useToast()

  const submitted = ref(false)

  const request = useRequest((signal: AbortSignal, lines: OrderLine[], details: OrderDetails) =>
    orderRepository.create(lines, details, signal),
  )

  async function completeOrder(order: Order) {
    orders.add(order)

    submitted.value = true

    cart.clear()

    toast.add({
      title: 'Замовлення оформлено',
      description: 'Дякуємо за покупку!',
      color: 'success',
      icon: 'i-lucide-check-circle',
    })

    await router.push({
      name: RouteName.OrderDetails,
      params: {
        orderId: order.id,
      },
    })
  }

  async function submit(values: CheckoutValues) {
    if (request.isLoading.value || submitted.value) {
      return
    }

    if (cart.isEmpty) {
      toast.add({
        title: 'Ваш кошик порожній',
        color: 'warning',
      })

      return
    }

    const lines: OrderLine[] = cart.lines.map((line) => ({
      productId: line.productId,
      title: line.title,
      price: line.price,
      quantity: line.quantity,
      thumbnail: line.thumbnail,
    }))

    const details: OrderDetails = {
      customer: {
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
      },
      delivery: {
        city: values.city,
        address: values.address,
        method: values.method,
      },
      comment: values.comment,
    }

    const order = await request.execute(lines, details)

    if (order) {
      await completeOrder(order)
    }
  }

  async function retry() {
    if (
      request.isLoading.value ||
      submitted.value ||
      cart.isEmpty ||
      request.status.value !== 'error'
    ) {
      return
    }

    const order = await request.retry()

    if (order) {
      await completeOrder(order)
    }
  }

  return {
    status: request.status,
    error: request.error,
    isLoading: request.isLoading,
    submitted,
    submit,
    retry,
  }
}
