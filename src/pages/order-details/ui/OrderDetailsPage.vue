<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import UButton from '@nuxt/ui/components/Button.vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { useOrdersStore } from '@/entities/order'
import { CancelOrderButton, DeleteOrderButton } from '@/features/manage-order'
import { RouteName } from '@/shared/config'
import { formatPrice } from '@/shared/lib'

const props = defineProps<{
  orderId: string
}>()

const router = useRouter()
const ordersStore = useOrdersStore()

const order = computed(() => ordersStore.byId(props.orderId))

async function returnToOrders() {
  await router.replace({ name: RouteName.Orders })
}
</script>

<template>
  <section class="space-y-6">
    <UButton
      :to="{ name: RouteName.Orders }"
      color="neutral"
      variant="ghost"
      icon="i-lucide-arrow-left"
    >
      До моїх замовлень
    </UButton>

    <div
      v-if="!order"
      class="flex flex-col items-center gap-4 rounded-lg border border-default px-4 py-16 text-center"
    >
      <div class="flex size-20 items-center justify-center rounded-full bg-elevated">
        <UIcon name="i-lucide-package-x" class="size-10 text-muted" />
      </div>

      <h1 class="text-xl font-semibold text-highlighted">Замовлення не знайдено</h1>

      <p class="text-muted">Такого замовлення не існує або його було видалено.</p>

      <UButton :to="{ name: RouteName.Orders }"> Переглянути замовлення </UButton>
    </div>

    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-highlighted">
            Замовлення #{{ order.id.slice(0, 8) }}
          </h1>

          <p class="mt-1 text-sm text-muted">
            {{ new Date(order.createdAt).toLocaleString('uk-UA') }}
          </p>
        </div>

        <UBadge :color="order.status === 'placed' ? 'success' : 'error'" variant="subtle" size="lg">
          {{ order.status === 'placed' ? 'Оформлено' : 'Скасовано' }}
        </UBadge>
      </div>

      <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div class="min-w-0 space-y-6">
          <section class="space-y-4 rounded-lg border border-default p-5">
            <h2 class="text-lg font-semibold text-highlighted">Товари</h2>

            <ul class="divide-y divide-default">
              <li
                v-for="line in order.lines"
                :key="line.productId"
                class="flex flex-wrap items-center gap-4 py-4"
              >
                <img
                  :src="line.thumbnail"
                  :alt="line.title"
                  class="size-16 shrink-0 rounded-md bg-elevated object-contain"
                  loading="lazy"
                />

                <div class="min-w-0 flex-1">
                  <h3 class="break-words font-medium">
                    {{ line.title }}
                  </h3>

                  <p class="mt-1 text-sm text-muted">
                    {{ line.quantity }} шт. × {{ formatPrice(line.price) }}
                  </p>
                </div>

                <span class="font-semibold text-highlighted">
                  {{ formatPrice(line.price * line.quantity) }}
                </span>
              </li>
            </ul>
          </section>

          <section class="space-y-4 rounded-lg border border-default p-5">
            <h2 class="text-lg font-semibold text-highlighted">Контактні дані</h2>

            <dl class="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt class="text-muted">ПІБ</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.customer.fullName }}
                </dd>
              </div>

              <div>
                <dt class="text-muted">Телефон</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.customer.phone }}
                </dd>
              </div>

              <div>
                <dt class="text-muted">Електронна пошта</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.customer.email }}
                </dd>
              </div>
            </dl>
          </section>

          <section class="space-y-4 rounded-lg border border-default p-5">
            <h2 class="text-lg font-semibold text-highlighted">Доставка</h2>

            <dl class="space-y-3 text-sm">
              <div>
                <dt class="text-muted">Спосіб доставки</dt>

                <dd class="mt-1 font-medium">
                  {{ order.delivery.method === 'courier' ? "Кур'єрська доставка" : 'Самовивіз' }}
                </dd>
              </div>

              <div>
                <dt class="text-muted">Місто</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.delivery.city }}
                </dd>
              </div>

              <div v-if="order.delivery.address">
                <dt class="text-muted">Адреса</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.delivery.address }}
                </dd>
              </div>

              <div v-if="order.comment">
                <dt class="text-muted">Коментар</dt>

                <dd class="mt-1 break-words whitespace-pre-wrap">
                  {{ order.comment }}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <aside class="space-y-5 rounded-lg border border-default bg-default p-5">
          <h2 class="text-lg font-semibold text-highlighted">Підсумок замовлення</h2>

          <dl class="space-y-3 text-sm">
            <div class="flex items-center justify-between gap-3">
              <dt class="text-muted">Вартість товарів</dt>

              <dd>{{ formatPrice(order.total) }}</dd>
            </div>

            <div
              v-if="order.discountedTotal < order.total"
              class="flex items-center justify-between gap-3"
            >
              <dt class="text-muted">Знижка</dt>

              <dd class="text-success">-{{ formatPrice(order.total - order.discountedTotal) }}</dd>
            </div>
          </dl>

          <div class="flex items-center justify-between gap-3 border-t border-default pt-4">
            <span class="font-semibold"> Разом </span>

            <span class="text-xl font-bold text-highlighted">
              {{ formatPrice(order.discountedTotal) }}
            </span>
          </div>

          <div class="flex flex-col items-start gap-3">
            <CancelOrderButton v-if="order.status === 'placed'" :order-id="order.id" />

            <p v-else class="text-sm text-error">Це замовлення скасовано.</p>

            <DeleteOrderButton :order-id="order.id" @deleted="returnToOrders" />
          </div>
        </aside>
      </div>
    </template>
  </section>
</template>
