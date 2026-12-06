/**
 * 用户指南同步：主仓库 deep-student 的 docs/user-guide 是唯一来源，这里把它转成官网页面。
 *
 * 为什么在主仓库写：开发改功能时文档就在旁边，能一起改、一起评审；官网这边只管网址和排版。
 * 官网原来那套 user-guide 就是两边各写一份，8/30 以后再没人同步，和应用越差越远。
 *
 * 做的事：
 *   · 章节文件（01-快速上手.md …）换成干净网址（/start、/user-guide/chat …），映射见 CHAPTERS；
 *     快速上手沿用 /start，首页「快速上手」按钮和打点都指着它
 *   · 章与章之间的相对链接改成站内网址，主仓库里别的文件改成 GitHub 地址
 *   · 补 frontmatter：description 取标题下那段引言；editLink 关掉 —— 这些页在官网改了会被下次同步覆盖，
 *     页尾改放一行出处，指回主仓库的源文件
 *   · 去掉章末给维护者看的 HTML 注释（调研基线之类）
 *   · 侧栏分组和来源提交写进 docs/.vitepress/data/user-guide.json，config.js 读它拼侧栏
 *   · docs/user-guide/ 整个目录归这个脚本管：每次清空重写，删掉的章节不会残留
 *
 * 用法：
 *   node scripts/sync-user-guide.mjs --from ~/code/deep-student   # 从本地主仓库
 *   node scripts/sync-user-guide.mjs [--ref main]                  # 从 GitHub 公开仓库
 * 同步后跑 npm test：tests/user-guide.test.mjs 会检查站内链接都有落点、旧网址都有重定向。
 */
import { execFileSync } from 'node:child_process'
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DOCS = join(ROOT, 'docs')
const GUIDE_DIR = join(DOCS, 'user-guide')
const GUIDE_EN_DIR = join(DOCS, 'en/user-guide')
const GUIDE_IMG_DIR = join(DOCS, 'public/img/user-guide')
const GUIDE_IMG_EN_DIR = join(DOCS, 'public/img/user-guide/en')
const PUBLIC_GUIDE_DIR = join(DOCS, 'public/img/guide')
const DATA_FILE = join(DOCS, '.vitepress/data/user-guide.json')
const DATA_EN_FILE = join(DOCS, '.vitepress/data/user-guide-en.json')
const LLMS_FILE = join(DOCS, 'public/llms.txt')
const SITE_ORIGIN = 'https://deepstudent.cn'
const SHOTS_FILE = join(DOCS, '.vitepress/data/guide-shots.json')
const SHOTS_EN_FILE = join(DOCS, '.vitepress/data/guide-shots-en.json')
const REPO = 'helixnow/deep-student'
const SOURCE_DIR = 'docs/user-guide'
const SOURCE_EN_DIR = `${SOURCE_DIR}/en`
const SOURCE_IMG_DIR = `${SOURCE_DIR}/images`
const SOURCE_IMG_EN_DIR = `${SOURCE_IMG_DIR}/en`
const IGNORED_FILES = new Set(['question-authoring-v2-en.md'])
const IMAGE_EXT = /\.(?:webp|png|jpe?g|gif|svg)$/i

