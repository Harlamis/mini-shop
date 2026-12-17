<script setup lang="ts">
import { computed } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UFormField from '@nuxt/ui/components/FormField.vue'
import USelect from '@nuxt/ui/components/Select.vue'
import { useCategories } from '../model/useCategories'

const model = defineModel<string>()
const allCategories = 'all'

const { data, status, isLoading, retry } = useCategories()

const items = computed(() => [
  { value: allCategories, label: 'Усі категорії' },
  ...(data.value ?? []).map((category) => ({ value: category.slug, label: category.name })),
])

const isEmpty = computed(() => status.value === 'success' && data.value?.length === 0)

const selected = computed({
  get: () => model.value ?? allCategories,
  set: (value: string) => {
    model.value = value === allCategories ? undefined : value
  },
})

function onRetry() {
  void retry()
}
</script>

<template>
  <UFormField label="Категорія">
    <div v-if="status === 'error'" class="flex flex-wrap items-center gap-2">
      <p class="text-sm text-muted">Не вдалося завантажити категорії</p>
      <UButton
        type="button"
        color="neutral"
        variant="outline"
        size="sm"
        icon="i-lucide-rotate-ccw"
        @click="onRetry"
      >
        Спробувати ще раз
      </UButton>
    </div>
    <p v-else-if="isEmpty" class="text-sm text-muted">Категорій немає</p>
    <USelect
      v-else
      v-model="selected"
      :items="items"
      :loading="isLoading"
      :disabled="isLoading"
      placeholder="Усі категорії"
      class="w-full"
    />
  </UFormField>
</template>
