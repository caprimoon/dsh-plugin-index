// Build + validate a DSH plugin-market index (format 1) covering the bundles installed in my profile.
// Run with ELECTRON_RUN_AS_NODE=1 and the DSH Electron executable as node.
import fs from 'node:fs'
import path from 'node:path'

const OUT_DIR = 'F:/moon/AI测试/dsh-plugin-index'
const PROFILE_NM = 'C:/Users/Administrator/.dsh/profiles/desktop/node_modules'
const VALIDATOR = 'D:/software/deepseek harness/resources/app.asar/dsh/node_modules/@deepseek-ai/dsh-plugin-market-index/lib/index.js'

const REGISTRY = 'https://registry.npmjs.org'

async function npmVersion(pkg, version) {
  const url = `${REGISTRY}/${pkg.replace('/', '%2f')}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${url} -> ${res.status}`)
  const doc = await res.json()
  const time = doc.time?.[version]
  if (!time) throw new Error(`no publish time for ${pkg}@${version}`)
  return Math.floor(Date.parse(time) / 1000)
}

const inlineIcon = (file, mime = 'image/svg+xml') =>
  `data:${mime};base64,${fs.readFileSync(file).toString('base64')}`

const hindsightTs = await npmVersion('@vectorize-io/hindsight-coding-agents', '0.8.7')
const windowsTs = await npmVersion('dsh-windows-mcp', '0.2.11')
const designStudioTs = await npmVersion('dsh-design-studio', '0.26.0')
const dshMarketTs = await npmVersion('dshmarket', '1.85.1')
// Git-sourced bundles have no npm publish time; the commit time of the tagged
// commit is what the card shows.
const sessionDeleteTs = 1797299644 // 05091d3, tag v1.1.0, 2026-12-15T01:54:04Z

const liveWallpaperIcon = inlineIcon('F:/moon/AI测试/dsh-live-wallpaper/icon.svg')
// Both are read from their local checkouts: neither package is installed in the
// profile any more, and an installed copy is a convenience, not the source of
// truth. The mcp-settings icon is byte-identical to the one at the pinned
// commit `cf449f5` (blob 76b7f1b4), so the card shows what that version ships.
const mcpSettingsIcon = inlineIcon('F:/moon/AI测试/dsh-mcp-settings/icon.svg')
const designStudioIcon = inlineIcon(path.join(PROFILE_NM, 'dsh-design-studio/icon.svg'))
const dshMarketIcon = inlineIcon(path.join(PROFILE_NM, 'dshmarket/assets/logo.svg'))
const sessionDeleteIcon = inlineIcon('F:/moon/AI测试/dsh-plugin-session-sidebar-delete/icon.svg')

