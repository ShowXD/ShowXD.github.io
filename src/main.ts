import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import { i18n } from './plugins/i18n'
import { routes } from './router/routes'
import '@unocss/reset/tailwind.css'
import './styles/main.css'
import 'virtual:uno.css'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition)
      return savedPosition
    if (to.hash)
      return { el: to.hash, top: 56 }
    return { top: 0 }
  },
})

createApp(App).use(router).use(i18n).mount('#app')
