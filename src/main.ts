import { createApp } from 'vue'
import App from '@/App.vue'
import '@/styles/index.sass'
import { createPinia } from 'pinia'
import { globalComponents } from '@/components'
import router from '@/router'

const app = createApp(App)
app.use(router)
app.use(createPinia())
app.use(globalComponents)

app.mount('#app')
