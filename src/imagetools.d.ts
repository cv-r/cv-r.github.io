/**
 * vite-imagetools 的类型补丁。
 *
 * 为什么需要：v7–v11 会附带 `vite-imagetools/client` 类型，v12 去掉了；而
 * `vite/client` 自带的 `declare module '*.jpg'` 只匹配以 `.jpg` 结尾的路径，
 * 匹配不到 `foo.jpg?w=650&format=webp` 这种带查询串的，于是 vue-tsc 报 TS2307。
 *
 * 维护提示：下面的模式串必须和 `src/data/content.ts` 里 import 后面的查询串逐字一致。
 * 改了那儿的查询串，这里会立刻报 TS2307 —— 是「编译报错」而不是「静默失效」，
 * 跟着把模式串改掉即可。
 */
declare module '*?w=650&format=webp&quality=80' {
  const src: string
  export default src
}
