<script setup lang="ts">
import { computed, watch } from 'vue'
import UPagination from '@nuxt/ui/components/Pagination.vue'
import { AsyncState } from '@/shared/ui'
import { ProductCard, useProductList, type ProductListParams } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { CategoryFilter } from '@/features/filter-by-category'
import { ProductSearch } from '@/features/search-products'
import { ProductSort, type SortValue } from '@/features/sort-products'
import { ToggleFavoriteButton } from '@/features/toggle-favorite'

const props = defineProps<{
  params: ProductListParams
}>()

const q = defineModel<string>('q', { default: '' })
const category = defineModel<string>('category')
const sort = defineModel<SortValue>('sort')
const page = defineModel<number>('page', { required: true })

const { data, status, error, retry } = useProductList(() => props.params)

const items = computed(() => data.value?.items ?? [])
const isEmpty = computed(() => items.value.length === 0)
const emptyText = computed(() =>
  props.params.q ? `За запитом «${props.params.q}» нічого не знайдено` : 'Товарів не знайдено',
)

// Keep current cards mounted while reloading, otherwise TransitionGroup has nothing to move
const isReloading = computed(() => status.value === 'loading' && !isEmpty.value)
const viewStatus = computed(() => (isReloading.value ? 'success' : status.value))

watch(data, (value) => {
  if (value && page.value > value.totalPages) page.value = value.totalPages
})

function onRetry() {
  void retry()
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <ProductSearch v-model="q" />
      <CategoryFilter v-model="category" />
      <ProductSort v-model="sort" />
    </div>

    <p v-if="status === 'success' && data" class="text-sm text-muted">
      Знайдено товарів: {{ data.total }}
    </p>

    <AsyncState
      :status="viewStatus"
      :error="error"
      :is-empty="isEmpty"
      :empty-text="emptyText"
      @retry="onRetry"
    >
      <template #loading>
        <div
          class="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          aria-hidden="true"
        >
          <div v-for="n in 8" :key="n" class="h-80 animate-pulse rounded-lg bg-elevated" />
        </div>
        <span class="sr-only">Завантаження…</span>
      </template>

      <TransitionGroup
        tag="ul"
        appear
        enter-active-class="transition duration-300 ease-out motion-reduce:transition-none"
        enter-from-class="translate-y-2 opacity-0"
        enter-to-class="translate-y-0 opacity-100"
        move-class="transition duration-300 ease-out motion-reduce:transition-none"
        leave-active-class="hidden"
        :aria-busy="isReloading"
        :class="[
          'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
          { 'opacity-60': isReloading },
        ]"
      >
        <li v-for="product in items" :key="product.id">
          <ProductCard :product="product">
            <template #actions>
              <ToggleFavoriteButton :product-id="product.id" :product-title="product.title" />
              <AddToCartButton :product="product" compact />
            </template>
          </ProductCard>
        </li>
      </TransitionGroup>
    </AsyncState>

    <nav
      v-if="data && data.totalPages > 1 && status !== 'error'"
      class="flex justify-center"
      aria-label="Пагінація"
    >
      <UPagination
        v-model:page="page"
        :total="data.total"
        :items-per-page="data.pageSize"
        show-edges
        :sibling-count="1"
      />
    </nav>
  </div>
</template>
