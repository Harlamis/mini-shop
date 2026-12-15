<script setup lang="ts">
import UButton from '@nuxt/ui/components/Button.vue'

const quantity = defineModel<number>({ required: true })

const props = withDefaults(
  defineProps<{
    min?: number
    max?: number
    disabled?: boolean
  }>(),
  {
    min: 1,
    max: Infinity,
    disabled: false,
  },
)

function decrement() {
  if (!props.disabled && quantity.value > props.min) {
    quantity.value = Math.max(props.min, quantity.value - 1)
  }
}

function increment() {
  if (!props.disabled && quantity.value < props.max) {
    quantity.value = Math.min(props.max, quantity.value + 1)
  }
}
</script>

<template>
  <div
    class="inline-flex items-center gap-2 rounded-md border border-default p-1"
    role="group"
    aria-label="Кількість товару"
  >
    <UButton
      type="button"
      icon="i-lucide-minus"
      color="neutral"
      variant="ghost"
      size="sm"
      aria-label="Зменшити кількість"
      :disabled="disabled || quantity <= min"
      @click="decrement"
    />

    <span class="min-w-8 text-center text-sm font-medium tabular-nums" aria-live="polite">
      {{ quantity }}
    </span>

    <UButton
      type="button"
      icon="i-lucide-plus"
      color="neutral"
      variant="ghost"
      size="sm"
      aria-label="Збільшити кількість"
      :disabled="disabled || quantity >= max"
      @click="increment"
    />
  </div>
</template>
