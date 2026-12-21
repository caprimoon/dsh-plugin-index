// Build + validate a DSH plugin-market index (format 1) covering the bundles installed in my profile.
// Run with ELECTRON_RUN_AS_NODE=1 and the DSH Electron executable as node.
import fs from 'node:fs'
import path from 'node:path'

const OUT_DIR = 'F:/moon/AI测试/dsh-plugin-index'
const PROFILE_NM = 'C:/Users/Administrator/.dsh/profiles/desktop/node_modules'
// DSH 升级会在 app/ 与 app.asar/ 之间来回搬，按存在的那份取
const DSH_RESOURCES = process.env.DSH_RESOURCES_DIR ?? 'D:/software/deepseek harness/resources'
const VALIDATOR = [
  path.join(DSH_RESOURCES, 'app/dsh/node_modules/@deepseek-ai/dsh-plugin-market-index/lib/index.js'),
  path.join(DSH_RESOURCES, 'app.asar/dsh/node_modules/@deepseek-ai/dsh-plugin-market-index/lib/index.js'),
].find((file) => fs.existsSync(file))
if (VALIDATOR === undefined) {
  throw new Error(`找不到 dsh-plugin-market-index 校验器，检查 ${DSH_RESOURCES}/app/dsh/node_modules`)
}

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

const autoMemoryTs = await npmVersion('dsh-auto-memory', '1.13.0')
const designStudioTs = await npmVersion('dsh-design-studio', '2.8.12')
const dshMarketTs = await npmVersion('dshmarket', '1.88.2')
// Git-sourced bundles have no npm publish time; the commit time of the pinned
// commit is what the card shows.
const sidebarActivityTs = 1797492333 // ab694ba, tag v1.2.0, 2026-12-17T07:25:33Z
const zentaoPanelTs = 1797824352 // 4f266f6, 2026-12-21T03:39:12.000Z

const liveWallpaperIcon = inlineIcon('F:/moon/AI测试/dsh-live-wallpaper/icon.svg')
const designStudioIcon = inlineIcon(path.join(PROFILE_NM, 'dsh-design-studio/icon.svg'))
const dshMarketIcon = inlineIcon(path.join(PROFILE_NM, 'dshmarket/assets/logo.svg'))
const sidebarActivityIcon = inlineIcon('F:/moon/AI测试/dsh-plugin-sidebar-activity/icon.svg')
const zentaoPanelIcon = inlineIcon('F:/moon/AI测试/dsh-zentao-panel/icon.svg')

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
      sessions: { title: { en: 'Sessions', zh: '会话' } },
      market: { title: { en: 'Market', zh: '插件市场' } },
      work: { title: { en: 'Work & tickets', zh: '工作与工单' } },
    },
  },
  plugins: [
    {
      // This package ships no icon and no locale resources, so the card renders
      // the package name and its own English description, with a letter
      // placeholder. Deliberately no title/description override here: an index
      // that paraphrases a plugin it does not maintain reads as if the author
      // said it.
      name: 'dsh-auto-memory',
      author: 'AskTheWay',
      homepage: 'https://github.com/AskTheWay/dsh-auto-memory#readme',
      repository: { url: 'https://github.com/AskTheWay/dsh-auto-memory' },
      metadata: {
        category: 'memory',
        keywords: ['memory', '记忆', '长期记忆', '自动记忆', 'markdown', 'recall'],
      },
      versions: [
        { version: '1.13.0', publishTimestamp: autoMemoryTs, source: { type: 'npm' } },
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
        { version: '2.8.12', publishTimestamp: designStudioTs, source: { type: 'npm' } },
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
        { version: '1.88.2', publishTimestamp: dshMarketTs, source: { type: 'npm' } },
      ],
    },
    {
      name: '@caprimoon/dsh-plugin-sidebar-activity',
      title: { en: 'Sidebar activity', zh: '侧边栏活动' },
      description: {
        en: 'See which workspace is still running and which has an unread completion straight on its folder row, collapsed or expanded, with a loader that matches the session rows. The row menu still deletes a session together with the subagent sessions it owns — one entry point, no conversation-header button, no agent tool.',
        zh: '在侧边栏直接看出哪个工作区还在跑、哪个有看完未读的会话，文件夹收起也照样显示，加载环与会话行一致。会话行的「…」菜单仍可删除会话并连带它拥有的子代理会话，只有这一个入口，不占标题栏、也不给 AI 删除工具。',
      },
      icon: sidebarActivityIcon,
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-plugin-sidebar-activity#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-plugin-sidebar-activity' },
      metadata: {
        category: 'sessions',
        keywords: ['workspace', '工作区', 'status', '状态', 'loading', '运行中', 'unread', '未读', 'sidebar', '侧边栏', 'session', 'delete', '删除'],
      },
      versions: [
        {
          version: '1.2.0',
          publishTimestamp: sidebarActivityTs,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-plugin-sidebar-activity',
            commit: 'ab694baf0898c4b6eb2ecf234dfbed7bcb7943ba',
          },
        },
      ],
    },
    {
      name: 'dsh-zentao-panel',
      title: { en: 'ZenTao worklist', zh: '禅道待办' },
      description: {
        en: 'Your open ZenTao tasks and Bugs in the sidebar, with a badge that turns red when something is overdue or due today. Start a task in the matching workspace, finish it with hours and a note, resolve a Bug using the resolutions ZenTao itself offers, or add a comment — every write shows its plan first and is confirmed by reading the record back. The same capabilities ship as agent tools, dry-run by default.',
        zh: '侧栏看板展示你在禅道的未完成任务与未关闭 Bug，逾期或今天到期会亮红点。可以一键开工（按项目关键字切到对应工作区）、完成任务（工时+备注）、解决 Bug（选项取自禅道真实表单）、加备注——写回都先出计划，提交后回读确认。同一套能力也以 agent 工具开放，默认 dry-run。',
      },
      icon: zentaoPanelIcon,
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-zentao-panel#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-zentao-panel' },
      metadata: {
        category: 'work',
        keywords: ['zentao', '禅道', 'worklist', '待办', '任务', 'bug', '工作区', 'workspace', 'agent tools'],
      },
      versions: [
        {
          version: '0.10.0',
          publishTimestamp: zentaoPanelTs,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-zentao-panel',
            commit: '4f266f61503d5fb27671d2d1f42b8e5dd9cb1ef9',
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
