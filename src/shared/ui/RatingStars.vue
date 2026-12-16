<script setup lang="ts">
import { computed } from 'vue'
import { UIcon } from '@nuxt/ui/components/Icon.vue'

const props = withDefaults(defineProps<{ value?: number; readonly?: boolean; max?: number }>(), {
  readonly: false,
  max: 5,
})

const model = defineModel<number>({ default: 0 })

const shown = computed<number>(() => Math.round((props.value ?? model.value) * 2) / 2)

const stars = computed(() =>
  Array.from({ length: props.max }, (_, i) => {
    const n = i + 1
    if (shown.value >= n) return { n, icon: 'i-lucide-star', cls: 'fill-current text-warning' }
    if (shown.value >= n - 0.5)
      return { n, icon: 'i-lucide-star-half', cls: 'fill-current text-warning' }
    return { n, icon: 'i-lucide-star', cls: 'text-dimmed' }
  }),
)

function select(n: number) {
  if (!props.readonly) model.value = n
}

function onKeyDown(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      e.preventDefault()
      model.value = Math.min(props.max, model.value + 1)
      break
    case 'ArrowLeft':
    case 'ArrowDown':
      e.preventDefault()
      model.value = Math.max(1, model.value - 1)
      break
  }
}
</script>
<template>
  <span
    v-if="readonly"
    role="img"
    class="inline-flex items-center gap-0.5"
    :aria-label="`Рейтинг ${shown} з ${max}`"
  >
    <UIcon :name="s.icon" :class="`size-4 ${s.cls}`" v-for="s in stars" :key="s.n" />
  </span>

  <div
    role="radiogroup"
    aria-label="Оцінка"
    class="inline-flex items-center gap-1"
    v-else
    @keydown="onKeyDown"
  >
    <button
      v-for="s in stars"
      :key="s.n"
      :aria-checked="model === s.n"
      :aria-label="`${s.n} з ${max}`"
      :tabindex="model === s.n || (model === 0 && s.n === 1) ? 0 : -1"
      @click="select(s.n)"
      type="button"
      role="radio"
      class="rounded p-0.5 focus-visible:outline-2 focus-visible:outline-primary"
    >
      <UIcon :name="s.icon" :class="`size-6 ${s.cls}`" />
    </button>
  </div>
</template>
