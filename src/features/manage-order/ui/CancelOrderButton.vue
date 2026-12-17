<script setup lang="ts">
import { ref } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UModal from '@nuxt/ui/components/Modal.vue'
import { useOrdersStore } from '@/entities/order'

const props = defineProps<{
  orderId: string
}>()

const ordersStore = useOrdersStore()
const open = ref(false)

function cancelOrder() {
  open.value = false
  ordersStore.cancel(props.orderId)
}
</script>

<template>
  <UModal
    v-model:open="open"
    title="Скасувати замовлення?"
    description="Після підтвердження замовлення буде скасовано."
    :ui="{ footer: 'flex-wrap justify-end' }"
  >
    <UButton color="error" variant="outline" icon="i-lucide-x-circle">
      Скасувати замовлення
    </UButton>

    <template #footer>
      <UButton color="neutral" variant="outline" @click="open = false"> Назад </UButton>

      <UButton color="error" @click="cancelOrder"> Підтвердити </UButton>
    </template>
  </UModal>
</template>
