# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal blog & portfolio site for 张瑞 (Rui Zhang), a Vue 3 SPA deployed to GitHub Pages at `ruiyun.asia` (custom domain via `public/CNAME`). All site content is Chinese; the site is `<html lang="zh-CN">`.

**Positioning: 全栈 (full-stack), not frontend-only.** The works section, skills groups, and copy all reflect both frontend and backend work. Keep that consistent when editing copy.

## Commands

```bash
npm install
npm run dev       # Vite dev server → http://localhost:5173
npm run build     # vue-tsc -b (type-check) && vite build → dist/
npm run preview   # serve the built dist/ locally
```

There is **no linter and no test suite**. `npm run build` is the only gate — it runs `vue-tsc` first, so type errors fail the build. Note `noUnusedLocals`/`noUnusedParameters` are on: deleting a feature but leaving its import behind will fail the build.

Deploy is automatic: pushing to `main` triggers `.github/workflows/deploy.yml` (Node 20, `npm ci` → `npm run build` → upload `dist/` → deploy to GitHub Pages). Never commit `dist/` — it is gitignored and built in CI.

## Architecture

```
src/
├── main.ts                      # createApp + router + app.directive('reveal', vReveal)
├── App.vue                      # Sticky top nav / mobile menu / router-view / footer
├── router/index.ts              # Routes + scrollBehavior (see anchor note below)
├── style.css                    # Theme system: CSS vars + @theme inline + primitives + motion states
├── data/content.ts              # ALL site copy — the single content source
├── directives/reveal.ts         # v-reveal: IntersectionObserver entry animation
├── imagetools.d.ts              # types for `*.jpg?w=…&format=webp` imports (v12 ships none)
├── composables/
│   ├── useTheme.ts              # accent × light/dark, persisted, system-aware
│   └── useSectionSpy.ts         # Drives the active state of the top nav
├── components/
│   ├── ThemeSwitcher.vue        # 3 mode buttons + 5 accent dots
│   ├── HeroParallax.vue         # Hero backdrop: VueUse pointer / gyro parallax layers
│   ├── SkillGroups.vue          # Skill chip groups — shared by Home and /experience
│   ├── SeriesPage.vue           # Shared layout for the chapter-based series pages
│   ├── AiWorkflowPanel.vue      # featured.ai — detail page only, never on the home page
│   └── ProjectCarousel.vue      # Project screenshots; placeholder when `images` is empty
└── views/
    ├── Home.vue                 # 首屏(你好+关于) / 作品(概览) / 技能 / 经历(概览) / 写作 / 联系
    ├── Works.vue                # /works — 作品详情（工程要点 / 二维码 / AI 工作流 / 更多作品）
    ├── Blog.vue                 # /blog — 系列教程 / 随笔（不再混作品）
    ├── Experience.vue           # /experience — 经历详情 + 完整技能清单（首页只留概览）
    └── series/                  # AiLearn (curated AI 资源), VueSource, ReactSource
                                 #   (SeriesPage wrappers) + Algorithm (purpose-built)
```

### Theme system (accent colour × light/dark)

Two attributes on `<html>` drive everything: **`data-accent`** (`blue` | `violet` | `orange` | `green` | `rose`) and **`data-mode`** (`light` | `dark`, always a *resolved* value — `system` is resolved to one of the two before being written).

The CSS variables live in the `:root` / `:root[data-mode=…]` / `:root[data-accent=…]` blocks at the top of `src/style.css`, and `@theme inline` maps them to Tailwind utilities (`bg-bg`, `text-ink`, `text-dim`, `border-line`, `bg-accent`, `text-accent`, `bg-accent-soft`, …).

> **`@theme inline` is load-bearing.** Without `inline`, Tailwind copies the variable's *value* into the utility at build time and runtime theme switching silently stops working. Keep `inline` on that block.

Two places write the attributes, and **their logic must stay in sync**:
1. The inline `<script>` in `index.html` — runs before first paint so there's no flash of the wrong theme.
2. `src/composables/useTheme.ts` — module-level singleton for switching, `localStorage` persistence (`zr-blog::accent`, `zr-blog::mode`), and the `prefers-color-scheme` listener.

