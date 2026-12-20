import { defineConfig } from '#q-app'

export default defineConfig(() => ({
  extras: ['roboto-font', 'material-icons'],

  build: {
    vueRouterMode: 'hash',
  },

  framework: {
    config: {},
    lang: 'ru',
    plugins: ['Notify', 'Dialog'],
  },
}))
