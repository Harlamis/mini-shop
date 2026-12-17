<script setup lang="ts">
import UButton from '@nuxt/ui/components/Button.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { CartLineItem, useCartStore } from '@/entities/cart'
import { CartSummary } from '@/widgets/cart-summary'
import { RouteName } from '@/shared/config'

const cart = useCartStore()
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-highlighted">Кошик</h1>

      <UButton
        v-if="!cart.isEmpty"
        color="neutral"
        variant="ghost"
        icon="i-lucide-arrow-left"
        :to="{ name: RouteName.Catalog }"
      >
        Продовжити покупки
      </UButton>
    </div>

    <div
      v-if="cart.isEmpty"
      class="flex flex-col items-center gap-4 rounded-lg border border-default px-4 py-16 text-center"
    >
      <div class="flex size-20 items-center justify-center rounded-full bg-elevated">
        <UIcon name="i-lucide-shopping-cart" class="size-10 text-muted" />
      </div>

      <h2 class="text-xl font-semibold text-highlighted">Ваш кошик порожній</h2>

      <p class="max-w-sm text-muted">Додайте товари з каталогу, щоб оформити замовлення.</p>

      <UButton :to="{ name: RouteName.Catalog }" icon="i-lucide-arrow-right" trailing>
        Перейти до каталогу
      </UButton>
    </div>

    <div v-else class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div class="min-w-0 space-y-4">
        <CartLineItem
          v-for="line in cart.lines"
          :key="line.productId"
          :line="line"
          @update:quantity="cart.setQuantity(line.productId, $event)"
          @remove="cart.remove(line.productId)"
        />
      </div>

      <CartSummary />
    </div>
  </section>
</template>
