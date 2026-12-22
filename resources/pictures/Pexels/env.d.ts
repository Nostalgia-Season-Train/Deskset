// 声明图片模块类型，没有 index.ts 会报找不到模块
declare module '*.jpg' {
  const src: string
  export default src
}