Both also update the `<meta name="theme-color">` value. Adding an accent means touching three places: the `ACCENTS` array in `useTheme.ts`, an `:root[data-accent='…']` block in `style.css`, and the `ACCENTS` array in `index.html`.

### Content lives in `src/data/content.ts`

There is no CMS and no markdown. Every piece of site copy — `experience`, `featured`, `skills`, `seriesList`, `posts`, plus the `Chapter`/`Post`/`SeriesMeta` interfaces — is exported from this one module. Views import and render; they don't hold their own content arrays.

The one exception is per-series `chapters`, which stay in each `src/views/series/*.vue` because they're long and only used there.

### The 作品 (works) split — keep it

There are deliberately **two** surfaces for the featured project, and the split matters:

- **`Home.vue` → `#works`** is a **teaser only**: screenshots, title, subtitle, the first six stack chips, and a `查看详情 →`. Screenshots are the interactive `ProjectCarousel`. No QR cards, no otherWorks, no engineering points — all of that lives on the detail page.
- **`Works.vue` → `/works`** is the **detail page**: the full `featured.points` list, the whole stack, the external link to the live site, `<AiWorkflowPanel>`, the H5 / 小程序 / GitHub QR cards, and `otherWorks`. The home teaser navigates here via `/works`.

`Blog.vue` (`/blog`) is **only** 系列教程 + 随笔 — works detail used to be mixed into it and was split out so 「查看详情」 doesn't dump the reader into 写作.

So: more project content goes on the detail page, not the home page.

### 经历 split — home teaser vs `/experience`

`Home.vue` → `#experience` shows compact cards only (index / title / subtitle / tags) in a 2-col grid. Full `desc` + the complete skill groups live on `/experience` (`views/Experience.vue`), linked via `查看完整经历 →`. `SkillGroups.vue` is shared by both. Adding a prerendered route means updating **three** places: `routes.ts`, `scripts/prerender.mjs`'s `routes` array, and `public/sitemap.xml`.

### Project screenshots

`ProjectCarousel` renders `featured.images`. The screenshots are **phone portrait** (~9:19.5), so the carousel is built for that shape: the current shot sits centred inside a thin phone bezel, and the ones either side peek in at 82% scale / 40% opacity. Switching is by arrow, dot, clicking a peeking neighbour, or touch-swipe. `PEEK_STEP` / `PEEK_SCALE` at the top of the component control how much of the neighbours shows.

The container is `h-full` with a `min-h` rather than a fixed aspect ratio, because it sits in a 2-col grid next to text of varying height (`Home.vue`'s teaser is short, `Works.vue`'s points list is long) — it stretches to whatever the row gives it. While `featured.images` is empty it shows a dashed phone-shaped placeholder, so the layout is never broken mid-build.

Images live in `src/assets/works/` and are **imported** in `content.ts` with a vite-imagetools query string, not referenced by URL string:

```ts
import fitness1 from '../assets/works/fitness-1.jpg?w=650&format=webp&quality=80'
```

That's why the folder is `src/assets` and not `public/` — the import has to go through Vite. `vite-imagetools` (registered in `vite.config.ts`) resizes and re-encodes **at build time**: the five originals are 868×1864 JPEGs totalling 1.8 MB and ship as ~188 KB of WebP. `w=650` is sized for the largest on-screen render (440 CSS px tall → ~615 device px at 3× DPR), so it stays oversampled without wasting bytes.

> **Type gap worth knowing.** v12 dropped the `vite-imagetools/client` types that v7–v11 shipped, and `vite/client`'s `declare module '*.jpg'` does *not* match a specifier that ends in `?w=650&format=webp&quality=80`. `src/imagetools.d.ts` patches it with a single wildcard declaration. Its pattern must stay byte-identical to the query used in `content.ts` — change one and `vue-tsc` fails loudly with TS2307, so fix the other. (If you ever want to stop repeating the query, `imagetools({ defaultDirectives })` applies directives to every raster import and needs no `.d.ts` at all.)

