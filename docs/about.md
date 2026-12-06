---
description: 关于 DeepStudent：开源、本地优先的 AI 学习工作台（AGPL-3.0），Electron 45 / Capacitor 8.6 / WebUI & PWA / Cordis 4 双内核插件架构、系统组成、开源仓库与联系方式。
---

# 关于 DeepStudent

## 项目定位

**只专注学习本身就够了，剩下的都交给我。**

DeepStudent 是开源、本地优先的 AI 学习工作台（AGPL-3.0），采用 **Electron 45（桌面端）+ Capacitor 8.6（移动端）+ WebUI & PWA + Cordis 4 双内核插件架构**，支持 macOS、Windows、Linux、Android 以及自托管浏览器 / PWA（iOS 可通过 Xcode 自构建）。它的学习 Agent 可直接操作学习桌面上的每一个应用：笔记、思维导图、音视频、题目集、闪卡与待办都由它直接读写，整理、讲解、出题、制卡和复习安排可交给它完成。

## 核心理念

### 1) 能动手
说一句话，学习 Agent 即可打开对应的应用，完成写笔记、建思维导图、整理音视频讲义、出题、制卡、排复习、建待办与调研，结果直接写进应用，还能在对话中生成交互式组件辅助理解。

### 2) 可托付
长任务与 Super 并行子代理会话可跨轮自动推进；每一步操作按风险分级审批，笔记与学习桌面上的改动可撤销，回答中的引用可回溯到原文页码或视频时间戳。

### 3) 数据在本机
资料、笔记、索引与聊天记录默认保存在本机；调用模型、外部搜索、MCP 或开启云同步时，相应请求才会发往你配置的服务。源码以 AGPL-3.0 开放，可自行核对与自托管部署。

## 系统组成

- **学习桌面**：收纳 12 个原生学习应用（提供 16 个常用桌面启动入口），以独立窗口并排摆放，支持 Liquid Glass 自适应表面、边缘半屏平铺与四套学习流预设；
- **学习 Agent 与本地 CLI 协同**：对话中的执行者，支持**生成式 UI**、**Memory v2 长期记忆**（固定规则与学习者画像双区 + 引用标注）与 **Super 会话**（并行子代理），桌面端还可原生调用本机 **Claude Code / Codex CLI / OpenCode / Pi Agent / Antigravity CLI / DeepSeek Harness**；
- **资源库**：教材、笔记、音视频、题目与文档统一入库（支持 `.xmind` / `.zip` 只读预览），建立本地全文与向量检索索引及跨应用引用；
- **学习应用**：对话、资源库、音视频、教材阅读、笔记、思维导图、题目集、闪卡（含制卡与模板）、作文批改、翻译、待办与番茄钟、技能与插件工坊；
- **技能、MCP 与 Plugin v2 生态**：内置 **59 个技能**，可安装社区技能或接入 MCP 服务器，支持零代码 **`.dspack` 学习包**，并可通过 **AI 插件工坊**制作、校验与热加载 `.dstuplugin` 扩展；
- **设置与数据治理**：**15 家预置模型供应商**（支持一键 API Key 自动配置及从 CC Switch / Magpie / OpenCode / Claude Code / Codex 导入）、**Sync V5** 加密云同步、恢复前自动安全快照与审计。

## 开源与共建

- **主项目仓库**：[deep-student](https://github.com/helixnow/deep-student)
- **架构与开发者文档**：[架构与开发者文档](developers.md)
- **网站仓库**：[ds-web](https://github.com/BA7MLV/ds-web)
- **社区交流**：[QQ群（310134919）](https://qm.qq.com/q/1lTUkKSaB6)

欢迎通过 Issue / PR 参与共建，帮助我们持续校准产品与文档。

- **改进调研问卷**：[填写问卷](https://wj.qq.com/s2/25820904/035b/)，帮助我们了解你的需求与建议

## 联系方式

- **邮件**：support@deepstudent.cn
- **小红书**：[DeepStudent 官方账号](https://www.xiaohongshu.com/user/profile/648898bb0000000012037f8f)
