import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Order } from './types'

export const useOrdersStore = defineStore(
  'orders',
  () => {
    const orders = ref<Order[]>([])

    function byId(id: string): Order | undefined {
      return orders.value.find((order) => order.id === id)
    }

    function add(order: Order) {
      if (byId(order.id)) {
        return
      }

      orders.value.unshift(order)
    }

    function cancel(id: string) {
      const order = byId(id)

      if (order) {
        order.status = 'cancelled'
      }
    }

    function remove(id: string) {
      orders.value = orders.value.filter((order) => order.id !== id)
    }

    return {
      orders,
      byId,
      add,
      cancel,
      remove,
    }
  },
  {
    persist: {
      key: 'mini-shop:orders',
      pick: ['orders'],
    },
  },
)
