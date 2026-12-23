/**
 * 构建期预渲染：把每个路由的 Vue 页面渲染成完整 HTML 写进 dist/。
 *
 * 背景：这是纯 Vue SPA，原来的 dist/index.html 里只有 <div id="app"></div>，
 * 百度蜘蛛基本不执行 JS，抓到的就是空壳，所以 site: 搜不到。
 * 这里用 Vue 自带的 SSR 渲染器在 Node 里跑一遍，把正文直接写进静态 HTML。
 *
 * 产物：
 *   dist/index.html                  → /
 *   dist/blog/index.html             → /blog
 *   dist/series/<name>/index.html    → /series/<name>
 * GitHub Pages 会自动把 /blog 指向 /blog/index.html。
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')
const SITE_URL = 'https://cv.ruiyun.online'

const routes = [
  '/',
  '/works',
  '/blog',
  '/experience',
  '/series/ai-learn',
  '/series/vue-source',
  '/series/react-source',
  '/series/algorithm',
]

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function applyHead(template, { title, description, url }) {
  const t = escapeHtml(title)
  const d = escapeHtml(description)
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${t}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta name="description" content="${d}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${url}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${t}" />`,
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/,
      `<meta property="og:description" content="${d}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${url}" />`,
    )
}

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')
const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)

for (const route of routes) {
  const { html, meta } = await render(route)
  const url = SITE_URL + (route === '/' ? '/' : route)
  const page = applyHead(template, {
    title: meta.title,
    description: meta.description,
    url,
  }).replace('<div id="app"></div>', () => `<div id="app">${html}</div>`)

  if (route === '/') {
    fs.writeFileSync(path.join(distDir, 'index.html'), page)
    console.log('prerendered / → dist/index.html')
    continue
  }

  // 两套产物，兼顾两个静态托管：
  //   dist/blog.html           —— Vercel（cleanUrls 把 /blog 映射到 blog.html）
  //   dist/blog/index.html     —— GitHub Pages（目录索引）
  const rel = route.slice(1)
  const flatPath = path.join(distDir, `${rel}.html`)
  const dirPath = path.join(distDir, rel, 'index.html')
  fs.mkdirSync(path.dirname(flatPath), { recursive: true })
  fs.mkdirSync(path.dirname(dirPath), { recursive: true })
  fs.writeFileSync(flatPath, page)
  fs.writeFileSync(dirPath, page)
  console.log(`prerendered ${route} → dist/${rel}.html + dist/${rel}/index.html`)
}

// 临时 SSR 产物，不进部署目录
fs.rmSync(ssrDir, { recursive: true, force: true })
