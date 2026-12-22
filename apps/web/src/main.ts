/* ==== 静态样式 ==== */
import './style.less'


/* ==== Vue 应用 ==== */
import { createApp } from 'vue'
import App from './App.vue'

// - [ ] 测试部件管理的功能
const app = createApp(App).mount('#app')

import { Desktop } from '@deskset/deskbeauty'
import { inlineWidgetclsMap } from '@deskset/widgets'
import { inlineWallpaperclsMap } from '@deskset/wallpapers'
const desktop = createApp(Desktop, {
  inlineWidgetclsMap,
  inlineWallpaperclsMap
}).mount(app.$el)
