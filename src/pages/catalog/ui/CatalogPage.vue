<script setup lang="ts">
import { ProductCatalog } from '@/widgets/product-catalog'
import { useCatalogQuery } from '../model/useCatalogQuery'

const { params, q, category, sort, page, correctPage } = useCatalogQuery()
</script>

<template>
  <section>
    <h1 class="mb-6 text-2xl font-semibold text-highlighted">Каталог</h1>

    <ProductCatalog
      v-model:q="q"
      v-model:category="category"
      v-model:sort="sort"
      v-model:page="page"
      :params="params"
      @page-out-of-range="correctPage"
    />
  </section>
</template>
