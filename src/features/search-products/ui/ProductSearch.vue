<script setup lang="ts">
import { ref, watch } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UFormField from '@nuxt/ui/components/FormField.vue'
import UInput from '@nuxt/ui/components/Input.vue'
import { useDebouncedRef } from '@/shared/lib'

const model = defineModel<string>({ default: '' })

const text = ref(model.value)
const debouncedText = useDebouncedRef(text, 400)

watch(debouncedText, (value) => {
  model.value = value.trim()
})

watch(model, (value) => {
  if (value !== debouncedText.value.trim()) {
    text.value = value
  }
})
</script>

<template>
  <UFormField label="Пошук">
    <UInput v-model="text" class="w-full" icon="i-lucide-search" placeholder="Назва товару">
      <template v-if="text" #trailing>
        <UButton
          type="button"
          color="neutral"
          variant="link"
          size="sm"
          icon="i-lucide-x"
          aria-label="Очистити пошук"
          @click="text = ''"
        />
      </template>
    </UInput>
  </UFormField>
</template>
