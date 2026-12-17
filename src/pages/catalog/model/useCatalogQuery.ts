import { computed, shallowRef, watch } from 'vue'
import { useRoute, useRouter, type LocationQuery, type LocationQueryRaw } from 'vue-router'
import { RouteName } from '@/shared/config'
import { sortOptions, type SortValue } from '@/features/sort-products'
import type { ProductListParams } from '@/entities/product'

const PAGE_SIZE = 12

interface CatalogState {
  q: string
  category: string | undefined
  sort: SortValue | undefined
  page: number
}

function firstValue(value: LocationQuery[string] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value
  return first ?? undefined
}

function parsePage(value: string | undefined): number {
  const page = Number(value)
  return Number.isInteger(page) && page >= 1 ? page : 1
}

function parseState(query: LocationQuery): CatalogState {
  const q = firstValue(query.q)?.trim() ?? ''
  const sortValue = firstValue(query.sort)

  return {
    q,
    category: q ? undefined : firstValue(query.category) || undefined,
    sort: sortOptions.find((option) => option.value === sortValue)?.value,
    page: parsePage(firstValue(query.page)),
  }
}

function toQuery(state: CatalogState): LocationQueryRaw {
  return {
    q: state.q || undefined,
    category: state.category,
    sort: state.sort,
    page: state.page > 1 ? String(state.page) : undefined,
  }
}

function isSameState(a: CatalogState, b: CatalogState): boolean {
  return a.q === b.q && a.category === b.category && a.sort === b.sort && a.page === b.page
}

export function useCatalogQuery() {
  const route = useRoute()
  const router = useRouter()
  const query = shallowRef(route.query)
  watch(
    () => route.query,
    (value) => {
      if (route.name === RouteName.Catalog) query.value = value
    },
  )

  const state = computed<CatalogState>((previous) => {
    const next = parseState(query.value)
    return previous && isSameState(previous, next) ? previous : next
  })

  const params = computed<ProductListParams>(() => {
    const { q, category, sort, page } = state.value
    const option = sortOptions.find((item) => item.value === sort)

    return {
      page,
      pageSize: PAGE_SIZE,
      q: q || undefined,
      category,
      sortBy: option?.sortBy,
      order: option?.order,
    }
  })

  function navigate(patch: Partial<CatalogState>, mode: 'push' | 'replace') {
    const location = { name: RouteName.Catalog, query: toQuery({ ...state.value, ...patch }) }
    void (mode === 'push' ? router.push(location) : router.replace(location))
  }

  const q = computed<string>({
    get: () => state.value.q,
    set: (value) => {
      const next = value.trim()
      if (next === state.value.q) return
      navigate(next ? { q: next, category: undefined, page: 1 } : { q: next, page: 1 }, 'replace')
    },
  })

  const category = computed<string | undefined>({
    get: () => state.value.category,
    set: (value) => {
      if (value === state.value.category) return
      navigate({ category: value, q: '', page: 1 }, 'push')
    },
  })

  const sort = computed<SortValue | undefined>({
    get: () => state.value.sort,
    set: (value) => {
      if (value === state.value.sort) return
      navigate({ sort: value, page: 1 }, 'push')
    },
  })

  const page = computed<number>({
    get: () => state.value.page,
    set: (value) => {
      if (value === state.value.page) return
      navigate({ page: value }, 'push')
    },
  })

  function correctPage(value: number) {
    navigate({ page: value }, 'replace')
  }

  return { params, q, category, sort, page, correctPage }
}
