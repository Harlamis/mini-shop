<script setup lang="ts">
import { useProduct } from '@/entities/product'
const props = defineProps<{ id: number }>()
const { data, status } = useProduct(() => props.id)
</script>
<template>
  <h1>{{ status }} — {{ data?.title }} — {{ data?.finalPrice }}</h1>
</template>
