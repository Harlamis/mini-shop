import './styles/main.css'
import { createApp } from 'vue'
import ui from '@nuxt/ui/vue-plugin'
import App from './App.vue'
import { pinia } from './providers/pinia'
import { router } from './router'

createApp(App).use(pinia).use(router).use(ui).mount('#app')
