<script setup lang="ts">
import { computed } from 'vue'
import UFormField from '@nuxt/ui/components/FormField.vue'
import USelect from '@nuxt/ui/components/Select.vue'
import { sortOptions, type SortValue } from '../config/sortOptions'

const model = defineModel<SortValue>()
const unsorted = 'default'

const items = [{ value: unsorted, label: 'Без сортування' }, ...sortOptions]

const selected = computed({
  get: () => model.value ?? unsorted,
  set: (value: string) => {
    model.value = sortOptions.find((option) => option.value === value)?.value
  },
})
</script>

<template>
  <UFormField label="Сортування">
    <USelect v-model="selected" :items="items" class="w-full" />
  </UFormField>
</template>
