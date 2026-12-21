/**
 * 站点内容源。
 *
 * 全站文案集中在这里，改内容不用翻组件。
 * 语气可以自信，但每个说法都要有具体事实撑着 —— 用数字，不用形容词。
 * 禁用「深度 / 精通 / 极致 / 主导」这类词，也不放「效率 ↑60%」这种没上下文的数字。
 */

/*
 * 作品截图。原图放在 src/assets/works/，构建期由 vite-imagetools 缩放并转成 WebP，
 * 所以这里 import 的路径后面要带查询串。w=650 是按「轮播里最大渲染 440 CSS px 高、
 * 3 倍屏最宽约 615 设备像素」定的，够用且不浪费。
 */
import fitness1 from '../assets/works/fitness-1.jpg?w=650&format=webp&quality=80'
import fitness2 from '../assets/works/fitness-2.jpg?w=650&format=webp&quality=80'
import fitness3 from '../assets/works/fitness-3.jpg?w=650&format=webp&quality=80'
import fitness4 from '../assets/works/fitness-4.jpg?w=650&format=webp&quality=80'
import fitness5 from '../assets/works/fitness-5.jpg?w=650&format=webp&quality=80'
import fitness6 from '../assets/works/fitness-6.jpg?w=650&format=webp&quality=80'
import fitness7 from '../assets/works/fitness-7.jpg?w=650&format=webp&quality=80'
import fitness8 from '../assets/works/fitness-8.jpg?w=650&format=webp&quality=80'

/* ============================================================
   经历 —— 首页「03 经历 / EXPERIENCE」
   ============================================================ */
export interface Experience {
  index: string
  title: string
  subtitle: string
  desc: string
  tags: string[]
}

export const experience: Experience[] = [
  {
    index: '01',
    title: '霸王茶姬 · C 端与 B 端',
    subtitle: '用户端下单支付 · 后台管理的微前端',
    desc: '用户端 App 与 H5 用 Flutter + React，负责礼品卡、券包、结算与支付模块；B 端后台是 Vue 微前端项目，也是我做的。',
    tags: ['Flutter', 'React', 'Vue 3', '微前端', 'BLoC', 'PixiJS'],
  },
  {
    index: '02',
    title: '理想汽车 · 阵地系统',
    subtitle: '线下建设数字化管理平台',
    desc: '负责前端架构与组件沉淀，AI 参与部分开发环节。',
    tags: ['Vue 3', 'TypeScript', 'Ant Design Vue', 'Pinia'],
  },
  {
    index: '03',
    title: '鄂尔多斯 · 渠道管理',
    subtitle: '配置化页面体系 + 企业 UI 组件库',
    desc: 'Schema 驱动页面渲染，抽出了若干跨项目复用的组件，覆盖 PC 与企业微信双端。',
    tags: ['React', 'TypeScript', 'Ant Design', 'Redux'],
  },
  {
    index: '04',
    title: '罕见病 AI 诊断平台',
    subtitle: 'LLM + RAG + 知识图谱',
    desc: 'Vue 3 搭建应用架构，接入流式输出、知识图谱可视化与医疗知识库检索。',
    tags: ['Vue 3', 'D3.js', 'SSE', 'Naive UI'],
  },
]

/* ============================================================
   作品 —— 博客页「作品 / WORKS」，自己做的产品
   ============================================================ */
/** 「这个项目是怎么用 AI 做出来的」——数据来自实际会话的复盘，不夸大 */
export interface AiWorkflow {
  headline: string
  levels: { kind: string; value: string; note: string }[]
  /** 从改代码到线上的闭环，按顺序渲染成步骤条 */
  flow: { step: string; note: string }[]
  practices: { label: string; detail: string }[]
  outcome: string
}

export interface FeaturedProject {
  title: string
  subtitle: string
  points: string[]
  stack: string[]
  /** 手机竖屏截图，import 进来。留空则显示占位框 */
  images: string[]
  link: string
  linkLabel: string
  ai: AiWorkflow
}

