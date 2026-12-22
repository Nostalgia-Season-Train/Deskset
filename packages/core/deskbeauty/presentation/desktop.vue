<script lang="ts" setup>
import { onMounted, onUnmounted, useTemplateRef } from 'vue'
import { widgetSession } from '../application/widget'
import { wallpaperSession } from '../application/wallpaper'
import type { Widgetcls } from '../domain/widget'
import type { Wallpapercls } from '../domain/wallpaper'

const props = defineProps<{
  inlineWidgetclsMap: ReadonlyMap<string, Widgetcls>,
  inlineWallpaperclsMap: ReadonlyMap<string, Wallpapercls>
}>()
const desktopRef = useTemplateRef<HTMLElement>('desktopRef')
let session: ReturnType<typeof widgetSession> | null = null
let session壁纸临时: ReturnType<typeof wallpaperSession> | null = null

onMounted(() => {
  session = widgetSession(desktopRef.value!, props.inlineWidgetclsMap)
  session壁纸临时 = wallpaperSession(desktopRef.value!, props.inlineWallpaperclsMap)
  // session?.api.appendWidget('datetime/clock', true)  // 添加内联部件的测试
  // session壁纸临时?.api.applyWallpaper('city/newyork', true)  // 应用内联壁纸的测试
})
onUnmounted(() => {
  session?.stop()
  session壁纸临时?.stop()
})
</script>


<template>
  <div ref="desktopRef"></div>
</template>


<style lang="less" scoped>
</style>