To add screenshots: drop the files in `src/assets/works/`, import them at the top of `content.ts` with the same query, and list them in `featured.images`. One image renders bare (no arrows/dots); two or more get the full controls.

When adding a series: create the view (copy an existing one, swap the `chapters` array and the props passed to `<SeriesPage>`), add a route in `src/router/index.ts`, and add an entry to `seriesList` in `content.ts`. The `chapterCount`/`doneCount` in `seriesList` are hand-maintained and must match the view's `chapters` — they are not derived.

### Anchors and the top nav

The nav's numbered/anchored links are `<router-link :to="{ path: '/', hash: '#id' }">` so they work from `/blog` too.

Anchor scrolling is handled by `scrollToHash()` in `App.vue`, **not** by the router's `scrollBehavior`. Reason: `<router-view>` is wrapped in `<transition mode="out-in">`, so the DOM swap lags the route change — `scrollBehavior` runs while the outgoing view is still mounted and silently no-ops when arriving from another page. `scrollToHash` polls on `requestAnimationFrame` until the target exists. `router/index.ts`'s `scrollBehavior` therefore only handles back/forward restore and scroll-to-top.

Two things make this trickier than it looks:

1. **`Home.vue` and `Works.vue` both contain `<section id="works">`.** So during a cross-page navigation, an immediate `getElementById('works')` finds the *outgoing* page's element and scrolls to a position that means nothing on the incoming page — the raw `scrollY` then survives the swap and strands the user mid-page. The fix is to not scroll until the swap has happened, which is why `App.vue` splits the work:
   - **same-page anchor change** (e.g. the nav's 作品 from the home page) — the DOM doesn't swap, so the `route.fullPath` watcher scrolls immediately;
   - **cross-page anchor change** — deferred to `@before-enter` on the `<transition>`, which fires *after* the outgoing view is unmounted and the incoming one is mounted. `before-enter` rather than `after-enter` because the enter animation only touches opacity, so the element's layout is already final — scrolling then avoids a 200 ms blank wait.
2. **`.reveal` applies `transform: translateY(18px)`,** and `getBoundingClientRect()` includes transforms. Measuring an anchored section that hasn't revealed yet therefore lands it ~18 px off its final position. This is a known, unfixed cosmetic offset — it affects home-page anchors (which are `v-reveal`) but not `Works.vue`'s `#works` (which isn't).

`useSectionSpy` measures scroll position directly (not IntersectionObserver) and retries on a timer for the same reason — `App.vue` mounts before the lazily-loaded `Home.vue` renders. The nav's `sections` array must stay in sync with the section `id`s in `Home.vue`.

### Styling

Tailwind v4 via `@tailwindcss/vite` — **there is no `tailwind.config.js`**. Tokens live in `src/style.css`.

Global primitives (inside `@layer components`, so utilities can override them): `.gradient-text`, `.glass`, `.card`, `.card-hover`, `.eyebrow`, `.accent-soft`. Plus `.reveal` / `.animate-float` / `.animate-pulse-glow` / `.glow-orb` for motion and hero ambience.

> **Cascade-layer trap.** Unlayered CSS outranks *every* `@layer`, including `utilities`. A stray unhoused `* { margin: 0; padding: 0 }` silently zeroes out `px-6`, `mt-10`, and every other spacing utility. Keep element-level rules inside `@layer base` (Tailwind's preflight already covers the reset — don't re-add it).

### Animation

Motion is deliberately light — **GSAP / ScrollTrigger were removed again** after a scroll-driven (pin / scrub) experiment looked heavy and made the works section awkward. The same rule still applies: **hidden initial states live in CSS, never in JS** (an earlier `gsap.from()` version left the whole page blank when its trigger didn't fire).

1. **`v-reveal`** (`directives/reveal.ts` + `.reveal` in `style.css`) — the only entry animation. Hidden state is in CSS; the directive only ever **adds** `.is-visible`. Short-circuits to visible without `IntersectionObserver` or under `prefers-reduced-motion`. Usage: `v-reveal class="reveal"`. On the home page each section heading, card and line uses it with an inline `transitionDelay` for a small stagger; there are no pinned / scrub animations.
2. **Hero parallax** (`HeroParallax.vue`) — VueUse `useMouseInElement` + `useDeviceOrientation`; each frame writes `--parallax-x/y` on the scene, `.parallax-layer` multiplies by inline `--depth`. Never put transform utilities on a layer; its rAF loop pauses when the hero is off-screen and is skipped under `prefers-reduced-motion` / coarse pointers.
3. Ambient CSS only: `.animate-float`, `.animate-pulse-glow`, `.glow-orb`.

`html { scroll-behavior: smooth }` is intentionally not set — anchor scrolling uses `window.scrollTo({ behavior: 'smooth' })` in `App.vue`.

### Site backdrop (theme-driven scene)

`SiteBackdrop.vue` is mounted once in `App.vue` as a fixed `z-0` layer; the page content sits above it (`relative z-10`). It renders two scenes driven by `resolvedMode` from `useTheme`:

- **dark** — deep night gradient + a `<canvas>` starfield: three parallax depths follow the cursor (VueUse `useMouse`), stars twinkle, an occasional meteor streaks across; on touch devices / before any mouse move it auto-drifts slowly. A moon sits top-left and its illuminated shape is computed from today's lunar phase (synodic month 29.5306 d from the 2000-01-06 new moon; SVG lune path, mirrored when waning).
- **light** — warm sky, sun top-right, drifting clouds, layered hills and swaying grass blades at the bottom; sun / clouds / hills shift slightly with the cursor via CSS vars `--shift-x/y` written on the root (each layer multiplies its `--depth`). The sun's core gradient and halo colour interpolate through `SUN_STOPS` by the visitor's local time (dawn orange → noon pale yellow → dusk rose/red) and refresh every minute along with the moon phase.

One shared rAF loop handles both modes; it pauses on `document.hidden` and under `prefers-reduced-motion` (dark mode then draws a single static frame, light mode's CSS animations are disabled). Because the backdrop is fixed behind everything, section-level backgrounds are **translucent** (`bg-bg-soft/50`), while cards (`bg-card`), the top nav glass and the footer keep enough opacity for readable text. Don't change a section back to opaque `bg-bg-soft` or the scene disappears behind it.

### Home layout

Only the first screen (你好 + 关于, `#about` with `HeroParallax` behind) is `min-h-[calc(100vh-4rem)]` (4rem = fixed 64px nav) and vertically centred. All following sections flow at natural content height with `py-20 md:py-24` — the earlier one-screen-per-section layout existed only for the removed GSAP scroll animations. The home route is imported synchronously in `routes.ts` and `main.ts` waits for `router.isReady()` before mounting, so the first paint shows header + content together (no middle-content pop-in).

## Copy conventions

The tone is **confident, but every claim has to be carried by a concrete fact**. The site is allowed to sound impressive; it is not allowed to sound impressive via adjectives.

- **Lead with the number, not the praise.** `gap → margin 的全局改造动了 69 处、20 个文件，拆成 4 个子代理并行完成` beats `大幅提升改造效率`. Real numbers with real context are the whole point — they read as both more impressive *and* more credible than superlatives.
- **Banned adjectives**: 深度 / 精通 / 极致 / 核心 / 主导 / 深耕 / 颠覆 / 领先. If a sentence needs one of these to work, the fact underneath is too thin.
- **No unattributed percentage flexes.** `效率 ↑60%` is out; `配置化页面渲染，抽出了若干跨项目复用的组件` is in.
- Don't hedge away a real achievement either. "负责前端架构与组件沉淀，AI 参与部分开发环节" undersells what actually happened — say what was built and how much of it.

This applies to `content.ts`, the `featured.ai` block, and the intro paragraphs on series pages.

## Conventions

- `<script setup lang="ts">` in every SFC; typed props via `defineProps<{...}>()`, typed interfaces for data.
- Imports are relative (`../data/content`) — there are no path aliases.
- Components under `src/components/` stay presentational (props in, no state).
- `src/style.css` is the only global stylesheet; everything else is Tailwind utilities in templates.
- Always check the result in **both light and dark mode, and at least one non-default accent** — the theme system makes it easy to ship something that only looks right in the palette you happened to be using.
