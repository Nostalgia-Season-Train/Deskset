import { h, render } from 'vue'
import { DesksetError } from '@deskset/utils'
import { isEmpty } from '@deskset/utils'
import type { Wallpapercls } from '../domain/wallpaper'

class WallpaperclsNotExistError extends DesksetError {
  constructor(path: string, beInline: boolean) {
    super(`Wallpapercls(path=${path}, beInline=${beInline}) not exist`)
  }
}


function* wallpaperLifespan(
  el: HTMLElement,
  inlineWallpaperclsMap: ReadonlyMap<string, Wallpapercls>
) {
  // --- 构造 ---

  // 应用壁纸
  const api = {
    async applyWallpaper(path: string, beInline: boolean) {
      // 暂时不支持多个壁纸切换
      let wallpapercls: Wallpapercls | undefined
      if (beInline)
        wallpapercls = inlineWallpaperclsMap.get(path)
      if (isEmpty(wallpapercls))
        throw new WallpaperclsNotExistError(path, beInline)

      const main = wallpapercls.main
      const vnode = h(main)  // setup 直接执行主函数
      render(vnode, el)
      return
    }
  }

  // --- 挂起 ---
  yield api

  // --- 析构 ---
}


export function wallpaperSession(
  el: HTMLElement,
  inlineWallpaperclsMap: ReadonlyMap<string, Wallpapercls>
) {
  const lifespan = wallpaperLifespan(el, inlineWallpaperclsMap)
  const { value, done } = lifespan.next()
  if (done) throw new Error()
  return {
    api: value,
    stop: () => { lifespan.next() }
  }
}
