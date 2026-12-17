import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useFavoritesStore = defineStore(
  'favorites',
  () => {
    const ids = ref<number[]>([])

    const count = computed(() => ids.value.length)

    function has(id: number) {
      return ids.value.includes(id)
    }

    function remove(id: number) {
      ids.value = ids.value.filter((item) => item !== id)
    }

    function toggle(id: number) {
      if (has(id)) {
        remove(id)
        return
      }

      ids.value.push(id)
    }

    return { ids, count, has, toggle, remove }
  },
  {
    persist: {
      key: 'mini-shop:favorites',
      pick: ['ids'],
    },
  },
)
