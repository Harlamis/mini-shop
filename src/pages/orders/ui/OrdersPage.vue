<script setup lang="ts">
import UButton from '@nuxt/ui/components/Button.vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { useOrdersStore } from '@/entities/order'
import { CancelOrderButton, DeleteOrderButton } from '@/features/manage-order'
import { RouteName } from '@/shared/config'
import { formatPrice } from '@/shared/lib'

const ordersStore = useOrdersStore()
</script>

<template>
  <section class="space-y-6">
    <h1 class="text-2xl font-bold text-highlighted">Мої замовлення</h1>

    <div
      v-if="ordersStore.orders.length === 0"
      class="flex flex-col items-center gap-4 rounded-lg border border-default px-4 py-16 text-center"
    >
      <div class="flex size-20 items-center justify-center rounded-full bg-elevated">
        <UIcon name="i-lucide-package" class="size-10 text-muted" />
      </div>

      <h2 class="text-xl font-semibold text-highlighted">У вас ще немає замовлень</h2>

      <p class="max-w-sm text-muted">Перейдіть до каталогу, щоб оформити своє перше замовлення.</p>

      <UButton :to="{ name: RouteName.Catalog }" icon="i-lucide-arrow-right" trailing>
        Перейти до каталогу
      </UButton>
    </div>

    <ul v-else class="space-y-4">
      <li
        v-for="order in ordersStore.orders"
        :key="order.id"
        class="space-y-4 rounded-lg border border-default bg-default p-4 sm:p-5"
      >
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="font-semibold text-highlighted">Замовлення #{{ order.id.slice(0, 8) }}</h2>

            <p class="mt-1 text-sm text-muted">
              {{ new Date(order.createdAt).toLocaleString('uk-UA') }}
            </p>
          </div>

          <UBadge :color="order.status === 'placed' ? 'success' : 'error'" variant="subtle">
            {{ order.status === 'placed' ? 'Оформлено' : 'Скасовано' }}
          </UBadge>
        </div>

        <div class="flex flex-wrap gap-2">
          <img
            v-for="line in order.lines.slice(0, 4)"
            :key="line.productId"
            :src="line.thumbnail"
            :alt="line.title"
            class="size-16 rounded-md bg-elevated object-contain"
            loading="lazy"
          />
        </div>

        <div class="flex flex-wrap items-center justify-between gap-4 border-t border-default pt-4">
          <div>
            <p class="text-sm text-muted">Сума замовлення</p>

            <p class="text-lg font-semibold text-highlighted">
              {{ formatPrice(order.discountedTotal) }}
            </p>
          </div>

          <div class="flex flex-wrap gap-2">
            <CancelOrderButton v-if="order.status === 'placed'" :order-id="order.id" />

            <DeleteOrderButton :order-id="order.id" />

            <UButton
              :to="{
                name: RouteName.OrderDetails,
                params: { orderId: order.id },
              }"
              trailing-icon="i-lucide-arrow-right"
            >
              Детальніше
            </UButton>
          </div>
        </div>
      </li>
    </ul>
  </section>
</template>
