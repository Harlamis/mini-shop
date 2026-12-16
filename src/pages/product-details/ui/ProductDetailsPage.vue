<script setup lang="ts">
import { useProduct } from '@/entities/product'
import AsyncState from '@/shared/ui/AsyncState.vue'
import UAlert from '@nuxt/ui/components/Alert.vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { formatPrice } from '@/shared/lib/formatPrice.ts'
const props = defineProps<{ id: number }>()
const { data: product, status, error, retry } = useProduct(() => props.id)
</script>
<template>
  <AsyncState :status="status" :error="error" :retry="retry">
    <template #error="{ error, retry }">
      <div
        v-if="error?.kind === 'http' && error.status === 404"
        class="flex flex-col items-center gap-3 py-16 text-center"
      >
        <UIcon name="i-lucide-package-x" class="size-10 text-muted" />
        <p class="text-lg font-semibold">Товар не знайдено</p>
        <UButton to="/products" variant="outline">До каталогу</UButton>
      </div>
      <div v-else class="flex flex-col items-center gap-3 py-12 text-center">
        <UAlert color="error" variant="subtle" title="" class="max-w-md">
          {{ error?.message }}
        </UAlert>
        <UButton icon="i-lucide-rotate-ccw" variant="outline" @click="retry"
          >Спробувати ще раз</UButton
        >
      </div>
    </template>

    <article v-if="status === 'success' && product" class="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <ProductGallery />

      <div class="flex flex-col gap-4">
        <div>
          <p v-if="product.brand" class="text-sm text-muted">{{ product.brand }}</p>
          <h1 class="text-2xl font-bold">{{ product.title }}</h1>
        </div>
        <RatingStars />
        <div class="flex items-baseline gap-3">
          <span class="text-2xl font-bold">{{ formatPrice(product.finalPrice) }}</span>
          <span v-if="product.discountPercent" class="text-muted line-through">{{
            formatPrice(product.price)
          }}</span>
          <UBadge v-if="product.discountPercent" color="error" variant="subtle"
            >−{{ product.discountPercent }}%</UBadge
          >
        </div>
        <UBadge
          :color="product.inStock ? 'success' : 'neutral'"
          variant="subtle"
          class="self-start"
          >{{ product.inStock ? `В наявності: ${product.stock}` : 'Немає в наявності' }}</UBadge
        >
        <p class="leading-relaxed">{{ product.description ?? 'Опис відсутній' }}</p>
        <div class="flex flex-wrap gap-2">
          <UButton :disabled="!product.inStock" icon="i-lucide-shopping-cart" size="lg"
            >В кошик</UButton
          >
          <UButton icon="i-lucide-heart" size="lg" variant="outline">В обране</UButton>
        </div>
      </div>
    </article>

    <!-- місце для відгуків -->

    <!-- подібні товари -->
    <RelatedProducts />
  </AsyncState>
</template>