/** 源文件 → 网址与侧栏位置。顺序就是侧栏顺序；group 为空的不进分组（快速上手、学习桌面由 config.js 放进「开始」） */
export const CHAPTERS = [
  { file: 'README.md', path: '/user-guide/', out: 'user-guide/index.md', title: '用户指南总览' },
  { file: '01-快速上手.md', path: '/start', out: 'start.md', title: '快速上手' },
  { file: '18-学习桌面.md', slug: 'workbench', title: '学习桌面' },
  { file: '02-AI对话与会话管理.md', slug: 'chat', title: 'AI 对话与会话管理', group: '对话与调研' },
  { file: '03-深度调研与智能记忆.md', slug: 'research-memory', title: '深度调研与智能记忆', group: '对话与调研' },
  { file: '04-学习资源中心.md', slug: 'learning-hub', title: '资源库', group: '资料与阅读' },
  { file: '05-文档阅读与翻译.md', slug: 'reading-translation', title: '文档阅读与翻译', group: '资料与阅读' },
  { file: '19-音视频.md', slug: 'media', title: '音视频', group: '资料与阅读' },
  { file: '06-论文搜索.md', slug: 'paper-search', title: '论文搜索', group: '资料与阅读' },
  { file: '07-笔记.md', slug: 'notes', title: '笔记', group: '笔记与创作' },
  { file: '08-思维导图.md', slug: 'mindmap', title: '思维导图', group: '笔记与创作' },
  { file: '09-作文批改.md', slug: 'essay', title: '作文批改', group: '笔记与创作' },
  { file: '10-效率工具.md', slug: 'productivity', title: '待办、番茄钟与命令面板', group: '笔记与创作' },
  { file: '11-题库与练习.md', slug: 'question-bank', title: '题目集与练习', group: '练习与记忆' },
  { file: '12-Anki制卡与模板.md', slug: 'anki', title: 'Anki 制卡与模板', group: '练习与记忆' },
  { file: '13-闪卡复习.md', slug: 'flashcards', title: '闪卡复习', group: '练习与记忆' },
  { file: '14-模型与供应商配置.md', slug: 'models', title: '模型与供应商配置', group: '配置与数据' },
  { file: '15-技能与MCP扩展.md', slug: 'skills-mcp', title: '技能与 MCP 扩展', group: '配置与数据' },
  { file: '16-数据管理与云同步.md', slug: 'data-sync', title: '数据管理与云同步', group: '配置与数据' },
  { file: '20-AI插件工坊与插件管理.md', slug: 'plugin-workshop', title: 'AI 插件工坊与插件管理', group: '配置与数据' },
  { file: '17-移动端指南.md', slug: 'mobile', title: '移动端指南', group: '多端与自托管' },
  { file: '21-WebUI与PWA自托管.md', slug: 'webui-pwa', title: 'WebUI 与 PWA 自托管', group: '多端与自托管' }
].map((chapter) => chapter.slug
  ? { ...chapter, path: `/user-guide/${chapter.slug}`, out: `user-guide/${chapter.slug}.md` }
  : chapter)

/** 英文用户指南（docs/user-guide/en/）→ /en/user-guide/ 路由与侧栏位置 */
export const EN_CHAPTERS = [
  { file: 'README.md', path: '/en/user-guide/', out: 'en/user-guide/index.md', title: 'User Guide Overview' },
  { file: '01-quickstart.md', slug: 'quickstart', title: '01 · Quickstart & 3-Min Workflows', group: 'English User Guide' },
  { file: '02-chat-and-memory-v2.md', slug: 'chat-and-memory-v2', title: '02 · AI Chat, Study Spaces & Memory v2', group: 'English User Guide' },
  { file: '03-pdf-notes-media-study-loop.md', slug: 'pdf-notes-media-study-loop', title: '03 · PDF, Notes, Lectures & Translation', group: 'English User Guide' },
  { file: '04-flashcards-exams-fsrs.md', slug: 'flashcards-exams-fsrs', title: '04 · Flashcards, FSRS-6 & Question Sets', group: 'English User Guide' },
  { file: '05-plugins-v2-and-safe-mode.md', slug: 'plugins-v2-and-safe-mode', title: '05 · Plugins v2, Study Packs & Safe Mode', group: 'English User Guide' },
  { file: '06-sync-backup-mobile-webui.md', slug: 'sync-backup-mobile-webui', title: '06 · Backups, Sync, Mobile & WebUI/PWA', group: 'English User Guide', next: false }
].map((chapter) => chapter.slug
  ? { ...chapter, path: `/en/user-guide/${chapter.slug}`, out: `en/user-guide/${chapter.slug}.md` }
  : chapter)

const args = process.argv.slice(2)
const option = (name) => {
  const at = args.indexOf(name)
  return at >= 0 ? args[at + 1] : undefined
}

