<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { useToast } from '@nuxt/ui/composables'
import UButton from '@nuxt/ui/components/Button.vue'
import UFormField from '@nuxt/ui/components/FormField.vue'
import UInput from '@nuxt/ui/components/Input.vue'
import UTextarea from '@nuxt/ui/components/Textarea.vue'
import { useReviewsStore, type MyReview } from '@/entities/review'
import { RatingStars } from '@/shared/ui'
import { reviewSchema } from '../model/schema'

const props = defineProps<{
  productId: number
  initial?: MyReview
}>()

const emit = defineEmits<{
  saved: [review: MyReview]
  cancel: []
}>()

const store = useReviewsStore()
const toast = useToast()

const { handleSubmit, errors, defineField, resetForm, meta } = useForm({
  validationSchema: toTypedSchema(reviewSchema),
  initialValues: {
    authorName: props.initial?.authorName ?? '',
    rating: props.initial?.rating ?? 0,
    comment: props.initial?.comment ?? '',
  },
})

const [authorName, authorNameAttrs] = defineField('authorName')
const [rating] = defineField('rating')
const [comment, commentAttrs] = defineField('comment')

const onSubmit = handleSubmit((values) => {
  let saved: MyReview | undefined

  if (props.initial) {
    store.update(props.initial.id, values)
    saved = store.reviews.find((r) => r.id === props.initial?.id)
  } else {
    saved = store.add({ ...values, productId: props.productId })
  }

  toast.add({ title: 'Відгук збережено', color: 'success' })
  resetForm()
  if (saved) emit('saved', saved)
})
</script>

<template>
  <form
    novalidate
    class="flex flex-col gap-4 rounded-lg border border-default p-4"
    @submit="onSubmit"
  >
    <UFormField label="Ваше ім'я" name="authorName" :error="errors.authorName" required>
      <UInput v-model="authorName" v-bind="authorNameAttrs" autocomplete="name" class="w-full" />
    </UFormField>

    <UFormField label="Оцінка" name="rating" :error="errors.rating" required>
      <RatingStars v-model="rating" />
    </UFormField>

    <UFormField
      label="Відгук"
      name="comment"
      :error="errors.comment"
      :hint="`${comment?.length ?? 0}/500`"
      required
    >
      <UTextarea v-model="comment" v-bind="commentAttrs" :rows="4" autoresize class="w-full" />
    </UFormField>

    <div class="flex gap-2">
      <UButton type="submit" :disabled="meta.touched && !meta.valid">
        {{ initial ? 'Зберегти зміни' : 'Залишити відгук' }}
      </UButton>
      <UButton v-if="initial" variant="ghost" color="neutral" @click="emit('cancel')">
        Скасувати
      </UButton>
    </div>
  </form>
</template>
