<script setup lang="ts">
import type { ApiError } from '../api'
import type { RequestStatus } from '../lib'

interface AsyncStateProps {
  status: RequestStatus
  error?: ApiError | null
  isEmpty?: boolean
  emptyText?: string
}

const props = withDefaults(defineProps<AsyncStateProps>(), {
  error: null,
  isEmpty: false,
  emptyText: 'Нічого не знайдено',
})

const emits = defineEmits<{ retry: [] }>()

// We don't need to interact with slots in <script> yet, so this is commented out so that slots's structures are cleear to read
// const slots = defineSlots<{
//   default(): unknown
//   loading?(): unknown
//   empty?(): unknown
//   error?(props: { error: ApiError | null; retry: () => void }): unknown
// }>()

const retry = () => emits('retry')
</script>
<template>
  <div
    role="status"
    aria-live="polite"
    class="flex justify-center py-12"
    v-if="status === 'loading'"
  >
    <slot name="loading">
      <UIcon name="i-lucide-loader-circle" class="size-6 animate-spin text-muted" />
      <span class="sr-only">Завантаження…</span>
    </slot>
  </div>

  <div class="flex flex-col items-center gap-3 py-12 text-center" v-else-if="status === 'error'">
    <slot name="error" :error="props.error" :retry="retry">
      <UAlert
        color="error"
        variant="subtle"
        icon="i-lucide-circle-alert"
        :title="props.error?.message ?? 'Помилка'"
        class="max-w-md"
      />
      <UButton icon="i-lucide-rotate-ccw" variant="outline" @click="retry"
        >Спробувати ще раз</UButton
      >
    </slot>
  </div>

  <div
    class="flex flex-col items-center gap-2 py-12 text-center text-muted"
    v-else-if="status === 'success' && isEmpty"
  >
    <slot name="empty">
      <UIcon name="i-lucide-search-x" class="size-8" />
      <p>{{ props.emptyText }}</p>
    </slot>
  </div>

  <slot v-else-if="status === 'success'" name="default" />
</template>
