import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'

import messages from '../docs/.vitepress/theme/i18n/messages/index.js'
import {
  CHAPTERS,
  EN_CHAPTERS,
  buildHeadingSlugIndex,
  describe,
  resolveAnchor,
  transform,
  transformEn,
  vitepressSlugify
} from '../scripts/sync-user-guide.mjs'

const DOCS = new URL('../docs/', import.meta.url)
const guide = JSON.parse(readFileSync(new URL('.vitepress/data/user-guide.json', DOCS), 'utf8'))
const guideEn = JSON.parse(readFileSync(new URL('.vitepress/data/user-guide-en.json', DOCS), 'utf8'))
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))

/** 站内网址 → 对应的源文件（cleanUrls：/x → x.md，/x/ → x/index.md） */
const pageExists = (path) => {
  const clean = path.split('#')[0].replace(/^\//, '')
  if (!clean || clean.endsWith('/')) return existsSync(new URL(`${clean}index.md`, DOCS))
  return existsSync(new URL(`${clean.replace(/\.md$/, '')}.md`, DOCS))
}

const markdownFiles = (dir) => readdirSync(new URL(dir, DOCS), { withFileTypes: true }).flatMap((entry) => {
  const rel = `${dir}${entry.name}`
  if (entry.isDirectory()) return ['plans', 'public', 'node_modules', '.vitepress'].includes(entry.name) ? [] : markdownFiles(`${rel}/`)
  return entry.name.endsWith('.md') ? [rel] : []
})

/**
 * 用户指南由 scripts/sync-user-guide.mjs 从主仓库同步：
 * data/user-guide.json 里登记的每一页都得真的写出来了，侧栏才不会指向空页。
 */
test('every synced guide page in the sidebar data exists', () => {
  for (const { path, file } of guide.pages) assert.ok(pageExists(path), `${file} → ${path} 没有写出来`)
  for (const group of guide.groups) {
    for (const item of group.items) assert.ok(pageExists(item.link), `侧栏「${item.text}」→ ${item.link} 不存在`)
  }
  assert.equal(guideEn.pages.length, 7, '英文用户指南应包含总览 + 6 章')
  for (const { path, file } of guideEn.pages) assert.ok(pageExists(path), `EN ${file} → ${path} 没有写出来`)
  for (const group of guideEn.groups) {
    for (const item of group.items) assert.ok(pageExists(item.link), `英文侧栏「${item.text}」→ ${item.link} 不存在`)
  }
})

test('synced pages say where they come from and do not offer an edit link that would be overwritten', () => {
  for (const { path } of guide.pages) {
    const clean = path.replace(/^\//, '')
    const file = clean.endsWith('/') ? `${clean}index.md` : `${clean}.md`
    const source = readFileSync(new URL(file, DOCS), 'utf8')
    assert.match(source, /^---\n[\s\S]*?editLink: false[\s\S]*?\n---/, `${file} 缺 editLink: false`)
    assert.match(source, /本页同步自主仓库/, `${file} 缺出处`)
  }
  for (const { path } of guideEn.pages) {
    const clean = path.replace(/^\//, '')
    const file = clean.endsWith('/') ? `${clean}index.md` : `${clean}.md`
    const source = readFileSync(new URL(file, DOCS), 'utf8')
    assert.match(source, /^---\n[\s\S]*?editLink: false[\s\S]*?\n---/, `${file} missing editLink: false`)
    assert.match(source, /This page is synced from/, `${file} missing source credit`)
  }
})

/** 站内所有指向用户指南 / 快速上手的链接都要有落点（含首页功能区每个场景的「了解更多」） */
test('links into the guide resolve to real pages', () => {
  const broken = []
  for (const file of markdownFiles('')) {
    const source = readFileSync(new URL(file, DOCS), 'utf8')
    for (const [, target] of source.matchAll(/\]\((\/(?:(?:en\/)?user-guide\/[^)\s]*|(?:en\/)?start(?:#[^)\s]*)?))\)/g)) {
      if (!pageExists(target)) broken.push(`${file} → ${target}`)
    }
  }
  for (const [locale, words] of Object.entries(messages)) {
    for (const scene of words.home.features.scenes) {
      if (!pageExists(scene.link)) broken.push(`${locale} 功能区「${scene.tab}」→ ${scene.link}`)
    }
  }
  assert.deepEqual(broken, [])
})

/** 文档正文引用的站内配图必须真实落在 docs/public/ 下 */
test('every local image referenced in documentation exists on disk', () => {
  const missing = []
  for (const file of markdownFiles('')) {
    const source = readFileSync(new URL(file, DOCS), 'utf8')
    for (const [, target] of source.matchAll(/!\[[^\]]*\]\((\/img\/[^)\s]+)\)/g)) {
      const clean = target.split(/[?#]/)[0].replace(/^\//, '')
      if (!existsSync(new URL(`public/${clean}`, DOCS))) missing.push(`${file} → ${target}`)
    }
  }
  assert.deepEqual(missing, [])
})

/** 旧版用户指南的网址被外链和搜索引擎收录过，全部 301 到新页，落点必须存在 */
test('every retired guide URL redirects to a page that exists', () => {
  const retired = [
    'README', '01-chat-v2', '02-learning-hub', '02-learning-hub-assets/01-notes',
    '02-learning-hub-assets/02-textbooks', '02-learning-hub-assets/03-question-bank',
    '02-learning-hub-assets/04-translation-essay', '02-learning-hub-assets/05-mindmap',
    '03-chatanki', '04-settings', '05-data-management', '06-command-palette', '07-skills',
    '08-todo-pomodoro', '09-memory'
  ].map((name) => `/user-guide/${name}`)
  for (const source of retired) {
    const rule = vercel.redirects.find((r) => r.source === source)
    assert.ok(rule, `${source} 没有重定向`)
    assert.equal(rule.permanent, true)
    assert.ok(pageExists(rule.destination), `${source} → ${rule.destination} 不存在`)
  }
})

test('sync-user-guide rewrites GitHub-style cross-chapter and same-page anchors to real VitePress slugs', () => {
  assert.equal(vitepressSlugify('3 分钟考前冲刺'), '_3-分钟考前冲刺')
  assert.equal(vitepressSlugify('本地编程 CLI 配置（桌面端）'), '本地编程-cli-配置-桌面端')
  assert.equal(vitepressSlugify('云端目录的加密标记与「密码不一致」解锁'), '云端目录的加密标记与「密码不一致」解锁')

  const startChapter = CHAPTERS.find((c) => c.file === '01-快速上手.md')
  const modelsChapter = CHAPTERS.find((c) => c.file === '14-模型与供应商配置.md')
  const syncChapter = CHAPTERS.find((c) => c.file === '16-数据管理与云同步.md')
  const indexChapter = CHAPTERS.find((c) => c.file === 'README.md')

  const slugMaps = new Map([
    [startChapter.path, buildHeadingSlugIndex('# 快速上手\n\n### 3 分钟考前冲刺\n### 3 分钟精读 40 页论文\n### 1 分钟安全模式自救\n')],
    [modelsChapter.path, buildHeadingSlugIndex('# 模型\n\n## 本地编程 CLI 配置（桌面端）\n')],
    [syncChapter.path, buildHeadingSlugIndex('# 数据\n\n## 云端目录的加密标记与「密码不一致」解锁\n')]
  ])

  const indexMd = transform(indexChapter, [
    '# 用户指南总览',
    '',
    '> 概览。',
    '',
    '- [考前](./01-快速上手.md#3-分钟考前冲刺)',
    '- [精读](./01-快速上手.md#3-分钟精读-40-页论文)',
    '- [自救](./01-快速上手.md#1-分钟安全模式自救)',
    '- [CLI](./14-模型与供应商配置.md#本地编程-cli-配置桌面端)',
    '```md',
    '[示例](./01-快速上手.md#3-分钟考前冲刺)',
    '```'
  ].join('\n'), slugMaps)

  assert.match(indexMd, /\]\(\/start#_3-分钟考前冲刺\)/)
  assert.match(indexMd, /\]\(\/start#_3-分钟精读-40-页论文\)/)
  assert.match(indexMd, /\]\(\/start#_1-分钟安全模式自救\)/)
  assert.match(indexMd, /\]\(\/user-guide\/models#本地编程-cli-配置-桌面端\)/)
  assert.match(indexMd, /\[示例\]\(\.\/01-快速上手\.md#3-分钟考前冲刺\)/)

  const syncMd = transform(syncChapter, [
    '# 数据管理与云同步',
    '',
    '> 概览。',
    '',
    '## 云端目录的加密标记与「密码不一致」解锁',
    '',
    '见[解锁步骤](#云端目录的加密标记与密码不一致解锁)。'
  ].join('\n'), slugMaps)
  assert.match(syncMd, /\]\(#云端目录的加密标记与「密码不一致」解锁\)/)

  assert.equal(resolveAnchor('#_3-分钟考前冲刺', slugMaps.get(startChapter.path)), '#_3-分钟考前冲刺')
})

test('describe uses 160-char budget for English, prefers sentence/semicolon breaks, and trims trailing slashes', () => {
  const full153 = '# User Guide\n\n> A practical, jargon-free handbook for learners using DeepStudent v0.20.22 across Desktop (Windows / macOS / Linux), Android, and self-hosted WebUI / PWA.'
  assert.equal(
    describe(full153, ' '),
    'A practical, jargon-free handbook for learners using DeepStudent v0.20.22 across Desktop (Windows / macOS / Linux), Android, and self-hosted WebUI / PWA.'
  )

  const twoSentences = '# Guide\n\n> Start with one clean study loop that connects PDF reading, notes, and spaced repetition. Then extend it with Study Packs, local models, and self-hosted WebUI / PWA across devices.'
  assert.equal(
    describe(twoSentences, ' '),
    'Start with one clean study loop that connects PDF reading, notes, and spaced repetition.'
  )

  const trailingSlash = '# Guide\n\n> Configure local backups, encrypted multi-device sync across Desktop, Android, and browser access with self-hosted WebUI / PWA for seamless offline and online study workflows'
  const trimmed = describe(trailingSlash, ' ')
  assert.ok(trimmed.length <= 161)
  assert.doesNotMatch(trimmed, /\/\s*…$/)
})

test('English chapter 06 emits next: false and /user-guide/ pair is synced across nav, language switch, and audit', () => {
  const ch6 = EN_CHAPTERS.find((c) => c.slug === 'sync-backup-mobile-webui')
  const rendered = transformEn(ch6, '# Backups, Sync, Mobile & WebUI/PWA\n\n> Keep your library local first.\n')
  assert.match(rendered, /^---\n[\s\S]*?next: false\n---/)

  const siteNav = readFileSync(new URL('.vitepress/theme/components/SiteNav.vue', DOCS), 'utf8')
  const langSwitch = readFileSync(new URL('.vitepress/theme/components/LanguageSwitch.vue', DOCS), 'utf8')
  const auditScript = readFileSync(new URL('../scripts/audit-site.mjs', import.meta.url), 'utf8')
  assert.match(siteNav, /'\/user-guide\/'[\s\S]*'\/en\/user-guide\/'/)
  assert.match(langSwitch, /'\/user-guide\/':\s*\{\s*root:\s*'\/user-guide\/',\s*en:\s*'\/en\/user-guide\/'\s*\}/)
  assert.match(langSwitch, /'\/en\/user-guide\/':\s*\{\s*root:\s*'\/user-guide\/',\s*en:\s*'\/en\/user-guide\/'\s*\}/)
  assert.match(auditScript, /\['user-guide\/index\.html',\s*'en\/user-guide\/index\.html'\]/)
})