async function readLocal(dir) {
  const root = resolve(dir.replace(/^~(?=\/|$)/, process.env.HOME))
  const files = new Map()
  for (const name of await readdir(join(root, SOURCE_DIR))) {
    if (name.endsWith('.md')) files.set(name, await readFile(join(root, SOURCE_DIR, name), 'utf-8'))
  }
  const enFiles = new Map()
  try {
    for (const name of await readdir(join(root, SOURCE_EN_DIR))) {
      if (name.endsWith('.md')) enFiles.set(name, await readFile(join(root, SOURCE_EN_DIR, name), 'utf-8'))
    }
  } catch {
    // 英文指南目录尚未创建时跳过
  }
  const images = new Map()
  const enImages = new Map()
  let shotsManifest = null
  let enShotsManifest = null
  try {
    for (const name of await readdir(join(root, SOURCE_IMG_DIR))) {
      if (IMAGE_EXT.test(name)) images.set(name, await readFile(join(root, SOURCE_IMG_DIR, name)))
      else if (name === 'manifest.json') shotsManifest = JSON.parse(await readFile(join(root, SOURCE_IMG_DIR, name), 'utf-8'))
    }
  } catch {
    // 主仓库尚未创建 images 目录时跳过
  }
  try {
    for (const name of await readdir(join(root, SOURCE_IMG_EN_DIR))) {
      if (IMAGE_EXT.test(name)) enImages.set(name, await readFile(join(root, SOURCE_IMG_EN_DIR, name)))
      else if (name === 'manifest.json') enShotsManifest = JSON.parse(await readFile(join(root, SOURCE_IMG_EN_DIR, name), 'utf-8'))
    }
  } catch {
    // 英文目录尚未创建时跳过
  }
  const commit = execFileSync('git', ['-C', root, 'log', '-1', '--format=%H', '--', SOURCE_DIR], { encoding: 'utf-8' }).trim()
  const dirty = execFileSync('git', ['-C', root, 'status', '--porcelain', '--', SOURCE_DIR], { encoding: 'utf-8' }).trim()
  return { files, enFiles, images, enImages, shotsManifest, enShotsManifest, commit, dirty: Boolean(dirty) }
}

async function readRemote(ref) {
  const api = (path) => fetch(`https://api.github.com/repos/${REPO}/${path}`, {
    headers: { accept: 'application/vnd.github+json', 'user-agent': 'ds-web-sync-user-guide' }
  }).then((response) => {
    if (!response.ok) throw new Error(`GitHub API ${path} → ${response.status}`)
    return response.json()
  })
  const listing = await api(`contents/${SOURCE_DIR}?ref=${encodeURIComponent(ref)}`)
  const files = new Map()
  const enFiles = new Map()
  for (const entry of listing) {
    if (entry.type === 'dir' && entry.name === 'en') {
      const enListing = await api(`contents/${SOURCE_EN_DIR}?ref=${encodeURIComponent(ref)}`)
      for (const enEntry of enListing) {
        if (enEntry.type !== 'file' || !enEntry.name.endsWith('.md')) continue
        const response = await fetch(enEntry.download_url)
        if (!response.ok) throw new Error(`en/${enEntry.name} → ${response.status}`)
        enFiles.set(enEntry.name, await response.text())
      }
      continue
    }
    if (entry.type !== 'file' || !entry.name.endsWith('.md')) continue
    const response = await fetch(entry.download_url)
    if (!response.ok) throw new Error(`${entry.name} → ${response.status}`)
    files.set(entry.name, await response.text())
  }
  const images = new Map()
  const enImages = new Map()
  let shotsManifest = null
  let enShotsManifest = null
  if (listing.some((entry) => entry.type === 'dir' && entry.name === 'images')) {
    const imgListing = await api(`contents/${SOURCE_IMG_DIR}?ref=${encodeURIComponent(ref)}`)
    for (const entry of imgListing) {
      if (entry.type === 'dir' && entry.name === 'en') {
        const enListing = await api(`contents/${SOURCE_IMG_EN_DIR}?ref=${encodeURIComponent(ref)}`)
        for (const enEntry of enListing) {
          if (enEntry.type !== 'file') continue
          if (IMAGE_EXT.test(enEntry.name)) {
            const response = await fetch(enEntry.download_url)
            if (!response.ok) throw new Error(`images/en/${enEntry.name} → ${response.status}`)
            enImages.set(enEntry.name, Buffer.from(await response.arrayBuffer()))
          } else if (enEntry.name === 'manifest.json') {
            const response = await fetch(enEntry.download_url)
            if (!response.ok) throw new Error('images/en/manifest.json → ' + response.status)
            enShotsManifest = await response.json()
          }
        }
        continue
      }
      if (entry.type !== 'file') continue
      if (IMAGE_EXT.test(entry.name)) {
        const response = await fetch(entry.download_url)
        if (!response.ok) throw new Error(`images/${entry.name} → ${response.status}`)
        images.set(entry.name, Buffer.from(await response.arrayBuffer()))
      } else if (entry.name === 'manifest.json') {
        const response = await fetch(entry.download_url)
        if (!response.ok) throw new Error('images/manifest.json → ' + response.status)
        shotsManifest = await response.json()
      }
    }
  }
  const [latest] = await api(`commits?path=${SOURCE_DIR}&sha=${encodeURIComponent(ref)}&per_page=1`)
  return { files, enFiles, images, enImages, shotsManifest, enShotsManifest, commit: latest?.sha ?? '', dirty: false }
}

