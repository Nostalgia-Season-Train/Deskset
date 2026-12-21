<script lang="ts" setup>
import { onMounted, onUnmounted, useTemplateRef } from 'vue'
import { widgetSession } from '../application/widget'
import type { Widgetcls } from '../domain/widget'

const props = defineProps<{ inlineWidgetclsMap: ReadonlyMap<string, Widgetcls> }>()
const desktopRef = useTemplateRef<HTMLElement>('desktopRef')
let session: ReturnType<typeof widgetSession> | null = null

onMounted(() => {
  session = widgetSession(desktopRef.value!, props.inlineWidgetclsMap)
  // session?.api.appendWidget('datetime/clock', true)  // 添加内联部件的测试
})
onUnmounted(() => {
  session?.stop()
})
</script>


<template>
  <div ref="desktopRef"></div>
</template>


<style lang="less" scoped>
</style>
