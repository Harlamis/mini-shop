<script setup lang="ts">
import { ref } from 'vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UModal from '@nuxt/ui/components/Modal.vue'
import { useOrdersStore } from '@/entities/order'

const props = defineProps<{
  orderId: string
}>()

const emit = defineEmits<{
  deleted: []
}>()

const ordersStore = useOrdersStore()
const open = ref(false)

function deleteOrder() {
  open.value = false
  ordersStore.remove(props.orderId)
  emit('deleted')
}
</script>

<template>
  <UModal
    v-model:open="open"
    title="Видалити замовлення?"
    description="Замовлення буде назавжди видалено з історії. Цю дію неможливо скасувати."
    :ui="{ footer: 'flex-wrap justify-end' }"
  >
    <UButton color="error" variant="ghost" icon="i-lucide-trash-2"> Видалити </UButton>

    <template #footer>
      <UButton color="neutral" variant="outline" @click="open = false"> Назад </UButton>

      <UButton color="error" icon="i-lucide-trash-2" @click="deleteOrder"> Видалити </UButton>
    </template>
  </UModal>
</template>
