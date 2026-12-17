<script setup lang="ts">
import { computed } from 'vue'
import { AsyncState } from '@/shared/ui'
import { ProductCard, useProductList } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'

const props = defineProps<{
  excludeId: number
  category: string
}>()

const { data, status, error, retry } = useProductList(() => ({
  page: 1,
  pageSize: 5,
  category: props.category,
}))

const filtered = computed(() =>
  (data.value?.items ?? []).filter((product) => product.id !== props.excludeId).slice(0, 4),
)
</script>

<template>
  <section class="mt-10">
    <h2 class="mb-4 text-xl font-semibold">Схожі товари</h2>

    <AsyncState :status="status" :error="error" :is-empty="filtered.length === 0" @retry="retry">
      <ul class="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <li v-for="item in filtered" :key="item.id">
          <ProductCard :product="item">
            <template #actions>
              <AddToCartButton :product="item" compact />
            </template>
          </ProductCard>
        </li>
      </ul>
    </AsyncState>
  </section>
</template>