export const featured: FeaturedProject = {
  title: '每日训练计划',
  subtitle: '四分化训练打卡 · 每日体重 · 日历记录 · AI 教练',
  points: [
    'Taro 4.2.1 一套代码同时构建微信小程序与 H5。',
    '每天记录四分化训练完成情况与体重，可按日历回看历史。',
    '数据层共 17 张表；后端 Spring Boot 3.5.6 + Java 17 + MyBatis-Plus + MySQL，Redis 做缓存。',
    'AI 教练通过 SSE 流式输出接入 DeepSeek，逐字返回建议。',
    'H5 端启用 PWA / Service Worker，可离线打开。',
    '提供 5 套配色，各自支持浅色 / 深色 / 跟随系统。',
    '登录支持邮箱验证码与微信免密两种方式。',
  ],
  stack: [
    'Taro 4.2.1',
    'React 18',
    '微信小程序',
    'Spring Boot 3.5.6',
    'Java 17',
    'MyBatis-Plus',
    'MySQL',
    'Redis',
    'PWA / Service Worker',
    'SSE',
    'DeepSeek',
  ],
  // src/assets/works/ 下的 5 张手机竖屏截图，按顺序排；留空就显示「截图位」占位
  images: [fitness1, fitness2, fitness3, fitness4, fitness5, fitness6, fitness7, fitness8],
  link: 'https://fitness.ruiyun.asia/',
  linkLabel: 'fitness.ruiyun.asia',

  ai: {
    headline: '这个项目是「我指挥、AI 执行」——代码主要由 AI 写，方向和验收在我。',
    levels: [
      {
        kind: 'Skills',
        value: '0 个',
        note: '一个都没用上。整条链路是读代码、改代码、构建实测，不需要额外挂技能包。',
      },
      {
        kind: 'MCP',
        value: '2 个',
        note: '主力是 ide 的 getDiagnostics，逐文件查类型错误，替掉了起步就要 7 分钟的 tsc —— 改完立刻知道对不对。',
      },
      {
        kind: 'Harness',
        value: '重度',
        note: '真正拉开差距的是 Claude Code 本身：子代理、后台任务、持久记忆，用得比 MCP 重得多。',
      },
    ],
    flow: [
      {
        step: 'AI 改代码',
        note: '按仓库里 CLAUDE.md 的约束直接改，改完立刻用 ide 查类型错误。',
      },
      {
        step: '本地验证',
        note: 'H5 产物直接用浏览器打开，读计算样式、截图核对，不靠肉眼猜。',
      },
      {
        step: '提交推送',
        note: '一个完整改动提交一次，提交信息按规范生成。',
      },
      {
        step: 'CI 自动构建',
        note: '推上去自动跑构建和类型检查，不在本地干等十几分钟。',
      },
      {
        step: '部署上线',
        note: '构建产物直接发到线上——从改动到线上，就是一次推送的距离。',
      },
    ],
    practices: [
      {
        label: '并行子代理做全局改造',
        detail: 'gap → margin 的全局改造动了 69 处、20 个文件，拆成 4 个子代理分片并行完成。',
      },
      {
        label: '构建从不干等',
        detail: '本机构建一次十几分钟，全部丢后台跑，边跑边改下一处，全程不阻塞。',
      },
      {
        label: '一次搜索省掉一轮返工',
        detail: '为「小程序到底支不支持 flex gap」搜了一次，结论直接决定那 69 处改造要不要做。',
      },
      {
        label: '把踩过的坑写成约束',
        detail: '三个仓库各一份 CLAUDE.md，跨端、换肤、构建的坑写进规则，同一个错不犯第二次。',
      },
      {
        label: '结论跨会话带走',
        detail: '「UI 质量是硬要求」这类判断记进持久记忆，下次开工不用重新交代。',
      },
      {
        label: '岔路口先对齐再动手',
        detail: '主题怎么组织、验证码走哪条路、微信免密怎么接，这几处都是先确认再写代码。',
      },
    ],
    outcome: '一个人，把 Taro 小程序 · H5 · Spring Boot · MySQL / Redis · 线上部署，整条链路做完。',
  },
}

/* ============================================================
   技能 —— 首页「02 技能 / STACK」，分组规格表
   分组本身就是信息：后端那一行说明这不是纯前端
   ============================================================ */
