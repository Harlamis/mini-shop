<script setup lang="ts">
import UBadge from '@nuxt/ui/components/Badge.vue'
import { formatPrice } from '@/shared/lib'

defineProps<{
  price: number
  finalPrice: number
  discountPercent: number
}>()
</script>

<template>
  <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
    <span class="text-lg font-semibold text-highlighted">{{ formatPrice(finalPrice) }}</span>

    <template v-if="discountPercent > 0">
      <del class="text-sm text-muted">
        <span class="sr-only">Стара ціна: </span>
        {{ formatPrice(price) }}
      </del>

      <UBadge color="error" variant="subtle" :label="`-${discountPercent}%`" />
    </template>
  </div>
</template>
