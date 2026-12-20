import { defineRouter } from '#q-app'
import { createRouter, createWebHashHistory } from 'vue-router'
import routes from './routes.js'

export default defineRouter(() => {
  return createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    history: createWebHashHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
    routes,
  })
})
