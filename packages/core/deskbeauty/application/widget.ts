import { h, render } from 'vue'
import { DesksetError } from '@deskset/utils'
import { isEmpty } from '@deskset/utils'
import type { Widgetcls } from '../domain/widget'

class WidgetclsNotExistError extends DesksetError {
  constructor(path: string, beInline: boolean) {
    super(`Widgetcls(path=${path}, beInline=${beInline}) not exist`)
  }
}


function* widgetLifespan(
  el: HTMLElement,
  inlineWidgetclsMap: ReadonlyMap<string, Widgetcls>
) /* Generator 让 TypeScript 自动推断 */ {
  // --- 构造 ---

  // 添加部件
  const api = {
    async appendWidget(path: string, beInline: boolean) {
      // 取出 widgetcls 部件类
      let widgetcls: Widgetcls | undefined
      if (beInline)
        widgetcls = inlineWidgetclsMap.get(path)
      if (isEmpty(widgetcls))
        throw new WidgetclsNotExistError(path, beInline)

      const main = widgetcls.main
      const vnode = h({ render: main })
      render(vnode, el)
      return
    }
  }

  // --- 挂起 ---
  yield api

  // --- 析构 ---
}


export function widgetSession(
  el: HTMLElement,
  inlineWidgetclsMap: ReadonlyMap<string, Widgetcls>
) /* 原因同上 */ {
  const lifespan = widgetLifespan(el, inlineWidgetclsMap)
  const { value, done } = lifespan.next()
  if (done) throw new Error()  // 必须判断，否则 value 不会判别 API 类型
  return {
    api: value,                      // appendWidget 等 API
    stop: () => { lifespan.next() }  // 停止函数，调用从 yield 处恢复执行析构段
  }
}
