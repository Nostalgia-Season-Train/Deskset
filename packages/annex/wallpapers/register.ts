/* ==== 想要注册的内联壁纸 ==== */
const wallpaperclsPathList = [
  'city/newyork'
]


/* ==== 内联壁纸 ==== */
import { Wallpapercls } from '@deskset/deskbeauty'

// 附：** 搜索嵌套目录（包括当前目录），* 搜索一级子目录
const wallpaperclsCodeMap = import.meta.glob('./*/*.vue', { import: 'default' })
const wallpaperclsInfoMap = import.meta.glob('./*/*.ts', { import: 'default' })

let _inlineWallpaperclsMap: Map<string, Wallpapercls> = new Map()
for (const wallpaperclsPath of wallpaperclsPathList) {
  // 1、获取壁纸代码和壁纸信息
  const code = wallpaperclsCodeMap[`./${wallpaperclsPath}.vue`]
  if (code === undefined)
    throw Error(`Wallpaper code ${wallpaperclsPath}.vue not exist`)
  const info = wallpaperclsInfoMap[`./${wallpaperclsPath}.ts`]
  if (info === undefined)
    throw Error(`Wallpaper info ${wallpaperclsPath}.ts not exist`)
  // 2、添加壁纸类
  _inlineWallpaperclsMap.set(wallpaperclsPath, {
    path: wallpaperclsPath,
    beInline: true,
    // @ts-ignore
    main: await code(),  // setup 没有 render 属性
    // @ts-ignore
    ...(await info())
  })
}
export const inlineWallpaperclsMap = _inlineWallpaperclsMap
