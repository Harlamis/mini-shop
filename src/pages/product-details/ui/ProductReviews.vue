<script setup lang="ts">
import { computed } from 'vue'
import UBadge from '@nuxt/ui/components/Badge.vue'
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
</script>

<template>
  <section class="mt-10 flex flex-col gap-4">
    <h2 class="text-xl font-semibold">Відгуки ({{ items.length }})</h2>

    <ReviewForm :product-id="productId" />

    <ul class="flex flex-col gap-3">
      <li v-for="item in items" :key="item.key" class="rounded-lg border border-default p-4">
        <div class="flex flex-col gap-2">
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
        </div>
      </li>
    </ul>
  </section>
</template>
