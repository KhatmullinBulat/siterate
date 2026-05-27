import { createApp } from 'vue'
import 'ant-design-vue/dist/reset.css'
import '@/src/style.css'
import App from '@/src/App.vue'
import router from '@/src/router'
import { createPinia } from 'pinia'

const pinia = createPinia()
const app = createApp(App)

app.use(router)
app.use(pinia)

app.mount('#app')
