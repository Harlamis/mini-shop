import 'vue-router'
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    requiresNonEmptyCart?: boolean
  }
  export {}
}
