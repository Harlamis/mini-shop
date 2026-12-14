<script setup lang="ts">
import { RouteName } from '@/shared/config'
import UButton from '@nuxt/ui/components/Button.vue'
</script>

<template>
  <section class="flex flex-col items-center gap-4 py-24 text-center">
    <p class="text-6xl font-bold text-primary">404</p>
    <h1 class="text-2xl font-semibold text-highlighted">Сторінку не знайдено</h1>
    <p class="text-muted">Можливо, посилання застаріло або містить помилку.</p>
    <UButton icon="i-lucide-arrow-left" :to="{ name: RouteName.Catalog }">До каталогу</UButton>
  </section>
</template>
