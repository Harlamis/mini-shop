<script setup lang="ts">
import { computed } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import { useToast } from '@nuxt/ui/composables'
import { useCartStore } from '@/entities/cart'
import type { CartItemInput } from '@/entities/cart'
import type { ProductPreview } from '@/entities/product'

const props = withDefaults(
  defineProps<{
    product: ProductPreview
    compact?: boolean
  }>(),
  {
    compact: false,
  },
)

const cart = useCartStore()
const toast = useToast()

const cartLine = computed(() => cart.lines.find((line) => line.productId === props.product.id))

const isLimitReached = computed(() => {
  const line = cartLine.value

  return !!line && line.quantity >= Math.min(line.maxQuantity, props.product.stock)
})

const isDisabled = computed(
  () => !props.product.inStock || props.product.stock < 1 || isLimitReached.value,
)

function addToCart() {
  if (isDisabled.value) {
    return
  }

  const product = props.product

  const item: CartItemInput = {
    productId: product.id,
    title: product.title,
    price: product.finalPrice,
    thumbnail: product.thumbnail,
    maxQuantity: product.stock,
  }

  cart.add(item)

  toast.add({
    title: 'Товар додано до кошика',
    description: product.title,
    color: 'success',
    icon: 'i-lucide-check-circle',
  })
}
</script>

<template>
  <UButton
    type="button"
    icon="i-lucide-shopping-cart"
    :size="compact ? 'md' : 'lg'"
    :disabled="isDisabled"
    :aria-label="`Додати до кошика: ${product.title}`"
    @click.stop="addToCart"
  >
    <template v-if="!compact">
      {{ !product.inStock ? 'Немає в наявності' : isLimitReached ? 'Досягнуто ліміту' : 'В кошик' }}
    </template>
  </UButton>
</template>
