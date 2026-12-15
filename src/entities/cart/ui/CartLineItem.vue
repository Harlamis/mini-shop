<script setup lang="ts">
import { computed } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import { QuantityStepper } from '@/shared/ui'
import type { CartLine } from '../model/types'

const props = defineProps<{
  line: CartLine
}>()

const emit = defineEmits<{
  'update:quantity': [quantity: number]
  remove: []
}>()

const quantity = computed({
  get: () => props.line.quantity,
  set: (value: number) => emit('update:quantity', value),
})

const lineTotal = computed(() => props.line.price * props.line.quantity)

const priceFormatter = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'USD',
})
</script>

<template>
  <article
    class="flex flex-col gap-4 rounded-lg border border-default bg-default p-4 sm:flex-row sm:items-center"
  >
    <div class="flex min-w-0 flex-1 items-center gap-4">
      <img
        :src="line.thumbnail"
        :alt="line.title"
        class="size-20 shrink-0 rounded-md bg-elevated object-contain"
        loading="lazy"
      />

      <div class="min-w-0">
        <h3 class="break-words font-medium text-highlighted">
          {{ line.title }}
        </h3>

        <p class="mt-1 text-sm text-muted">{{ priceFormatter.format(line.price) }} / шт.</p>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3">
      <QuantityStepper v-model="quantity" :min="1" :max="line.maxQuantity" />

      <span class="font-semibold text-highlighted">
        {{ priceFormatter.format(lineTotal) }}
      </span>

      <UButton
        icon="i-lucide-trash-2"
        color="error"
        variant="ghost"
        type="button"
        :aria-label="`Видалити ${line.title} з кошика`"
        @click="emit('remove')"
      />
    </div>
  </article>
</template>