/** 出处链到 main 上的源文件（要改就去那儿改）；同步自哪个提交记在 data/user-guide.json */
const blobUrl = (file, dir = SOURCE_DIR) => `https://github.com/${REPO}/blob/main/${dir}/${encodeURIComponent(file)}`

/** 与 VitePress（@mdit-vue/shared）一致的标题 slug 计算规则 */
const R_SPECIAL = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g
const R_COMBINING = /[\u0300-\u036F]/g

function stripControlChars(str) {
  let out = ''
  for (let i = 0; i < str.length; i += 1) {
    if (str.charCodeAt(i) > 0x1f) out += str[i]
  }
  return out
}

export function vitepressSlugify(str) {
  return stripControlChars(String(str).normalize('NFKD').replace(R_COMBINING, ''))
    .replace(R_SPECIAL, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
}

/** 归一化锚点键：抹平 GitHub 与 VitePress 对中文标点/括号/前导下划线的差异 */
export function normalizeAnchorKey(raw) {
  return stripControlChars(String(raw).normalize('NFKD').replace(R_COMBINING, ''))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '')
}

function stripHeadingMarkdown(raw) {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/<\/?[A-Za-z][^>]*>/g, '')
    .replace(/(\*\*|__|\*|_)(.*?)\1/g, '$2')
    .trim()
}

