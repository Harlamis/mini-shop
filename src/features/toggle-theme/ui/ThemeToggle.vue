<script setup lang="ts">
import { computed } from 'vue'
import { useColorMode } from '@vueuse/core'
import UButton from '@nuxt/ui/components/Button.vue'

const mode = useColorMode()
const isDark = computed(() => mode.value === 'dark')

function toggle() {
  mode.value = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <UButton
    variant="ghost"
    color="neutral"
    :icon="isDark ? 'i-lucide-sun' : 'i-lucide-moon'"
    :aria-label="isDark ? 'Світла тема' : 'Темна тема'"
    :title="isDark ? 'Світла тема' : 'Темна тема'"
    @click="toggle"
  />
</template>
