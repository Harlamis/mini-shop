<script setup lang="ts">
import { ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import UButton from '@nuxt/ui/components/Button.vue'
import UModal from '@nuxt/ui/components/Modal.vue'
import { CheckoutForm } from '@/features/checkout'
import { useCartStore } from '@/entities/cart'
import { formatPrice } from '@/shared/lib'
import { RouteName } from '@/shared/config'

const cart = useCartStore()

const checkoutForm = ref<InstanceType<typeof CheckoutForm> | null>(null)

const leaveDialogOpen = ref(false)

let resolveLeave: ((allowed: boolean) => void) | undefined

function confirmLeave(allowed: boolean) {
  leaveDialogOpen.value = false

  resolveLeave?.(allowed)
  resolveLeave = undefined
}

onBeforeRouteLeave(() => {
  if (!checkoutForm.value?.isDirty || checkoutForm.value.submitted) {
    confirmLeave(false)
    return true
  }

  resolveLeave?.(false)

  return new Promise<boolean>((resolve) => {
    resolveLeave = resolve
    leaveDialogOpen.value = true
  })
})
</script>

<template>
  <section class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <h1 class="text-2xl font-bold text-highlighted">Оформлення замовлення</h1>

      <UButton
        :to="{ name: RouteName.Cart }"
        color="neutral"
        variant="ghost"
        icon="i-lucide-arrow-left"
      >
        Повернутися до кошика
      </UButton>
    </div>

    <div class="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div class="min-w-0">
        <CheckoutForm ref="checkoutForm" />
      </div>

      <aside class="space-y-5 rounded-lg border border-default bg-default p-5">
        <h2 class="text-lg font-semibold text-highlighted">Ваше замовлення</h2>

        <ul class="space-y-4">
          <li v-for="line in cart.lines" :key="line.productId" class="flex items-center gap-3">
            <img
              :src="line.thumbnail"
              :alt="line.title"
              class="size-12 shrink-0 rounded-md bg-elevated object-contain"
              loading="lazy"
            />

            <div class="min-w-0 flex-1">
              <p class="break-words text-sm font-medium">
                {{ line.title }}
              </p>

              <p class="mt-1 text-xs text-muted">{{ line.quantity }} шт.</p>
            </div>

            <span class="shrink-0 text-sm font-medium">
              {{ formatPrice(line.price * line.quantity) }}
            </span>
          </li>
        </ul>

        <dl class="space-y-3 border-t border-default pt-4 text-sm">
          <div class="flex items-center justify-between gap-3">
            <dt class="text-muted">Кількість товарів</dt>

            <dd class="font-medium">
              {{ cart.totalQuantity }}
            </dd>
          </div>
        </dl>

        <div class="flex items-center justify-between gap-3 border-t border-default pt-4">
          <span class="font-semibold"> Разом </span>

          <span class="text-xl font-bold text-highlighted">
            {{ formatPrice(cart.totalPrice) }}
          </span>
        </div>
      </aside>
    </div>

    <UModal
      :open="leaveDialogOpen"
      :dismissible="false"
      :close="false"
      title="Залишити оформлення замовлення?"
      description="Введені дані не буде збережено. Ви впевнені, що хочете залишити сторінку?"
      :ui="{ footer: 'flex-wrap justify-end' }"
    >
      <template #footer>
        <UButton color="neutral" variant="outline" @click="confirmLeave(false)">
          Залишитися
        </UButton>

        <UButton color="error" @click="confirmLeave(true)"> Вийти </UButton>
      </template>
    </UModal>
  </section>
</template>
