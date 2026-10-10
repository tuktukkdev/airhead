import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import './style.css'

const app = createApp(App)

// инициализация приложения: Vue + Pinia + Router

app.use(createPinia())
app.use(router)

app.mount('#app')