/** 提取单页所有 ATX 标题对应的真实 VitePress slug（含重复标题 -1/-2 后缀） */
export function buildHeadingSlugIndex(markdown) {
  const exact = new Set()
  const normalized = new Map()
  const seen = new Map()
  let fence = null
  for (const line of String(markdown).replace(/\r\n/g, '\n').split('\n')) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fenceMatch) {
      if (!fence) fence = fenceMatch[1][0]
      else if (fenceMatch[1][0] === fence) fence = null
      continue
    }
    if (fence) continue
    const match = line.match(/^#{1,6}\s+(.+?)(?:\s+#+\s*)?$/)
    if (!match) continue
    let rawTitle = match[1].trim()
    let customId = null
    const idMatch = rawTitle.match(/\s*\{#([^}\s]+)\}\s*$/)
    if (idMatch) {
      customId = idMatch[1]
      rawTitle = rawTitle.slice(0, idMatch.index).trim()
    }
    const base = customId || vitepressSlugify(stripHeadingMarkdown(rawTitle))
    if (!base) continue
    let slug = base
    if (seen.has(base)) {
      let n = seen.get(base)
      while (exact.has(`${base}-${n}`)) n += 1
      slug = `${base}-${n}`
      seen.set(base, n + 1)
    } else {
      seen.set(base, 1)
    }
    exact.add(slug)
    const key = normalizeAnchorKey(slug)
    if (key && !normalized.has(key)) normalized.set(key, slug)
  }
  return { exact, normalized }
}

/** 将 Markdown 中的 #anchor 按目标页真实 VitePress slug 自动映射 */
export function resolveAnchor(hash, slugIndex) {
  if (!hash || !hash.startsWith('#') || !slugIndex) return hash
  let raw = hash.slice(1)
  try { raw = decodeURIComponent(raw) } catch { /* keep raw */ }
  if (!raw || slugIndex.exact.has(raw)) return hash
  const mapped = slugIndex.normalized.get(normalizeAnchorKey(raw))
  return mapped ? `#${mapped}` : hash
}

/** 仅在围栏代码块外部执行文本改写，避免误伤示例 Markdown */
function rewriteOutsideCodeFences(markdown, replacer) {
  const lines = markdown.split('\n')
  const out = []
  let buf = []
  let fence = null
  const flush = () => {
    if (!buf.length) return
    out.push(replacer(buf.join('\n')))
    buf = []
  }
  for (const line of lines) {
    const fenceMatch = line.match(/^\s*(`{3,}|~{3,})/)
    if (fenceMatch) {
      if (!fence) {
        flush()
        fence = fenceMatch[1][0]
        out.push(line)
      } else if (fenceMatch[1][0] === fence) {
        fence = null
        out.push(line)
      } else {
        out.push(line)
      }
      continue
    }
    if (fence) out.push(line)
    else buf.push(line)
  }
  flush()
  return out.join('\n')
}

/** 标题下第一段引言（> 开头）当 description；没有就取第一段正文 */
export function describe(body, joiner = '') {
  const lines = body.split('\n')
  const start = lines.findIndex((line, i) => i > 0 && line.trim() && !line.startsWith('#'))
  if (start < 0) return ''
  const para = []
  for (let i = start; i < lines.length && lines[i].trim(); i += 1) para.push(lines[i].replace(/^>\s?/, ''))
  const clean = para.join(joiner)
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*`_]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  const limit = joiner === ' ' ? 160 : 150
  if (clean.length <= limit) return clean
  if (joiner === ' ') {
    const cut = clean.slice(0, limit)
    let sentenceEnd = -1
    for (const m of cut.matchAll(/[.!?](?=\s|$)/g)) {
      if (m.index + 1 >= 80) sentenceEnd = m.index + 1
    }
    if (sentenceEnd > 0) return cut.slice(0, sentenceEnd)
    const semiIdx = cut.lastIndexOf(';')
    if (semiIdx >= 80) {
      return `${cut.slice(0, semiIdx).replace(/[\s,;:\-—/]+$/, '')}…`
    }
    const lastSpace = cut.lastIndexOf(' ')
    const base = (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:\-—/]+$/, '')
    return `${base}…`
  }
  return clean.slice(0, limit)
}

/** 标题下第一段引言（> 开头）结束处插入 <GuideDemo />；没有引言就放在标题后面 */
export function insertDemo(body) {
  const lines = body.split('\n')
  const title = lines.findIndex((line) => /^#\s/.test(line))
  if (title < 0) return body
  let at = title + 1
  while (at < lines.length && !lines[at].trim()) at += 1
  if (lines[at]?.startsWith('>')) {
    while (at < lines.length && lines[at].startsWith('>')) at += 1
  } else {
    at = title + 1
  }
  lines.splice(at, 0, '', '<GuideDemo />')
  return lines.join('\n')
}

export function transform(chapter, source, slugMaps = new Map()) {
  const byFile = new Map(CHAPTERS.map((c) => [c.file, c]))
  const selfSlugs = slugMaps.get(chapter.path) ?? buildHeadingSlugIndex(source)
  let body = source
    .replace(/\r\n/g, '\n')
    // 章末给维护者看的注释（调研基线、对齐记录）
    .replace(/\n*<!--[\s\S]*?-->\s*$/g, '\n')
  body = rewriteOutsideCodeFences(body, (chunk) => chunk
    // ](./images/xxx.webp) → ](/img/user-guide/xxx.webp)
    .replace(/\]\((\.\/)?images\/([^)\s]+)\)/g, '](/img/user-guide/$2)')
    // ](./02-AI对话与会话管理.md#锚点) → ](/user-guide/chat#真实slug)；主仓库别的文件 → GitHub
    .replace(/\]\((\.\/)?([^)\s#]+\.md)(#[^)\s]*)?\)/g, (match, _dot, target, hash = '') => {
      if (/^[a-z]+:/i.test(target)) return match
      const linked = byFile.get(decodeURIComponent(target))
      if (linked) return `](${linked.path}${resolveAnchor(hash, slugMaps.get(linked.path))})`
      return `](${new URL(target, `https://github.com/${REPO}/blob/main/${SOURCE_DIR}/`).href}${hash})`
    })
    // 页内锚点 ](#锚点) → ](#真实slug)
    .replace(/\]\((#[^)\s]+)\)/g, (_m, hash) => `](${resolveAnchor(hash, selfSlugs)})`)
    // 防止 Anki/Cloze 的 `{{c1::...}}` / `{{#字段}}` 被 VitePress 当作 Vue 插值编译报错
    .replace(/`([^`\n]*\{\{[^`\n]*\}\}[^`\n]*)`/g, (_m, code) =>
      `<code v-pre>${code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`
    )
  ).trimEnd()
  // 章首引言之后放这一章的功能演示（GuideDemo 按网址找演示，显式关闭 demo 的章节不插入）
  if (chapter.slug && chapter.demo !== false) body = insertDemo(body)
  const description = describe(body).replaceAll('"', '\\"')
  const front = ['---', `description: "${description}"`, 'editLink: false', '---', ''].join('\n')
  const credit = [
    '',
    '---',
    '',
    `> 本页同步自主仓库 [\`${SOURCE_DIR}/${chapter.file}\`](${blobUrl(chapter.file)})。` +
      `发现文档和应用对不上，欢迎在 [GitHub Issues](https://github.com/${REPO}/issues) 反馈。`,
    ''
  ].join('\n')
  return `${front}\n${body}\n${credit}`
}

export function transformEn(chapter, source, slugMaps = new Map()) {
  const enByFile = new Map(EN_CHAPTERS.map((c) => [c.file, c]))
  const zhByFile = new Map(CHAPTERS.map((c) => [c.file, c]))
  const selfSlugs = slugMaps.get(chapter.path) ?? buildHeadingSlugIndex(source)
  let body = source
    .replace(/\r\n/g, '\n')
    // Strip trailing maintainer baseline comments
    .replace(/\n*<!--[\s\S]*?-->\s*$/g, '\n')
  body = rewriteOutsideCodeFences(body, (chunk) => chunk
    // ](../images/en/xxx.webp) or ](./images/en/xxx.webp) → ](/img/user-guide/en/xxx.webp)
    .replace(/\]\((?:\.\.\/|\.\/)?images\/en\/([^)\s]+)\)/g, '](/img/user-guide/en/$1)')
    // Fallback for any shared non-en image under images/
    .replace(/\]\((?:\.\.\/|\.\/)?images\/([^)\s]+)\)/g, '](/img/user-guide/$1)')
    // Rewrite relative .md links: sibling English chapters → /en/user-guide/...;
    // parent Chinese chapters (e.g. ../README.md) → /user-guide/...; other repo files → GitHub
    .replace(/\]\((\.\/)?([^)\s#]+\.md)(#[^)\s]*)?\)/g, (match, _dot, target, hash = '') => {
      if (/^[a-z]+:/i.test(target)) return match
      const decoded = decodeURIComponent(target)
      const linkedEn = enByFile.get(decoded)
      if (linkedEn) return `](${linkedEn.path}${resolveAnchor(hash, slugMaps.get(linkedEn.path))})`
      if (decoded.startsWith('../')) {
        const linkedZh = zhByFile.get(decoded.slice(3))
        if (linkedZh) return `](${linkedZh.path}${resolveAnchor(hash, slugMaps.get(linkedZh.path))})`
      }
      return `](${new URL(target, `https://github.com/${REPO}/blob/main/${SOURCE_EN_DIR}/`).href}${hash})`
    })
    // Same-page anchor ](#anchor) → ](#real-vitepress-slug)
    .replace(/\]\((#[^)\s]+)\)/g, (_m, hash) => `](${resolveAnchor(hash, selfSlugs)})`)
    // Prevent Anki/Cloze `{{c1::...}}` from being parsed as Vue interpolation
    .replace(/`([^`\n]*\{\{[^`\n]*\}\}[^`\n]*)`/g, (_m, code) =>
      `<code v-pre>${code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code>`
    )
  ).trimEnd()
  const description = describe(body, ' ').replaceAll('"', '\\"')
  const frontLines = ['---', `description: "${description}"`, 'editLink: false']
  if (chapter.next === false) frontLines.push('next: false')
  frontLines.push('---', '')
  const front = frontLines.join('\n')
  const credit = [
    '',
    '---',
    '',
    `> This page is synced from [\`${SOURCE_EN_DIR}/${chapter.file}\`](${blobUrl(chapter.file, SOURCE_EN_DIR)}) in the main repository. ` +
      `If something does not match the app, please report it on [GitHub Issues](https://github.com/${REPO}/issues).`,
    ''
  ].join('\n')
  return `${front}\n${body}\n${credit}`
}

async function main() {
  const from = option('--from')
  const ref = option('--ref') || 'main'
  const { files, enFiles, images, enImages, shotsManifest, enShotsManifest, commit, dirty } = from ? await readLocal(from) : await readRemote(ref)

  const missing = CHAPTERS.filter((c) => !files.has(c.file)).map((c) => c.file)
  if (missing.length) throw new Error(`主仓库里找不到：${missing.join('、')}（CHAPTERS 要跟着改）`)
  const unmapped = [...files.keys()].filter((name) => !IGNORED_FILES.has(name) && !CHAPTERS.some((c) => c.file === name))
  if (unmapped.length) throw new Error(`主仓库新增了章节，还没配网址：${unmapped.join('、')}`)

  const missingEn = EN_CHAPTERS.filter((c) => !enFiles.has(c.file)).map((c) => c.file)
  if (missingEn.length) throw new Error(`主仓库英文指南里找不到：${missingEn.join('、')}（EN_CHAPTERS 要跟着改）`)
  const unmappedEn = [...enFiles.keys()].filter((name) => !EN_CHAPTERS.some((c) => c.file === name))
  if (unmappedEn.length) throw new Error(`主仓库英文指南新增了章节，还没配网址：${unmappedEn.join('、')}`)

  const slugMaps = new Map()
  for (const chapter of CHAPTERS) {
    slugMaps.set(chapter.path, buildHeadingSlugIndex(files.get(chapter.file)))
  }
  for (const chapter of EN_CHAPTERS) {
    slugMaps.set(chapter.path, buildHeadingSlugIndex(enFiles.get(chapter.file)))
  }

  await rm(GUIDE_DIR, { recursive: true, force: true })
  await mkdir(GUIDE_DIR, { recursive: true })
  for (const chapter of CHAPTERS) {
    await writeFile(join(DOCS, chapter.out), transform(chapter, files.get(chapter.file), slugMaps))
  }

  await rm(GUIDE_EN_DIR, { recursive: true, force: true })
  await mkdir(GUIDE_EN_DIR, { recursive: true })
  for (const chapter of EN_CHAPTERS) {
    await writeFile(join(DOCS, chapter.out), transformEn(chapter, enFiles.get(chapter.file), slugMaps))
  }

  await rm(GUIDE_IMG_DIR, { recursive: true, force: true })
  if (images.size > 0) {
    await mkdir(GUIDE_IMG_DIR, { recursive: true })
    for (const [name, buf] of images) {
      await writeFile(join(GUIDE_IMG_DIR, name), buf)
    }
  }
  if (enImages.size > 0) {
    await mkdir(GUIDE_IMG_EN_DIR, { recursive: true })
    for (const [name, buf] of enImages) {
      await writeFile(join(GUIDE_IMG_EN_DIR, name), buf)
    }
  }
  // 同步中英文快速上手页引用的 /img/guide/*.webp
  const guideSpotlightCopies = [
    [images.get('start-desktop-overview.webp') || images.get('workbench-desktop-light.webp'), 'study-desktop-hero.webp'],
    [enImages.get('start-desktop-overview.webp') || enImages.get('workbench-desktop-light.webp'), 'study-desktop-hero-en.webp'],
    [enImages.get('models-providers.webp'), 'models-providers-en.webp'],
    [enImages.get('start-welcome-setup.webp'), 'start-welcome-setup-en.webp']
  ]
  if (guideSpotlightCopies.some(([buf]) => Boolean(buf))) {
    await mkdir(PUBLIC_GUIDE_DIR, { recursive: true })
    for (const [buf, destName] of guideSpotlightCopies) {
      if (buf) await writeFile(join(PUBLIC_GUIDE_DIR, destName), buf)
    }
  }
  if (shotsManifest) {
    await mkdir(dirname(SHOTS_FILE), { recursive: true })
    await writeFile(SHOTS_FILE, `${JSON.stringify(shotsManifest, null, 2)}\n`)
  }
  if (enShotsManifest) {
    await mkdir(dirname(SHOTS_EN_FILE), { recursive: true })
    await writeFile(SHOTS_EN_FILE, `${JSON.stringify(enShotsManifest, null, 2)}\n`)
  }

  const groups = []
  for (const chapter of CHAPTERS.filter((c) => c.group)) {
    let group = groups.find((g) => g.text === chapter.group)
    if (!group) groups.push((group = { text: chapter.group, items: [] }))
    group.items.push({ text: chapter.title, link: chapter.path })
  }
  await mkdir(dirname(DATA_FILE), { recursive: true })
  await writeFile(DATA_FILE, `${JSON.stringify({
    source: { repo: REPO, path: SOURCE_DIR, commit, dirty, syncedAt: new Date().toISOString() },
    pages: CHAPTERS.map(({ file, path, title }) => ({ file, path, title })),
    groups
  }, null, 2)}\n`)

  const enGroups = []
  for (const chapter of EN_CHAPTERS.filter((c) => c.group)) {
    let group = enGroups.find((g) => g.text === chapter.group)
    if (!group) enGroups.push((group = { text: chapter.group, items: [] }))
    group.items.push({ text: chapter.title, link: chapter.path })
  }
  await mkdir(dirname(DATA_EN_FILE), { recursive: true })
  await writeFile(DATA_EN_FILE, `${JSON.stringify({
    source: { repo: REPO, path: SOURCE_EN_DIR, commit, dirty, syncedAt: new Date().toISOString() },
    pages: EN_CHAPTERS.map(({ file, path, title }) => ({ file, path, title })),
    groups: enGroups
  }, null, 2)}\n`)

  // 同步 docs/public/llms.txt 中的英文用户指南规范链接段
  try {
    const llms = await readFile(LLMS_FILE, 'utf-8')
    const anchor = '## 规范来源与机器可读版本'
    const enBullets = EN_CHAPTERS.map((chapter) => {
      const desc = describe(enFiles.get(chapter.file).replace(/\r\n/g, '\n'), ' ')
      return `- [${chapter.title}](${SITE_ORIGIN}${chapter.path})：${desc}`
    }).join('\n')
    const enSection = `## English User Guide\n\n${enBullets}\n\n`
    const existingRe = /## English User Guide\n[\s\S]*?(?=\n## 规范来源与机器可读版本)/
    const updated = existingRe.test(llms)
      ? llms.replace(existingRe, enSection.trimEnd() + '\n')
      : llms.replace(anchor, `${enSection}${anchor}`)
    if (updated !== llms) await writeFile(LLMS_FILE, updated)
  } catch {
    // llms.txt 不存在时跳过
  }

  console.log(`[user-guide] 中文 ${CHAPTERS.length} 页 + 英文 ${EN_CHAPTERS.length} 页 + 中文 ${images.size} 张 / 英文 ${enImages.size} 张配图，来源 ${REPO}@${commit.slice(0, 9)}${dirty ? '（含未提交改动）' : ''}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(`[user-guide] ${error.message}`)
    process.exit(1)
  })
}
