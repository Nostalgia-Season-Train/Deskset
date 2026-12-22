/* ==== 壁纸类 Wallpapercls ==== */

/* --- 壁纸类标识 --- */
export interface WallpaperclsID {
  path: string
  beInline: boolean
}

/* --- 壁纸类注册值 --- */
export interface WallpaperclsInfo {
  name: string
  author: string
  version: string
  descript: string
}

/* --- 壁纸类 --- */
export interface Wallpapercls extends WallpaperclsID, WallpaperclsInfo { }
