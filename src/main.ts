import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { vReveal } from './directives/reveal'

const app = createApp(App).use(router).directive('reveal', vReveal)

// 等路由就绪再挂载：否则首帧会先渲染出顶栏/页脚、中间 router-view 空一拍，内容再突然插入
router.isReady().then(() => app.mount('#app'))
