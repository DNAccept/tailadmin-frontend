import './assets/main.css'
// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'jsvectormap/dist/jsvectormap.css'
import 'flatpickr/dist/flatpickr.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { getCsrfCookie } from './api/axios'
import router from './router'
import VueApexCharts from 'vue3-apexcharts'

getCsrfCookie().then(() => {
  const app = createApp(App)
  
  app.use(router)
  app.use(VueApexCharts)
  app.use(createPinia())
  
  app.mount('#app')
})
