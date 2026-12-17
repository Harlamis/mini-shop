import { defineStore } from 'pinia'
import type { MyReview, ReviewInput, ReviewPatch } from './types'
import { ref } from 'vue'

export const useReviewsStore = defineStore(
  'reviews',
  () => {
    const reviews = ref<MyReview[]>([])

    function byProduct(productId: number) {
      return reviews.value.filter((r) => r.productId === productId)
    }

    function add(input: ReviewInput): MyReview {
      const newReview: MyReview = {
        ...input,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: null,
      }
      reviews.value.push(newReview)
      return newReview
    }

    function update(id: string, patch: ReviewPatch) {
      const review = reviews.value.find((r) => r.id === id)
      if (!review) return
      Object.assign(review, patch, { updatedAt: new Date().toISOString() })
    }

    function remove(id: string) {
      if (reviews.value.find((r) => r.id === id)) {
        reviews.value = reviews.value.filter((r) => r.id !== id)
      }
    }

    return {
      reviews,
      byProduct,
      add,
      update,
      remove,
    }
  },
  {
    persist: {
      key: 'mini-shop:reviews',
      pick: ['reviews'],
    },
  },
)
