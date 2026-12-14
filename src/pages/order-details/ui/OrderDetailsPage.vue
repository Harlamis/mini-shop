<script setup lang="ts">
const props = defineProps<{ id: number }>()
</script>
<template>
  <h1 class="text-center text-2xl">Деталі Замовлення #{{ props.id }} - заглушка</h1>
</template>
