---
description: 了解 DeepStudent 的学习桌面、学习 Agent、生成式 UI、音视频学习、FSRS-6 闪卡、AI 插件工坊与 WebUI/PWA 自托管，以及本地存储与 15 家预置模型服务等使用前提。
---

# 什么是 DeepStudent

![DeepStudent 学习桌面主界面：AI 对话与思维导图、题目集与 FSRS-6 闪卡多窗口并排协作](/img/guide/study-desktop-hero.webp)

::: tip 一句话介绍
DeepStudent 是开源、本地优先的 AI 学习工作台。它的主角是能直接操作学习桌面各个应用的学习 Agent——说一句话，它就会替你读资料、记笔记、画导图、出题、制卡与安排复习，数据默认保存在你自己的设备上。
:::

## 它能帮你做什么

- **学习桌面与学习 Agent**：12 个原生学习应用在[学习桌面](/user-guide/workbench)中以独立窗口并排摆放。学习 Agent 可在 Ask / Plan / Craft 分级审批下直接打开应用、写笔记、建导图、出题、制卡与跨轮推进长任务，并能在对话里直接渲染交互式讲解卡片与隔离沙箱演示；桌面端还支持原生调用本机 **Claude Code、Codex CLI、OpenCode、Pi Agent、Antigravity CLI、DeepSeek Harness** 等编程 CLI（`@handle`、`/swarm`、`/handoff`）。
- **围绕资料深度阅读**：导入 PDF、Word、EPUB 与笔记即可提问（同时支持 `.xmind` 多画布与 `.zip` 清单只读预览），回答附带原文页码；内置阅读器支持 AI 论文导读、五色语义高亮、框选区域提问、PDF 页码跨应用反链与划词联动。
- **音视频陪学**：网课、讲座与录音自动转写为带时间戳的字幕，粘贴 B 站链接即可导入字幕并在应用内播放；支持课中检查点、图文讲义、点击时间戳回跳与页内直接制卡。
- **整理与沉淀知识**：双链 Markdown 笔记、思维导图（导图与大纲双视图，背诵模式一键遮住要点），以及透明可控的 **Memory v2 长期记忆**（区分「固定交互规则」与「学习者画像」，每条回答底部均标注所引用的记忆并支持版本回退）。
- **刷题、闪卡与复习**：AI 识别录题、13 种题型与 9 种练习模式、持久化试卷与跨题目集错题本；题目集与闪卡统一采用 **FSRS-6** 间隔重复排程与考前冲刺，支持对话式 Anki 制卡、同步本机 Anki 或导出 `.apkg`。
- **语言学习与专注节奏**：全文与逐段对照翻译工作台、10 种内置考试标准的作文批改，以及待办清单、番茄钟与学习统计中心。
- **技能、MCP 与 Plugin v2 生态**：内置 59 个技能，支持接入 MCP 外部工具，提供零代码 **`.dspack` 学习包**，并可在[AI 插件工坊](/user-guide/plugin-workshop)里用自然语言制作、编译校验与热加载 `.dstuplugin` 扩展。

从导入资料到复习复盘，所有应用都由同一个学习 Agent 串联起来：需要整理、出题或制卡时，不必在多个软件之间反复复制粘贴。

## 使用前需要知道

- **自备模型服务**：DeepStudent 本身不内置云端模型，需要接入你自己配置的模型服务。应用预置了 **15 家**模型供应商（DeepSeek、SiliconFlow、OpenAI 等，含 DeepSeek 官方应用能力），支持自定义接口、免密钥本地模型（如 Ollama），以及从 **CC Switch（含 `ccswitch://` 深链）、Magpie、OpenCode、Claude Code、Codex** 一键导入配置；首次打开的欢迎弹窗自带「一键 API Key 自动配置」，约 1 分钟即可跑通。详见 [快速上手](start.md)。
- **数据本地优先，但不等于完全离线**：资料、笔记、聊天记录与索引默认保存在本机，密钥加密存储。使用 AI 对话与检索时，所需内容会发送给你配置的模型服务；主动启用联网搜索、MCP 工具或云同步时，也会连接你配置的对应服务。
- **费用说明**：软件免费开源（AGPL-3.0），第三方模型服务商可能按用量收费，具体以所选服务商的计费规则为准。
- **支持平台**：提供 macOS、Windows、Linux 与 Android 客户端，也可在装有 Node.js 24+ 的电脑或服务器上自托管 **WebUI & PWA**，通过浏览器或手机主屏幕访问（见 [WebUI 与 PWA 自托管](/user-guide/webui-pwa)）；iOS 暂无官方安装包，需通过 Xcode 自行构建。

## 从这里开始

- 📥 [下载与安装](download.md)
- 🚀 [快速上手](start.md) — 10 分钟跑通配模型、导资料与生成第一个学习产物
- 📖 [用户指南总览](/user-guide/) — 按模块查阅全部 21 章功能说明
- ❓ [常见问题](A-Q.md)

## 社区与反馈

- 关注我们的小红书账号：[小红书](https://www.xiaohongshu.com/user/profile/648898bb0000000012037f8f)
- 加入我们的社群：[QQ群（310134919）](https://qm.qq.com/q/1lTUkKSaB6)
- 参与改进调研：[DeepStudent 改进问卷](https://wj.qq.com/s2/25820904/035b/)
- 开源仓库：[helixnow/deep-student](https://github.com/helixnow/deep-student)（AGPL-3.0）
