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
      Р”Рѕ РјРѕС—С… Р·Р°РјРѕРІР»РµРЅСЊ
    </UButton>

    <div
      v-if="!order"
      class="flex flex-col items-center gap-4 rounded-lg border border-default px-4 py-16 text-center"
    >
      <div class="flex size-20 items-center justify-center rounded-full bg-elevated">
        <UIcon name="i-lucide-package-x" class="size-10 text-muted" />
      </div>

      <h1 class="text-xl font-semibold text-highlighted">
        Р—Р°РјРѕРІР»РµРЅРЅСЏ РЅРµ Р·РЅР°Р№РґРµРЅРѕ
      </h1>

      <p class="text-muted">
        РўР°РєРѕРіРѕ Р·Р°РјРѕРІР»РµРЅРЅСЏ РЅРµ С–СЃРЅСѓС” Р°Р±Рѕ Р№РѕРіРѕ Р±СѓР»Рѕ РІРёРґР°Р»РµРЅРѕ.
      </p>

      <UButton :to="{ name: RouteName.Orders }">
        РџРµСЂРµРіР»СЏРЅСѓС‚Рё Р·Р°РјРѕРІР»РµРЅРЅСЏ
      </UButton>
    </div>

    <template v-else>
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-highlighted">
            Р—Р°РјРѕРІР»РµРЅРЅСЏ #{{ order.id.slice(0, 8) }}
          </h1>

          <p class="mt-1 text-sm text-muted">
            {{ new Date(order.createdAt).toLocaleString('uk-UA') }}
          </p>
        </div>

        <UBadge :color="order.status === 'placed' ? 'success' : 'error'" variant="subtle" size="lg">
          {{ order.status === 'placed' ? 'РћС„РѕСЂРјР»РµРЅРѕ' : 'РЎРєР°СЃРѕРІР°РЅРѕ' }}
        </UBadge>
      </div>

      <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div class="min-w-0 space-y-6">
          <section class="space-y-4 rounded-lg border border-default p-5">
            <h2 class="text-lg font-semibold text-highlighted">РўРѕРІР°СЂРё</h2>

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
                    {{ line.quantity }} С€С‚. Г— {{ formatPrice(line.price) }}
                  </p>
                </div>

                <span class="font-semibold text-highlighted">
                  {{ formatPrice(line.price * line.quantity) }}
                </span>
              </li>
            </ul>
          </section>

          <section class="space-y-4 rounded-lg border border-default p-5">
            <h2 class="text-lg font-semibold text-highlighted">РљРѕРЅС‚Р°РєС‚РЅС– РґР°РЅС–</h2>

            <dl class="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt class="text-muted">РџР†Р‘</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.customer.fullName }}
                </dd>
              </div>

              <div>
                <dt class="text-muted">РўРµР»РµС„РѕРЅ</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.customer.phone }}
                </dd>
              </div>

              <div>
                <dt class="text-muted">Р•Р»РµРєС‚СЂРѕРЅРЅР° РїРѕС€С‚Р°</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.customer.email }}
                </dd>
              </div>
            </dl>
          </section>

          <section class="space-y-4 rounded-lg border border-default p-5">
            <h2 class="text-lg font-semibold text-highlighted">Р”РѕСЃС‚Р°РІРєР°</h2>

            <dl class="space-y-3 text-sm">
              <div>
                <dt class="text-muted">РЎРїРѕСЃС–Р± РґРѕСЃС‚Р°РІРєРё</dt>

                <dd class="mt-1 font-medium">
                  {{
                    order.delivery.method === 'courier'
                      ? "РљСѓСЂ'С”СЂСЃСЊРєР° РґРѕСЃС‚Р°РІРєР°"
                      : 'РЎР°РјРѕРІРёРІС–Р·'
                  }}
                </dd>
              </div>

              <div>
                <dt class="text-muted">РњС–СЃС‚Рѕ</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.delivery.city }}
                </dd>
              </div>

              <div v-if="order.delivery.address">
                <dt class="text-muted">РђРґСЂРµСЃР°</dt>

                <dd class="mt-1 break-words font-medium">
                  {{ order.delivery.address }}
                </dd>
              </div>

              <div v-if="order.comment">
                <dt class="text-muted">РљРѕРјРµРЅС‚Р°СЂ</dt>

                <dd class="mt-1 break-words whitespace-pre-wrap">
                  {{ order.comment }}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        <aside class="space-y-5 rounded-lg border border-default bg-default p-5">
          <h2 class="text-lg font-semibold text-highlighted">
            РџС–РґСЃСѓРјРѕРє Р·Р°РјРѕРІР»РµРЅРЅСЏ
          </h2>

          <dl class="space-y-3 text-sm">
            <div class="flex items-center justify-between gap-3">
              <dt class="text-muted">Р’Р°СЂС‚С–СЃС‚СЊ С‚РѕРІР°СЂС–РІ</dt>

              <dd>{{ formatPrice(order.total) }}</dd>
            </div>

            <div
              v-if="order.discountedTotal < order.total"
              class="flex items-center justify-between gap-3"
            >
              <dt class="text-muted">Р—РЅРёР¶РєР°</dt>

              <dd class="text-success">-{{ formatPrice(order.total - order.discountedTotal) }}</dd>
            </div>
          </dl>

          <div class="flex items-center justify-between gap-3 border-t border-default pt-4">
            <span class="font-semibold"> Р Р°Р·РѕРј </span>

            <span class="text-xl font-bold text-highlighted">
              {{ formatPrice(order.discountedTotal) }}
            </span>
          </div>

          <div class="flex flex-col items-start gap-3">
            <CancelOrderButton v-if="order.status === 'placed'" :order-id="order.id" />

            <p v-else class="text-sm text-error">Р¦Рµ Р·Р°РјРѕРІР»РµРЅРЅСЏ СЃРєР°СЃРѕРІР°РЅРѕ.</p>

            <DeleteOrderButton :order-id="order.id" @deleted="returnToOrders" />
          </div>
        </aside>
      </div>
    </template>
  </section>
</template>
