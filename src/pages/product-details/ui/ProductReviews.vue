<script setup lang="ts">
import { computed, ref } from 'vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
import UButton from '@nuxt/ui/components/Button.vue'
import UModal from '@nuxt/ui/components/Modal.vue'
import type { ProductReview } from '@/entities/product'
import { useReviewsStore, type MyReview } from '@/entities/review'
import { ReviewForm } from '@/features/write-review'
import { RatingStars } from '@/shared/ui'

type ReviewItem =
  | { source: 'api'; key: string; author: string; rating: number; comment: string; date: Date }
  | { source: 'mine'; key: string; review: MyReview; date: Date }

const props = defineProps<{
  productId: number
  apiReviews: ProductReview[]
}>()

const store = useReviewsStore()

const items = computed<ReviewItem[]>(() =>
  [
    ...props.apiReviews.map((r, i): ReviewItem => ({
      source: 'api',
      key: `api-${i}`,
      author: r.author,
      rating: r.rating,
      comment: r.comment,
      date: r.date,
    })),
    ...store.byProduct(props.productId).map((review): ReviewItem => ({
      source: 'mine',
      key: review.id,
      review,
      date: new Date(review.createdAt),
    })),
  ].sort((a, b) => b.date.getTime() - a.date.getTime()),
)

const formatDate = (date: Date) => date.toLocaleDateString('uk-UA')

const editingId = ref<string | null>(null)
const deletingId = ref<string | null>(null)

const isDeleteOpen = computed({
  get: () => deletingId.value !== null,
  set: (open) => {
    if (!open) deletingId.value = null
  },
})

function confirmDelete() {
  if (deletingId.value) store.remove(deletingId.value)
  deletingId.value = null
}
</script>

<template>
  <section class="mt-10 flex flex-col gap-4">
    <h2 class="text-xl font-semibold">Відгуки ({{ items.length }})</h2>

    <ReviewForm :product-id="productId" />

    <ul class="flex flex-col gap-3">
      <li v-for="item in items" :key="item.key" class="rounded-lg border border-default p-4">
        <ReviewForm
          v-if="item.source === 'mine' && item.review.id === editingId"
          :product-id="productId"
          :initial="item.review"
          @saved="editingId = null"
          @cancel="editingId = null"
        />

        <div v-else class="flex flex-col gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-medium">
              {{ item.source === 'mine' ? item.review.authorName : item.author }}
            </span>
            <UBadge v-if="item.source === 'mine'" size="sm" variant="subtle">Мій відгук</UBadge>
            <RatingStars
              :value="item.source === 'mine' ? item.review.rating : item.rating"
              readonly
            />
            <time class="ml-auto text-sm text-muted" :datetime="item.date.toISOString()">
              {{ formatDate(item.date) }}
            </time>
          </div>
          <p>{{ item.source === 'mine' ? item.review.comment : item.comment }}</p>

          <div v-if="item.source === 'mine'" class="flex gap-1">
            <UButton
              size="sm"
              variant="ghost"
              icon="i-lucide-pencil"
              @click="editingId = item.review.id"
            >
              Редагувати
            </UButton>
            <UButton
              size="sm"
              variant="ghost"
              color="error"
              icon="i-lucide-trash-2"
              @click="deletingId = item.review.id"
            >
              Видалити
            </UButton>
          </div>
        </div>
      </li>
    </ul>

    <UModal
      v-model:open="isDeleteOpen"
      title="Видалити відгук?"
      description="Це не можна скасувати."
    >
      <template #footer>
        <UButton variant="ghost" color="neutral" @click="deletingId = null">Скасувати</UButton>
        <UButton color="error" @click="confirmDelete">Видалити</UButton>
      </template>
    </UModal>
  </section>
</template>
