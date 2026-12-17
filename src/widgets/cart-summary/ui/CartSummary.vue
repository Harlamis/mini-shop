<script setup lang="ts">
import UButton from '@nuxt/ui/components/Button.vue'
import { useCartStore } from '@/entities/cart'
import { formatPrice } from '@/shared/lib'
import { RouteName } from '@/shared/config'

const cart = useCartStore()
</script>

<template>
  <aside class="space-y-5 rounded-lg border border-default bg-default p-5">
    <h2 class="text-lg font-semibold text-highlighted">Ваше замовлення</h2>

    <dl class="space-y-3 text-sm">
      <div class="flex items-center justify-between gap-3">
        <dt class="text-muted">Кількість товарів</dt>
        <dd class="font-medium">{{ cart.totalQuantity }}</dd>
      </div>

      <div class="flex items-center justify-between gap-3">
        <dt class="text-muted">Вартість товарів</dt>
        <dd class="font-medium">
          {{ formatPrice(cart.totalPrice) }}
        </dd>
      </div>
    </dl>

    <div class="flex items-center justify-between gap-3 border-t border-default pt-4">
      <span class="font-semibold">Разом</span>

      <span class="text-xl font-bold text-highlighted">
        {{ formatPrice(cart.totalPrice) }}
      </span>
    </div>

    <UButton
      :to="{ name: RouteName.Checkout }"
      :disabled="cart.isEmpty"
      trailing-icon="i-lucide-arrow-right"
      size="lg"
      block
    >
      Оформити замовлення
    </UButton>
  </aside>
</template>
