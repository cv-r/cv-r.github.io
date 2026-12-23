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
import fitnessH5Qr from '../assets/works/fitness-h5-qr.svg'
import githubQr from '../assets/works/github-qr.svg'
// 小程序太阳码是 430×430 的原图，白底黑码，不做压缩转换，保证扫码识别率
import sunCode from '../assets/works/sunCode.jpg'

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
    title: 'C 端交易与 B 端管理',
    subtitle: '用户端下单支付 · 后台管理微前端',
    desc: '用户端 App 与 H5 用 Flutter + React，负责礼品卡、券包、结算与支付模块；B 端后台用 Vue 3 微前端，多个子应用独立开发与发布。',
    tags: ['Flutter', 'React', 'Vue 3', '微前端', 'BLoC', 'PixiJS'],
  },
  {
    index: '02',
    title: '线下阵地数字化管理',
    subtitle: '建设流程管理平台 · PC 端',
    desc: '负责前端架构与组件沉淀，功能覆盖线下阵地的建设流程管理；AI 参与部分开发环节。',
    tags: ['Vue 3', 'TypeScript', 'Ant Design Vue', 'Pinia'],
  },
  {
    index: '03',
    title: '配置化页面体系与 UI 组件库',
    subtitle: 'Schema 驱动 · PC 与企业微信双端',
    desc: '用 Schema 驱动页面渲染，抽出若干跨项目复用的组件，一套配置覆盖 PC 与企业微信双端。',
    tags: ['React', 'TypeScript', 'Ant Design', 'Redux'],
  },
  {
    index: '04',
    title: '医疗 AI 辅助诊断平台',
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

export interface QrLink {
  /** 扫码打开的地址；小程序太阳码没有 URL，留空则卡片不渲染外链 */
  url?: string
  /** 二维码图片，import 进来的 svg / jpg */
  image: string
  label: string
  note: string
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
  /** H5 版本入口的二维码（截图是小程序端，H5 扫码打开） */
  qr: QrLink
  /** 微信小程序太阳码：微信扫一扫直接打开小程序 */
  mpQr: QrLink
  ai: AiWorkflow
}

/** 其他作品：首页概览和博客详情共用，字段比 featured 少 */
export interface WorkItem {
  title: string
  subtitle: string
  desc: string
  points: string[]
  stack: string[]
  link: string
  linkLabel: string
}

export const featured: FeaturedProject = {
  title: '练己',
  subtitle: '按部位选练 · 每日体重 · 日历与统计 · AI 教练',
  points: [
    'Taro 4.2.1 一套代码同时构建微信小程序与 H5；12 个页面全部进主包、不分包，跳转不再等分包加载。',
    '按部位选练：胸 / 背 / 肩 / 手臂 / 腿 5 个部位多选，从动作库组合出当天计划，默认 4 组 × 4 次。',
    '不登录也能用：游客模式的数据只存在本机内存，退出登录自动回到默认计划；登录支持微信一键登录与邮箱验证码。',
    'AI 能力铺到 9 个入口：流式教练对话、每日激励、动作指导、生成 / 优化计划、训练分析、饮食建议、训练调整建议、用量查询。',
    'AI 可自备 Key，也可用平台每日免费额度；训练数据、体重、围度、统计与计算器不依赖 AI 也能用。',
    '数据层 27 张表，Flyway 管理 V1–V17 迁移；后端 Spring Boot 3.5.6 + Java 17 + MyBatis-Plus + MySQL 8.4 + Redis 7.4。',
    '统计按 7 / 30 天窗口给出本周 vs 上周对比、动作组数榜、体重趋势与 PR；可生成 30 天只读分享链接给好友或朋友圈。',
    '健康计算器在本地算 BMI、基础代谢、每日热量与蛋白，展示参考食物和计算公式；小程序端接入微信同声传译插件做语音输入。',
    '5 套配色可切换（赤陶 / 墨蓝 / 苔原 / 暮紫 / 干玫），统一浅色界面。',
  ],
  stack: [
    'Taro 4.2.1',
    'React 18',
    '微信小程序',
    'H5',
    'Tailwind CSS v4',
    'Spring Boot 3.5.6',
    'Java 17',
    'MyBatis-Plus',
    'MySQL 8.4',
    'Redis 7.4',
    'Flyway',
    'SSE',
    'DeepSeek',
  ],
  // src/assets/works/ 下的 8 张手机竖屏截图，按顺序排；留空就显示「截图位」占位
  images: [fitness1, fitness2, fitness3, fitness4, fitness5, fitness6, fitness7, fitness8],
  link: 'https://fitness-plan.ruiyun.online/#/pages/index/index',
  linkLabel: 'fitness-plan.ruiyun.online',
  qr: {
    url: 'https://fitness-plan.ruiyun.online/#/pages/index/index',
    image: fitnessH5Qr,
    label: '扫码打开 H5 版本',
    note: '截图来自微信小程序；H5 与小程序同一套代码，扫码即可在手机打开',
  },
  mpQr: {
    image: sunCode,
    label: '微信扫码打开小程序',
    note: '微信扫一扫，直接打开「练己」小程序',
  },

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

/** 作品区里的其他作品 */
export const otherWorks: WorkItem[] = [
  {
    title: 'AI 基础启蒙',
    subtitle: 'Transformer Explorer · 30 分钟看懂 Transformer',
    desc: '输入一句话，跟着动画走完 11 步：文字怎么变成数字、Attention 怎么盯住上下文、模型怎么预测下一个词。',
    points: [
      '11 步交互式演示：Tokenizer → Embedding → Position → QKV → Attention → Attention Matrix → Multi-Head → Feed Forward → LayerNorm → Residual → Output。',
      '矩阵乘法、Softmax、Attention、位置编码全部手写实现，零 AI 库依赖，每行代码都能看懂。',
      '每一步配自动播放动画、SVG 连线图 / 可点击热力图，以及解释「为什么需要它、没有它会怎样」的右侧面板。',
    ],
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'Vite', 'UnoCSS', 'SVG'],
    link: 'https://transformer.ruiyun.online/',
    linkLabel: 'transformer.ruiyun.online',
  },
  {
    title: 'mapping-image-multi-function',
    subtitle: '图片 URL 转 Base64 与 Base64 压缩 · npm 开源工具包',
    desc: '浏览器端的小工具包：把图片 URL 转成 Base64、对已有 Base64 图片按宽高与质量重新压缩，基于 Canvas 实现。',
    points: [
      '封装 imageUrlToBase64 / photoCompress 两个 API，支持指定输出宽高、质量和 MIME 类型。',
      '2020 年发布至今 8 个版本，MIT 协议开源，npm 周下载 50+。',
    ],
    stack: ['JavaScript', 'Canvas', 'npm'],
    link: 'https://www.npmjs.com/package/mapping-image-multi-function',
    linkLabel: 'npmjs.com · mapping-image-multi-function',
  },
]

/** 作品区的 GitHub 二维码：喜欢的话欢迎点星 */
export const githubProfile = {
  url: 'https://github.com/cv-r',
  image: githubQr,
  label: 'GitHub · cv-r',
  note: '喜欢的话，欢迎给作者的项目点个星星 ⭐',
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
  /** 站内系列页路由 */
  route: string
  /** 外链地址：有值时卡片直接跳外链（Vue / React 源码跳 GitHub） */
  href?: string
  /** 有章节进度就画进度条，没有就退化成 badge 文案 */
  chapterCount?: number
  doneCount?: number
  badge?: string
}

export const seriesList: SeriesMeta[] = [
  {
    code: 'AI',
    title: 'AI 学习资源',
    subtitle: '市面上值得看的 AI 教程',
    desc: '官方文档、开源课程、系统课与中文资源，按类别整理的一份清单。',
    route: '/series/ai-learn',
    badge: '精选教程 · 持续更新',
  },
  {
    code: 'VUE',
    title: 'Vue 3 源码',
    subtitle: '从 0 到 1，逐行读一遍源码',
    desc: '响应式、虚拟 DOM、Diff、编译器，每章读一个模块。点击直达 Vue 3 源码仓库。',
    route: '/series/vue-source',
    href: 'https://github.com/vuejs/core',
    chapterCount: 12,
    doneCount: 10,
  },
  {
    code: 'REACT',
    title: 'React 源码',
    subtitle: '从 0 到 1，读 React 的渲染与调度',
    desc: 'JSX、Fiber、Reconciler、Hooks、Scheduler 的阅读记录。点击直达 React 源码仓库。',
    route: '/series/react-source',
    href: 'https://github.com/facebook/react',
    chapterCount: 13,
    doneCount: 8,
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
   AI 学习资源 —— 博客页 AI 卡片点进去的精选教程清单
   ============================================================ */
export interface AiResource {
  title: string
  /** 来源 / 出品方 */
  source: string
  desc: string
  url: string
}

export interface AiResourceGroup {
  group: string
  items: AiResource[]
}

export const aiResources: AiResourceGroup[] = [
  {
    group: '官方文档 / OFFICIAL',
    items: [
      {
        title: 'Claude 官方文档',
        source: 'Anthropic',
        desc: 'Claude API、Prompt 工程、工具调用（Tool Use）与 Agent 开发的一手文档，更新最快。',
        url: 'https://docs.claude.com/',
      },
      {
        title: 'Claude Code 文档',
        source: 'Anthropic',
        desc: 'Claude Code 的安装、CLAUDE.md、Hooks、子代理、MCP 与 Skills 的官方说明。',
        url: 'https://docs.claude.com/en/docs/claude-code/overview',
      },
      {
        title: 'OpenAI Cookbook',
        source: 'OpenAI',
        desc: '官方示例仓库：RAG、函数调用、结构化输出、评估等常见做法的可运行代码。',
        url: 'https://cookbook.openai.com/',
      },
      {
        title: 'Prompt Engineering Guide',
        source: 'OpenAI',
        desc: '官方提示词工程指南：六大策略 + 实战示例，适合当工具书随时翻。',
        url: 'https://platform.openai.com/docs/guides/prompt-engineering',
      },
    ],
  },
  {
    group: '开源课程 / COURSES',
    items: [
      {
        title: 'Anthropic Courses',
        source: 'Anthropic · GitHub',
        desc: 'Anthropic 官方开源课程：Prompt 工程、工具调用、Claude Code 实战，带练习和答案。',
        url: 'https://github.com/anthropics/courses',
      },
      {
        title: 'LLM Course',
        source: 'Hugging Face',
        desc: '免费开源的大模型课程：Transformer、微调、量化、部署，章节和代码都齐全。',
        url: 'https://huggingface.co/learn/llm-course',
      },
      {
        title: 'Short Courses',
        source: 'DeepLearning.AI',
        desc: '吴恩达团队的短课合集：Prompt、RAG、Agent、微调，一小时左右一门，偏动手。',
        url: 'https://www.deeplearning.ai/short-courses/',
      },
      {
        title: 'Generative AI for Beginners',
        source: 'Microsoft · GitHub',
        desc: '21 课生成式 AI 入门：从概念到 Prompt、RAG、微调，附代码与课程结构。',
        url: 'https://github.com/microsoft/generative-ai-for-beginners',
      },
      {
        title: 'AI Agents for Beginners',
        source: 'Microsoft · GitHub',
        desc: '面向开发者的 Agent 入门课：Agent 设计模式、工具调用、多 Agent 协作。',
        url: 'https://github.com/microsoft/ai-agents-for-beginners',
      },
    ],
  },
  {
    group: '系统课程 / CLASSIC',
    items: [
      {
        title: 'Neural Networks: Zero to Hero',
        source: 'Andrej Karpathy',
        desc: '从反向传播手写起，一路做到 GPT——视频 + 代码，讲透大模型底层。',
        url: 'https://karpathy.ai/zero-to-hero.html',
      },
      {
        title: 'Practical Deep Learning for Coders',
        source: 'fast.ai',
        desc: '面向程序员的实战深度学习课：先跑起来，再回头补原理，免费且配套 Notebook。',
        url: 'https://course.fast.ai/',
      },
      {
        title: 'Machine Learning Crash Course',
        source: 'Google',
        desc: 'Google 官方机器学习入门：概念、TensorFlow 实操与交互练习，体系完整。',
        url: 'https://developers.google.com/machine-learning/crash-course',
      },
      {
        title: 'Prompt Engineering Guide',
        source: 'DAIR.AI · 中文版',
        desc: '开源提示词工程指南，零样本、思维链、RAG 等技巧都有中文翻译和论文出处。',
        url: 'https://www.promptingguide.ai/zh',
      },
    ],
  },
  {
    group: '中文资源 / 中文教程',
    items: [
      {
        title: '动手学深度学习',
        source: '李沐 等',
        desc: '开源中文教材 + 配套视频，从线性回归讲到注意力机制，代码可跑。',
        url: 'https://zh.d2l.ai/',
      },
      {
        title: '生成式 AI 导论',
        source: '李宏毅 · 台大',
        desc: '台大公开课，用最直白的方式讲清大模型原理、训练与 Agent 应用。',
        url: 'https://speech.ee.ntu.edu.tw/~hylee/genai/2024-spring.php',
      },
      {
        title: '神经网络系列',
        source: '3Blue1Brown',
        desc: '可视化讲神经网络、反向传播与 Transformer，建立直觉的第一站。',
        url: 'https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi',
      },
      {
        title: 'Machine Learning',
        source: '吴恩达 · Coursera',
        desc: '经典机器学习入门课，配套中文字幕，数学直觉和工程实践兼顾。',
        url: 'https://www.coursera.org/learn/machine-learning',
      },
    ],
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
