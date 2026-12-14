<script setup lang="ts">
import UApp from '@nuxt/ui/components/App.vue'
import { AppLayout } from '@/widgets/app-layout'
</script>

<template>
  <UApp>
    <AppLayout>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <KeepAlive include="CatalogPage">
            <component :is="Component" />
          </KeepAlive>
        </Transition>
      </RouterView>
    </AppLayout>
  </UApp>
</template>
