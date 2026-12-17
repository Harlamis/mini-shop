<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink, useRoute } from 'vue-router'
import UButton from '@nuxt/ui/components/Button.vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UIcon from '@nuxt/ui/components/Icon.vue'
import { RouteName } from '@/shared/config'
import { ThemeToggle } from '@/features/toggle-theme'
import { useCartStore } from '@/entities/cart'
import { useFavoritesStore } from '@/entities/favorite'
import type { NavItem } from '../model/types'

const { count: favoritesCount } = storeToRefs(useFavoritesStore())
const { totalQuantity: cartCount } = storeToRefs(useCartStore())

const navItems = computed<NavItem[]>(() => [
  { label: 'Каталог', to: { name: RouteName.Catalog }, icon: 'i-lucide-store' },
  {
    label: 'Обране',
    to: { name: RouteName.Favorites },
    icon: 'i-lucide-heart',
    badge: favoritesCount.value,
  },
  {
    label: 'Кошик',
    to: { name: RouteName.Cart },
    icon: 'i-lucide-shopping-cart',
    badge: cartCount.value,
  },
  { label: 'Замовлення', to: { name: RouteName.Orders }, icon: 'i-lucide-package' },
])
const isOpen = ref(false)
const toggle = () => {
  isOpen.value = !isOpen.value
}
const route = useRoute()
watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  },
)
</script>
<template>
  <header class="sticky top-0 z-40 border-b border-default bg-default/90 backdrop-blur">
    <div class="mx-auto flex h-14 max-w-6xl items-center gap-4 px-4">
      <RouterLink :to="{ name: RouteName.Catalog }" class="text-lg font-semibold text-highlighted"
        >Mini Shop</RouterLink
      >

      <nav class="ms-auto hidden items-center gap-1 md:flex" aria-label="Головна навігація">
        <RouterLink
          v-for="navItem in navItems"
          :key="navItem.label"
          :to="navItem.to"
          class="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted hover:bg-elevated hover:text-highlighted"
          active-class="text-primary font-medium"
        >
          <UIcon :name="navItem.icon" class="size-4" />
          <span>{{ navItem.label }}</span>
          <UBadge v-if="navItem.badge" size="sm" class="ml-1">{{ navItem.badge }}</UBadge>
        </RouterLink>
      </nav>

      <ThemeToggle class="ms-auto md:ms-0" />

      <UButton
        @click="toggle"
        class="md:hidden"
        variant="ghost"
        color="neutral"
        :icon="isOpen ? 'i-lucide-x' : 'i-lucide-menu'"
        aria-label="Меню"
        :aria-expanded="isOpen"
      />
    </div>

    <nav
      class="border-t border-default px-4 py-2 md:hidden"
      aria-label="Мобільна навігація"
      v-if="isOpen"
    >
      <RouterLink
        v-for="navItem in navItems"
        :key="navItem.label"
        :to="navItem.to"
        class="flex items-center gap-2 rounded-md px-3 py-2 text-muted hover:bg-elevated hover:text-highlighted"
        active-class="text-primary font-medium"
      >
        <UIcon :name="navItem.icon" class="size-4" />
        <span>{{ navItem.label }}</span>
        <UBadge v-if="navItem.badge" size="sm" class="ml-1">{{ navItem.badge }}</UBadge>
      </RouterLink>
    </nav>
  </header>
</template>
