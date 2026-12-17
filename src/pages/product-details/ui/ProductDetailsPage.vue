<script setup lang="ts">
import { useProduct } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { ToggleFavoriteButton } from '@/features/toggle-favorite'
import { AsyncState, RatingStars } from '@/shared/ui'
import { RouteName } from '@/shared/config'
import UAlert from '@nuxt/ui/components/Alert.vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { formatPrice } from '@/shared/lib'
import ProductGallery from './ProductGallery.vue'
import ProductReviews from './ProductReviews.vue'
import RelatedProducts from './RelatedProducts.vue'

const props = defineProps<{ id: number }>()

const { data: product, status, error, retry } = useProduct(() => props.id)
</script>

<template>
  <AsyncState :status="status" :error="error" @retry="retry">
    <template #error="{ error, retry }">
      <div
        v-if="error?.kind === 'http' && error.status === 404"
        class="flex flex-col items-center gap-3 py-16 text-center"
      >
        <UIcon name="i-lucide-package-x" class="size-10 text-muted" />
        <p class="text-lg font-semibold">Товар не знайдено</p>

        <UButton :to="{ name: RouteName.Catalog }" variant="outline"> До каталогу </UButton>
      </div>

      <div v-else class="flex flex-col items-center gap-3 py-12 text-center">
        <UAlert color="error" variant="subtle" :title="error?.message" class="max-w-md" />

        <UButton icon="i-lucide-rotate-ccw" variant="outline" @click="retry">
          Спробувати ще раз
        </UButton>
      </div>
    </template>

    <article v-if="status === 'success' && product" class="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <ProductGallery :images="product.images" :alt="product.title" />

      <div class="flex flex-col gap-4">
        <div>
          <p v-if="product.brand" class="text-sm text-muted">
            {{ product.brand }}
          </p>

          <h1 class="text-2xl font-bold">{{ product.title }}</h1>
        </div>

        <RatingStars :value="product.rating" readonly />

        <div class="flex items-baseline gap-3">
          <span class="text-2xl font-bold">
            {{ formatPrice(product.finalPrice) }}
          </span>

          <span v-if="product.discountPercent" class="text-muted line-through">
            {{ formatPrice(product.price) }}
          </span>

          <UBadge v-if="product.discountPercent" color="error" variant="subtle">
            −{{ product.discountPercent }}%
          </UBadge>
        </div>

        <UBadge
          :color="product.inStock ? 'success' : 'neutral'"
          variant="subtle"
          class="self-start"
        >
          {{ product.inStock ? `В наявності: ${product.stock}` : 'Немає в наявності' }}
        </UBadge>

        <p class="leading-relaxed">
          {{ product.description ?? 'Опис відсутній' }}
        </p>

        <div class="flex flex-wrap gap-2">
          <AddToCartButton :product="product" />

          <ToggleFavoriteButton :product-id="product.id" :product-title="product.title" />
        </div>
      </div>
    </article>

    <ProductReviews
      v-if="status === 'success' && product"
      :product-id="product.id"
      :api-reviews="product.reviews"
    />

    <RelatedProducts
      v-if="status === 'success' && product"
      :category="product.categorySlug"
      :exclude-id="product.id"
    />
  </AsyncState>
</template>
