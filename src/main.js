import { createApp } from 'vue'
import router from "./router"
import App from './App.vue'

import './styles/index.css'

/* Vue 初始化 */ 
const app = createApp(App)

/* 使用插件 */ 
app.use(router) // 路由

/* 渲染挂载 */ 
app.mount('#shanpu')