const index = {
  format: 1,
  title: { en: 'My DSH plugins', zh: '我的插件' },
  description: {
    en: 'The community bundles I use in DeepSeek Harness.',
    zh: '我在 DeepSeek Harness 里常用的社区组合包。',
  },
  metadata: {
    categories: {
      memory: { title: { en: 'Memory', zh: '记忆' } },
      ui: { title: { en: 'Appearance', zh: '界面' } },
      dev: { title: { en: 'Developer tools', zh: '开发工具' } },
      automation: { title: { en: 'Automation', zh: '自动化' } },
      sessions: { title: { en: 'Sessions', zh: '会话' } },
      market: { title: { en: 'Market', zh: '插件市场' } },
    },
    labels: {
      mcp: { title: { en: 'MCP', zh: 'MCP' } },
      windows: { title: { en: 'Windows', zh: 'Windows' } },
    },
  },
  plugins: [
    {
      name: '@vectorize-io/hindsight-coding-agents',
      title: { en: 'Hindsight Coding Agents', zh: 'Hindsight 编码记忆' },
      description: {
        en: 'Reflect-only Hindsight long-term memory for coding agents, with automatic background ingestion and no setup CLI.',
        zh: '给编码代理用的 Hindsight 长期记忆（只做 reflect），后台自动摄取，无需配置 CLI。',
      },
      author: 'vectorize.io',
      homepage: 'https://github.com/vectorize-io/hindsight#readme',
      repository: {
        url: 'https://github.com/vectorize-io/hindsight',
        directory: 'hindsight-integrations/coding-agents',
      },
      metadata: {
        category: 'memory',
        keywords: ['hindsight', 'memory', '记忆', 'remember', 'recall', 'long-term memory'],
      },
      versions: [
        { version: '0.8.7', publishTimestamp: hindsightTs, source: { type: 'npm' } },
      ],
    },
    {
      name: '@caprimoon/dsh-live-wallpaper',
      title: { en: 'Live Wallpaper', zh: '动态壁纸与毛玻璃' },
      description: {
        en: 'Dynamic wallpaper and glass panels for the DSH web GUI: five-source video gallery, local media import, offline canvas scenes, and six independently adjustable glass zones.',
        zh: 'DSH 网页端动态壁纸与毛玻璃面板：五种视频源、本地媒体导入、离线 canvas 场景，以及六个可独立调节的毛玻璃区域。',
      },
      icon: liveWallpaperIcon,
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-live-wallpaper#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-live-wallpaper' },
      metadata: {
        category: 'ui',
        keywords: ['wallpaper', '壁纸', 'glass', '毛玻璃', '主题', 'theme', 'video'],
      },
      versions: [
        {
          version: '1.2.4',
          publishTimestamp: 1795072361,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-live-wallpaper',
            commit: 'd1a553cd077fef60b0bebee8afa432192d8aa1a1',
          },
        },
      ],
    },
    {
      name: 'dsh-design-studio',
      title: { en: 'Design Studio', zh: '设计工作台' },
      description: {
        en: 'Design workbench in the right sidebar: watch web / app / mini program / poster screens generate on a canvas with device frames, click an element or mark it up with a brush to send it to the chat, tweak design tokens with sliders, compare versions, extract a brand design system from a site, turn a design into React / Vue / HTML code checked pixel by pixel, and export share-ready images.',
        zh: '右侧栏的设计工作台：在画布上用设备外框看网页 / App / 小程序 / 海报逐屏生成，点选元素或用画笔标注直接发进对话，用滑块调设计变量、对比版本，从网站提取品牌设计系统，把设计转成 React / Vue / HTML 并逐像素校验，导出可分享的图片扫码在手机上看。',
      },
      icon: designStudioIcon,
      author: 'orderg-x',
      homepage: 'https://github.com/OrderG-X/dsh-design-studio#readme',
      repository: { url: 'https://github.com/OrderG-X/dsh-design-studio' },
      metadata: {
        category: 'ui',
        keywords: ['design', '设计', 'canvas', '画布', 'preview', '预览', 'design system', '设计系统', 'code', '导出'],
      },
      versions: [
        { version: '0.26.0', publishTimestamp: designStudioTs, source: { type: 'npm' } },
      ],
    },
    {
      name: '@caprimoon/dsh-mcp-settings',
      title: { en: 'MCP Servers', zh: 'MCP 服务器' },
      description: {
        en: 'An MCP servers page in Settings: list, add, edit, enable, probe, restart and delete the servers of dsh-mcp-manager, with every write persisted to the active profile patch.',
        zh: '设置里的 MCP 服务器页：列出、新增、编辑、启用、探测、重启和删除 dsh-mcp-manager 的服务器，写入全部落到当前 profile 的 patch。',
      },
      icon: mcpSettingsIcon,
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-mcp-settings#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-mcp-settings' },
      metadata: {
        category: 'dev',
        labels: ['mcp'],
        keywords: ['mcp', 'server', '服务器', 'settings', '设置', '管理'],
      },
      versions: [
        {
          version: '1.1.0',
          publishTimestamp: 1795073448,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-mcp-settings',
            commit: 'cf449f5a82e9e74e1e9beedd38b647ac8a8d2585',
          },
        },
      ],
    },
    {
      name: 'dsh-windows-mcp',
      title: { en: 'Windows MCP', zh: 'Windows 桌面自动化' },
      description: {
        en: 'Windows desktop automation — plugs CursorTouch/Windows-MCP (screenshot, UI automation, input, clipboard, processes, registry) into DSH through the official MCP client bridge.',
        zh: 'Windows 桌面自动化：通过官方 MCP 客户端桥接把 CursorTouch/Windows-MCP（截图、UI 自动化、输入、剪贴板、进程、注册表）接进 DSH。',
      },
      author: 'dsh-windows-mcp contributors',
      homepage: 'https://github.com/helloHub1212/dsh-windows-mcp#readme',
      repository: { url: 'https://github.com/helloHub1212/dsh-windows-mcp' },
      metadata: {
        category: 'automation',
        labels: ['mcp', 'windows'],
        keywords: ['windows', 'mcp', 'automation', '自动化', 'screenshot', '截图', 'computer use'],
      },
      versions: [
        { version: '0.2.11', publishTimestamp: windowsTs, source: { type: 'npm' } },
      ],
    },
    {
      name: 'dshmarket',
      title: { en: 'dsh-market', zh: '插件市场 dsh-market' },
      description: {
        en: 'A visual plugin market inside DSH: browse and search 12,000+ community plugins, one-click install and update, with favourites, groups, diagnostics, backups, and theme switching that applies without a restart.',
        zh: '装在 DSH 里的可视化插件市场：逛 12,000+ 社区插件，一键安装、一键更新，另有收藏、分组、诊断、备份，主题换完即生效、不用重启。',
      },
      icon: dshMarketIcon,
      author: 'dsh-market',
      homepage: 'https://dshmarket.com',
      repository: { url: 'https://github.com/dsh-market/dsh-market' },
      metadata: {
        category: 'market',
        keywords: ['market', 'marketplace', '插件市场', 'discover', '发现', 'install', '安装', 'update', '更新'],
      },
      versions: [
        { version: '1.85.1', publishTimestamp: dshMarketTs, source: { type: 'npm' } },
      ],
    },
    {
      name: '@caprimoon/dsh-plugin-session-sidebar-delete',
      title: { en: 'Sidebar session delete', zh: '侧边栏删除会话' },
      description: {
        en: 'Delete a session from its sidebar row menu: stops a running agent, then removes the session log, projection cache and workspace accounting, and cascades into the subagent sessions it owns. One entry point only — no conversation-header button, no agent tool.',
        zh: '在侧边栏会话行的「…」菜单里删除会话：先停止运行中的任务，再清掉会话日志、投影缓存与工作区记账，并连带删除它拥有的子代理会话。只有一个入口，不占会话标题栏、也不给 AI 删除工具。',
      },
      icon: sessionDeleteIcon,
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-plugin-session-sidebar-delete#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-plugin-session-sidebar-delete' },
      metadata: {
        category: 'sessions',
        keywords: ['session', 'delete', '会话', '删除', 'sidebar', '侧边栏', 'cascade', '级联', '子代理'],
      },
      versions: [
        {
          version: '1.1.0',
          publishTimestamp: sessionDeleteTs,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-plugin-session-sidebar-delete',
            commit: '05091d3797d89cee3440b4bba9600d179e630f63',
          },
        },
      ],
    },
  ],
}

fs.mkdirSync(OUT_DIR, { recursive: true })
const file = path.join(OUT_DIR, 'index.json')
fs.writeFileSync(file, `${JSON.stringify(index, null, 2)}\n`, 'utf8')
console.log(`wrote ${file} (${fs.statSync(file).size} bytes)`)

const { parseMarketIndex, marketInstallTarget } = await import(`file:///${VALIDATOR}`)
const parsed = parseMarketIndex(JSON.parse(fs.readFileSync(file, 'utf8')), 'https://example.com/dsh/index.json')
console.log('VALID: format', parsed.format, '| title', JSON.stringify(parsed.title))
for (const plugin of parsed.plugins) {
  const v = plugin.versions[0]
  console.log(`  ${plugin.name}@${v?.version} -> ${marketInstallTarget(plugin.name, v).spec}`)
}
