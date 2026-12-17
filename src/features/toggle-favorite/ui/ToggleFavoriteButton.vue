<script setup lang="ts">
import { computed } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import { useFavoritesStore } from '@/entities/favorite'

const props = defineProps<{
  productId: number
  productTitle: string
}>()

const favoritesStore = useFavoritesStore()

const isFavorite = computed(() => favoritesStore.has(props.productId))
</script>

<template>
  <UButton
    type="button"
    icon="i-lucide-heart"
    variant="ghost"
    :color="isFavorite ? 'error' : 'neutral'"
    :ui="{ leadingIcon: isFavorite ? '[&_*]:fill-current' : '' }"
    :aria-pressed="isFavorite"
    :aria-label="`Обране: ${productTitle}`"
    @click="favoritesStore.toggle(productId)"
  />
</template>