export interface SkillGroup {
  group: string
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    group: '语言 / LANGUAGES',
    items: ['TypeScript', 'JavaScript', 'Java 17', 'Dart'],
  },
  {
    group: '前端 / FRONTEND',
    items: [
      'Vue 3',
      'React 18',
      'Flutter',
      'Taro 4.2.1',
      '微信小程序',
      '微前端',
      'Vite',
      'Pinia',
      'Zustand',
      'Tailwind CSS',
      'Ant Design',
    ],
  },
  {
    group: '后端 / BACKEND',
    items: ['Spring Boot 3.5.6', 'MyBatis-Plus', 'MySQL', 'Redis', 'SSE'],
  },
  {
    group: 'AI',
    items: ['Claude Code', 'MCP / Skills', 'DeepSeek'],
  },
  {
    group: '工程 / TOOLING',
    items: ['PWA / Service Worker', 'ECharts', 'PixiJS', 'D3.js', 'Git'],
  },
]

/* ============================================================
   系列教程 —— 博客页「系列 / SERIES」
   code 用字形区分系列，不用颜色（黑白系统里颜色不可用）
   ============================================================ */
export interface SeriesMeta {
  code: string
  title: string
  subtitle: string
  desc: string
  route: string
  /** 有章节进度就画进度条，没有就退化成 badge 文案 */
  chapterCount?: number
  doneCount?: number
  badge?: string
}

export const seriesList: SeriesMeta[] = [
  {
    code: 'AI',
    title: 'AI 学习路径',
    subtitle: '从 0 到 1 的 AI 开发笔记',
    desc: '记录我在实际项目里用 AI 的过程，按主题分成 11 章。',
    route: '/series/ai-learn',
    chapterCount: 11,
    doneCount: 4,
  },
  {
    code: 'VUE',
    title: 'Vue 3 源码',
    subtitle: '从 0 到 1，逐行读一遍源码',
    desc: '响应式、虚拟 DOM、Diff、编译器，每章读一个模块。',
    route: '/series/vue-source',
    chapterCount: 12,
    doneCount: 3,
  },
  {
    code: 'REACT',
    title: 'React 源码',
    subtitle: '从 0 到 1，读 React 的渲染与调度',
    desc: 'JSX、Fiber、Reconciler、Hooks、Scheduler 的阅读记录。',
    route: '/series/react-source',
    chapterCount: 13,
    doneCount: 4,
  },
  {
    code: 'ALGO',
    title: '算法刷题',
    subtitle: '按题型刷，从滑动窗口开始',
    desc: '把题型拆成套路再练。滑动窗口部分整理自灵茶山艾府的公开题单。',
    route: '/series/algorithm',
    badge: '滑动窗口 · 基础已过',
  },
]

/* ============================================================
   章节 —— 三个系列页共用的结构，由 SeriesPage 组件渲染
   ============================================================ */
export interface Chapter {
  num: number
  title: string
  desc: string
  status: 'done' | 'writing' | 'soon'
}

/* ============================================================
   随笔 —— 首页「04 写作」取前 3 条，博客页展示全部
   原先首页和博客页各有一份、且互相不一致，这里统一成一份
   ============================================================ */
export interface Post {
  title: string
  date: string
  tag: string
  excerpt: string
}

export const posts: Post[] = [
  {
    title: '如何用 Claude Code + MCP 搭建自己的开发工作流',
    date: '2026-06-20',
    tag: 'AI Coding',
    excerpt: '把重复动作交给 MCP 与 Skills，聊聊我在实际项目里的配置方式。',
  },
  {
    title: 'Vue 3 组合式 API 实战：从 Mixins 到 Composables',
    date: '2026-06-10',
    tag: 'Vue',
    excerpt: '逻辑复用从 Mixins 迁到组合式函数的几个实际问题与取舍。',
  },
  {
    title: 'Flutter 入门踩坑记：一个前端视角的跨端实践',
    date: '2026-05-28',
    tag: 'Flutter',
    excerpt: 'Dart 语言特性、BLoC 状态管理，以及一边学一边用 AI 补课的经历。',
  },
  {
    title: '前端工程化实践：组件库建设中的几个取舍',
    date: '2026-05-15',
    tag: '工程化',
    excerpt: '设计规范、开发流程、文档体系，以及几处当时没想清楚的地方。',
  },
  {
    title: '我在实际项目里怎么用 AI',
    date: '2026-04-22',
    tag: 'AI Coding',
    excerpt: '不聊概念，说说在几个项目里 AI 具体参与了哪些环节。',
  },
]
