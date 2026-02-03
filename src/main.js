import { createApp } from 'vue'
import App from './App'
import router from './router'
import store from './store'
// 注册全局组件
import Components from '@/components'
import directive from './directive'
import './utils/flexible'
import Hammer from 'hammerjs'
import { areaList } from '@vant/area-data'
import './utils/permission'
import './styles/index.less'
import vant from './vant'
import mitt from 'mitt'
import 'viewerjs/dist/viewer.css'
import VueViewer from 'v-viewer'
import '@vant/touch-emulator'

const app = createApp(App)
//  通过mitt配置事件总线
// const bus = mitt()
// app.config.globalProperties.$bus = bus
// support 桌面端

app.directive('tap', {
  beforeMount(el, binding) {
    const hammerTest = new Hammer(el)
    hammerTest.on('tap', binding.value)
  },
})

app.directive('press', {
  beforeMount(el, binding) {
    const hammerTest = new Hammer(el)
    hammerTest.on('press', binding.value)
  },
})

router.afterEach((guard) => {
  if (guard.meta.name) {
    document.title = guard.meta.name
  }
})

app.use(Components)
app.use(VueViewer, {
  defaultOptions: {
    zIndex: 9999,
    inline: true,
    title: false,
    loading: true,
    navbar: false,
  },
})
app.use(store)
app.use(router)
//注册vant组件
for (let i in vant) {
  app.use(vant[i])
}
// 自定义指令
directive(app)

app.mount('#app')
