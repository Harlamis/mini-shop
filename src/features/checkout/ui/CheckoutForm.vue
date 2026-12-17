<script setup lang="ts">
import { computed } from 'vue'
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import UButton from '@nuxt/ui/components/Button.vue'
import UInput from '@nuxt/ui/components/Input.vue'
import UTextarea from '@nuxt/ui/components/Textarea.vue'
import UFormField from '@nuxt/ui/components/FormField.vue'
import URadioGroup from '@nuxt/ui/components/RadioGroup.vue'
import UAlert from '@nuxt/ui/components/Alert.vue'
import { checkoutSchema } from '../model/checkoutSchema'
import { useCheckout } from '../model/useCheckout'

const { status, error, isLoading, submitted, submit, retry } = useCheckout()

const { defineField, handleSubmit, errors, meta } = useForm({
  validationSchema: toTypedSchema(checkoutSchema),

  initialValues: {
    fullName: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    method: 'courier',
    comment: '',
  },
})

const [fullName] = defineField('fullName')
const [email] = defineField('email')
const [phone] = defineField('phone')
const [city] = defineField('city')
const [address] = defineField('address')
const [method] = defineField('method')
const [comment] = defineField('comment')

const deliveryMethods = [
  {
    label: 'Кур’єрська доставка',
    value: 'courier',
  },
  {
    label: 'Самовивіз',
    value: 'pickup',
  },
]

const isDirty = computed(() => meta.value.dirty)

const isDisabled = computed(() => isLoading.value || submitted.value)

const onSubmit = handleSubmit(submit)

defineExpose({
  isDirty,
  submitted,
})
</script>

<template>
  <form class="space-y-6" novalidate @submit.prevent="onSubmit">
    <fieldset :disabled="isDisabled" class="min-w-0 space-y-6">
      <section class="space-y-4 rounded-lg border border-default p-5">
        <h2 class="text-lg font-semibold text-highlighted">Контактні дані</h2>

        <UFormField label="Ім’я та прізвище" name="fullName" :error="errors.fullName" required>
          <UInput
            v-model="fullName"
            placeholder="Ім’я та прізвище"
            autocomplete="name"
            class="w-full"
          />
        </UFormField>

        <UFormField label="Електронна пошта" name="email" :error="errors.email" required>
          <UInput
            v-model="email"
            type="email"
            placeholder="example@email.com"
            autocomplete="email"
            class="w-full"
          />
        </UFormField>

        <UFormField label="Номер телефону" name="phone" :error="errors.phone" required>
          <UInput
            v-model="phone"
            type="tel"
            placeholder="+380XXXXXXXXX"
            autocomplete="tel"
            class="w-full"
          />
        </UFormField>
      </section>

      <section class="space-y-4 rounded-lg border border-default p-5">
        <h2 class="text-lg font-semibold text-highlighted">Доставка</h2>

        <UFormField label="Спосіб доставки" name="method" :error="errors.method" required>
          <URadioGroup v-model="method" :items="deliveryMethods" />
        </UFormField>

        <UFormField label="Місто" name="city" :error="errors.city" required>
          <UInput
            v-model="city"
            placeholder="Вкажіть місто"
            autocomplete="address-level2"
            class="w-full"
          />
        </UFormField>

        <UFormField
          :label="method === 'pickup' ? 'Адреса самовивозу' : 'Адреса доставки'"
          name="address"
          :error="errors.address"
          required
        >
          <UInput
            v-model="address"
            placeholder="Вкажіть адресу"
            autocomplete="street-address"
            class="w-full"
          />
        </UFormField>
      </section>

      <section class="space-y-4 rounded-lg border border-default p-5">
        <h2 class="text-lg font-semibold text-highlighted">Додаткова інформація</h2>

        <UFormField label="Коментар до замовлення" name="comment" :error="errors.comment">
          <UTextarea
            v-model="comment"
            placeholder="Ваші побажання до замовлення"
            :rows="4"
            :maxlength="300"
            class="w-full"
          />

          <p class="mt-1 text-right text-xs text-muted">{{ comment?.length ?? 0 }}/300</p>
        </UFormField>
      </section>
    </fieldset>

    <div v-if="status === 'error'" class="space-y-3">
      <UAlert
        color="error"
        variant="subtle"
        icon="i-lucide-circle-alert"
        title="Не вдалося оформити замовлення"
        :description="error?.message"
      />

      <UButton
        type="button"
        color="neutral"
        variant="outline"
        icon="i-lucide-rotate-ccw"
        :disabled="isDisabled"
        @click="retry"
      >
        Повторити попередній запит
      </UButton>

      <p class="text-sm text-muted">Щоб надіслати оновлені дані, натисніть кнопку оформлення.</p>
    </div>

    <UButton
      type="submit"
      size="lg"
      icon="i-lucide-check"
      :loading="isLoading"
      :disabled="isDisabled"
      block
    >
      Оформити замовлення
    </UButton>
  </form>
</template>
