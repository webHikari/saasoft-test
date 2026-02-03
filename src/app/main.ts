import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// styles
import './styles/global.scss'
import './styles/variables.scss'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.mount('#app')
