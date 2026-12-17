<script setup lang="ts">
import { computed, ref } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import UModal from '@nuxt/ui/components/Modal.vue'
import { useFavoritesStore } from '@/entities/favorite'
import { ProductCard, productRepository } from '@/entities/product'
import { AddToCartButton } from '@/features/add-to-cart'
import { ToggleFavoriteButton } from '@/features/toggle-favorite'
import { ApiError, toApiError } from '@/shared/api'
import { RouteName } from '@/shared/config'
import { useRequest } from '@/shared/lib'
import { AsyncState } from '@/shared/ui'

const favoritesStore = useFavoritesStore()
const isClearOpen = ref(false)

const { data, status, error, execute } = useRequest(async (signal, ids: number[]) => {
  const results = await Promise.allSettled(ids.map((id) => productRepository.getById(id, signal)))

  if (signal.aborted) throw new ApiError('canceled', 'Запит скасовано')

  const products = results.flatMap((result) =>
    result.status === 'fulfilled' ? [result.value] : [],
  )

  if (products.length === 0) {
    const failure = results
      .flatMap((result) => (result.status === 'rejected' ? [toApiError(result.reason)] : []))
      .find((reason) => reason.status !== 404)

    if (failure) throw failure
  }

  return products
})

const products = computed(() => (data.value ?? []).filter(({ id }) => favoritesStore.has(id)))

function load() {
  void execute([...favoritesStore.ids])
}

function clearFavorites() {
  isClearOpen.value = false
  favoritesStore.ids.slice().forEach(favoritesStore.remove)
  load()
}

load()
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-highlighted">Обране</h1>

      <UModal
        v-if="favoritesStore.count > 0"
        v-model:open="isClearOpen"
        title="Очистити обране?"
        description="Усі товари буде прибрано з обраного. Цю дію неможливо скасувати."
        :ui="{ footer: 'flex-wrap justify-end' }"
      >
        <UButton color="error" variant="ghost" icon="i-lucide-trash-2">Очистити все</UButton>

        <template #footer>
          <UButton color="neutral" variant="outline" @click="isClearOpen = false">Назад</UButton>
          <UButton color="error" icon="i-lucide-trash-2" @click="clearFavorites">Очистити</UButton>
        </template>
      </UModal>
    </div>

    <AsyncState :status="status" :error="error" :is-empty="products.length === 0" @retry="load">
      <template #empty>
        <UIcon name="i-lucide-heart" class="size-10" />
        <h2 class="text-xl font-semibold text-highlighted">В обраному поки порожньо</h2>
        <p class="max-w-sm">Натисніть на серце біля товару, щоб зберегти його тут.</p>
        <UButton :to="{ name: RouteName.Catalog }" icon="i-lucide-arrow-right" trailing>
          Перейти до каталогу
        </UButton>
      </template>

      <ul class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="product in products" :key="product.id">
          <ProductCard :product="product">
            <template #actions>
              <ToggleFavoriteButton :product-id="product.id" :product-title="product.title" />
              <AddToCartButton :product="product" compact />
            </template>
          </ProductCard>
        </li>
      </ul>
    </AsyncState>
  </section>
</template>
