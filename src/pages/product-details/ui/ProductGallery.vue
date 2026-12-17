<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  images: string[]
  alt: string
}>()

const selected = ref(0)

watch(
  () => props.images,
  () => {
    selected.value = 0
  },
)
</script>
<template>
  <div class="flex flex-col gap-3">
    <img
      :src="images[selected]"
      :alt="alt"
      class="aspect-square w-full rounded-lg bg-elevated object-contain"
    />
    <div class="flex gap-2 overflow-x-auto">
      <button
        v-for="(image, i) in images"
        :key="image"
        @click="selected = i"
        type="button"
        class="size-16 shrink-0 overflow-hidden rounded-md"
        :class="selected === i ? 'ring-2 ring-primary' : ''"
        :aria-label="`Фото ${i + 1}`"
        :aria-current="i === selected"
      >
        <img :src="image" alt="" class="size-full object-cover" loading="lazy" />
      </button>
    </div>
  </div>
</template>
