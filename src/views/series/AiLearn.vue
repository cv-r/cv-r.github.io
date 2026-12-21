<script setup lang="ts">
import SeriesPage from '../../components/SeriesPage.vue'
import type { Chapter } from '../../data/content'

const chapters: Chapter[] = [
  { num: 1,  title: '认知觉醒：什么是 AI Native 开发',        desc: '从「AI 辅助写代码」到「AI 驱动开发」的思维转变，理解 AI Native 工程师的核心竞争力。', status: 'done' },
  { num: 2,  title: '工欲善其事：Claude Code 从安装到精通',    desc: '环境配置、CLI 基本用法、项目级配置 CLAUDE.md、Hooks 系统，把 Claude Code 变成你的第二大脑。', status: 'done' },
  { num: 3,  title: 'Cursor 完全指南：AI IDE 的正确打开方式',  desc: 'Tab 补全、内联对话、Composer、Rules for AI、上下文管理，让你的 IDE 会思考。', status: 'done' },
  { num: 4,  title: 'MCP 协议：连接 AI 与万物的桥梁',           desc: '理解 Model Context Protocol 的设计哲学，手写一个 MCP Server，接入外部工具和数据源。', status: 'writing' },
  { num: 5,  title: 'Prompt 工程实战：好问题胜过好答案',        desc: '角色设定、分步指令、示例驱动、链式思考——写出让 AI 一次就懂你的 Prompt。', status: 'done' },
  { num: 6,  title: 'Skills & Slash Commands：封装你的 AI 技能', desc: '把高频操作封装成可复用的 Skill，搭建属于自己的 AI 快捷键体系。', status: 'writing' },
  { num: 7,  title: 'AI Agent 编排：多智能体协作工作流',         desc: '从单 Agent 到多 Agent 协同——Workflow、Pipeline、Loop-until-dry 模式实战。', status: 'soon' },
  { num: 8,  title: 'AI 辅助架构设计：从需求到方案',              desc: '用 AI 做技术选型、系统设计评审、风险识别，让架构决策有据可依。', status: 'soon' },
  { num: 9,  title: 'AI + TDD：先写测试再让 AI 实现',            desc: '测试驱动 + AI 生成的结合：Red-Green-Refactor 循环在 AI 时代的新玩法。', status: 'soon' },
  { num: 10, title: 'AI Coding 全流程实战：一个项目看全貌',       desc: '从需求分析 → 代码生成 → 重构 → 测试 → 部署，完整走一遍 AI Native 项目。', status: 'soon' },
  { num: 11, title: '团队推广指南：让 AI 成为团队基础设施',        desc: '如何说服团队、制定 AI Coding 规范、Code Review 策略、效率度量与持续优化。', status: 'soon' },
]
</script>

<template>
  <SeriesPage
    code="AI"
    title="AI 学习路径"
    subtitle="从 0 到 1 的 AI 开发笔记"
    intro="记录了我在实际项目里使用 AI 的过程。从工具链、Prompt 工程，到还没写完的多 Agent 部分，按主题分成 11 章。"
    :chapters="chapters"
  />
</template>
