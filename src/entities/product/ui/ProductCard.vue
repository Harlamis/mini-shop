<script setup lang="ts">
import { RouterLink } from 'vue-router'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { RouteName } from '@/shared/config'
import type { ProductPreview } from '../model/types'
import PriceTag from './PriceTag.vue'

defineProps<{
  product: ProductPreview
}>()

const slots = defineSlots<{
  actions?: () => unknown
}>()
</script>

<template>
  <article
    class="relative flex h-full flex-col overflow-hidden rounded-lg border border-default bg-default"
  >
    <img
      :src="product.thumbnail"
      alt=""
      class="aspect-square w-full bg-elevated object-contain"
      loading="lazy"
    />

    <div class="flex flex-1 flex-col gap-2 p-4">
      <p v-if="product.brand" class="text-sm text-muted">{{ product.brand }}</p>

      <h3 class="break-words font-medium text-highlighted">
        <RouterLink
          :to="{ name: RouteName.ProductDetails, params: { id: product.id } }"
          class="after:absolute after:inset-0 hover:text-primary"
        >
          {{ product.title }}
        </RouterLink>
      </h3>

      <div class="flex items-center gap-1 text-sm text-muted">
        <UIcon name="i-lucide-star" class="size-4 text-primary" />
        <span class="sr-only">Рейтинг:</span>
        <span>{{ product.rating.toFixed(1) }}</span>
      </div>

      <div class="mt-auto flex flex-col items-start gap-2">
        <PriceTag
          :price="product.price"
          :final-price="product.finalPrice"
          :discount-percent="product.discountPercent"
        />

        <UBadge
          v-if="!product.inStock"
          color="neutral"
          variant="subtle"
          label="Немає в наявності"
        />
      </div>
    </div>

    <div v-if="slots.actions" class="relative z-10 flex items-center justify-end gap-2 px-4 pb-4">
      <slot name="actions" />
    </div>
  </article>
</template>
