import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { CartItemInput, CartLine } from './types'

export const useCartStore = defineStore(
  'cart',
  () => {
    const lines = ref<CartLine[]>([])

    const totalQuantity = computed(() =>
      lines.value.reduce((total, line) => total + line.quantity, 0),
    )

    const totalPrice = computed(
      () =>
        Math.round(
          lines.value.reduce((total, line) => total + line.price * line.quantity, 0) * 100,
        ) / 100,
    )

    const isEmpty = computed(() => lines.value.length === 0)

    function add(item: CartItemInput, qty = 1) {
      if (
        !Number.isFinite(qty) ||
        !Number.isFinite(item.maxQuantity) ||
        qty < 1 ||
        item.maxQuantity < 1
      ) {
        return
      }

      const existing = lines.value.find((line) => line.productId === item.productId)

      if (existing) {
        existing.quantity = Math.min(existing.quantity + Math.floor(qty), existing.maxQuantity)
        return
      }

      lines.value.push({
        ...item,
        maxQuantity: Math.floor(item.maxQuantity),
        quantity: Math.min(Math.floor(qty), Math.floor(item.maxQuantity)),
      })
    }

    function setQuantity(id: number, qty: number) {
      const line = lines.value.find((item) => item.productId === id)

      if (!line || !Number.isFinite(qty)) {
        return
      }

      line.quantity = Math.min(Math.max(1, Math.floor(qty)), line.maxQuantity)
    }

    function remove(id: number) {
      lines.value = lines.value.filter((line) => line.productId !== id)
    }

    function clear() {
      lines.value = []
    }

    return {
      lines,
      totalQuantity,
      totalPrice,
      isEmpty,
      add,
      setQuantity,
      remove,
      clear,
    }
  },
  {
    persist: {
      key: 'mini-shop:cart',
      pick: ['lines'],
    },
  },
)
