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

// My own build of the dsh-auto-memory memory plugin, published as GitHub tags (not npm).
const autoMemoryTs = 1797994106 // e040a50, tag v1.15.0, 2026-12-23T02:48:26Z
const designStudioTs = await npmVersion('dsh-design-studio', '2.8.12')
const dshMarketTs = await npmVersion('dshmarket', '1.88.2')
const agentTeamTs = await npmVersion('dsh-agent-team-presets', '0.4.3')
const contextTs = await npmVersion('dsh-context', '0.97.0')
const unionSearchTs = await npmVersion('dsh-union-search', '0.41.84')
// Git-sourced bundles have no npm publish time; the commit time of the pinned
// commit is what the card shows.
const sidebarActivityTs = 1797492333 // ab694ba, tag v1.2.0, 2026-12-17T07:25:33Z
const zentaoPanelTs = 1798012329 // 4ec047e, 2026-12-23T07:52:09.000Z, 2026-12-21T03:39:12.000Z
const infiniteGenTs = 1797482222 // c7d60f4, 2026-12-17T04:37:02Z
// My own fork of mantonlove/dsh-saynext: no statistics panel, no upload.
const nextlineTs = 1798074981 // 0bf1e22, tag v1.0.2, 2026-12-24T01:16:21Z

const autoMemoryIcon = inlineIcon('F:/moon/AI测试/dsh-auto-memory-fork/icon.svg')
const liveWallpaperIcon = inlineIcon('F:/moon/AI测试/dsh-live-wallpaper/icon.svg')
const designStudioIcon = inlineIcon(path.join(PROFILE_NM, 'dsh-design-studio/icon.svg'))
const dshMarketIcon = inlineIcon(path.join(PROFILE_NM, 'dshmarket/assets/logo.svg'))
const sidebarActivityIcon = inlineIcon('F:/moon/AI测试/dsh-plugin-sidebar-activity/icon.svg')
const zentaoPanelIcon = inlineIcon('F:/moon/AI测试/dsh-zentao-panel/icon.svg')
const contextIcon = inlineIcon(path.join(PROFILE_NM, 'dsh-context/icon.svg'))
const nextlineIcon = inlineIcon('F:/moon/AI测试/dsh-nextline/icon.svg')
// `dsh-agent-team-presets` ships a 236 KiB WebP, and format 1 caps an inline
// data: icon at 32 KiB decoded, so its icon stays an absolute URL pinned to the
// commit npm published 0.4.3 from (gitHead 6ae5322).
const agentTeamIcon =
  'https://raw.githubusercontent.com/bloodarea/dsh-agent-team-presets/6ae5322870cc8ac23f3d2ae76973694444629b61/icon.webp'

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
      agents: { title: { en: 'Agent teams', zh: '智能体团队' } },
      context: { title: { en: 'Context', zh: '上下文' } },
      search: { title: { en: 'Search', zh: '搜索' } },
      prompt: { title: { en: 'Prompts & presets', zh: '提示词与预设' } },
    },
  },
  plugins: [
    {
      // My own build of the dsh-auto-memory memory plugin. Published as a GitHub tag,
      // so the source is a pinned commit rather than an npm version.
      name: 'dsh-auto-memory',
      title: { en: 'Auto Memory', zh: '自动记忆' },
      description: {
        en: 'Persistent Markdown memory for DeepSeek Harness. A model judge looks at every turn and then either writes silently, asks you first (the card shows the title, type, confidence, reason and a body preview), or skips; session-end consolidation runs on the same channel, the settings page exports Markdown/JSON, every proactive knob is editable in the panel, and the panel keeps only Library / Injection log / Settings.',
        zh: 'DSH 的持久记忆（纯 Markdown 落盘）。每轮由判定模型决定是否值得记：静默写入、先询问你（卡片会显示标题、类型、置信度、理由与正文预览）或跳过；会话结束固化走同一通道，设置页可导出 Markdown/JSON 全量记忆，主动记忆的每个参数都能在面板里调，面板只保留 记忆库 / 注入记录 / 设置。',
      },
      icon: autoMemoryIcon,
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-auto-memory#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-auto-memory' },
      metadata: {
        category: 'memory',
        keywords: ['memory', '记忆', '长期记忆', '自动记忆', 'proactive', '主动记忆', 'markdown', 'recall', 'export'],
      },
      versions: [
        {
          version: '1.15.0',
          publishTimestamp: autoMemoryTs,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-auto-memory',
            commit: 'e040a5025937f6dd4afb464f3cf443b5df2f1b4c',
          },
        },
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
          version: '0.11.0',
          publishTimestamp: zentaoPanelTs,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-zentao-panel',
            commit: '4ec047e11b0e0cb8386d04a2a613a155f60de0e0',
          },
        },
      ],
    },
    {
      // title/description are the package's own `locale/en.json` and
      // `locale/zh.json` `meta` strings, copied verbatim rather than paraphrased.
      name: 'dsh-agent-team-presets',
      title: { en: 'Agent team presets', zh: '智能体团队预设' },
      description: {
        en: 'Reusable Agent Team presets for DeepSeek Harness: a captain plus members with their own prompt, model, reasoning effort, and tools.',
        zh: '为 DeepSeek Harness 配置可复用的智能体团队预设：队长 + 队员，每个队员有自己的提示词、模型、思考强度和工具。',
      },
      icon: agentTeamIcon,
      author: 'bloodarea',
      homepage: 'https://github.com/bloodarea/dsh-agent-team-presets#readme',
      repository: { url: 'https://github.com/bloodarea/dsh-agent-team-presets' },
      metadata: {
        category: 'agents',
        keywords: ['agent team', '智能体团队', 'preset', '预设', 'captain', '队长', 'subagent', '子代理', 'model', '模型'],
      },
      versions: [{ version: '0.4.3', publishTimestamp: agentTeamTs, source: { type: 'npm' } }],
    },
    {
      // Same rule: the package's own locale strings, verbatim.
      name: 'dsh-context',
      title: { en: 'Context (dsh-context)', zh: '上下文 (dsh-context)' },
      description: {
        en: 'DeepSeek Harness officially recommended context insight and management plugin provides a context browser, context trends, a multi-agent collaboration view, key context event insights, cross-session statistics, and tool call and command activity, giving you a complete picture of context composition, token usage, and evolution.',
        zh: 'DeepSeek Harness官方推荐的上下文洞察与管理插件：提供上下文浏览器、上下文趋势、多Agent协作视图、关键上下文事件透视、跨会话统计，以及工具调用与命令动态，全面掌握上下文构成、Token使用与演变。',
      },
      icon: contextIcon,
      author: 'bowenliang123',
      homepage: 'https://github.com/bowenliang123/dsh-context',
      repository: { url: 'https://github.com/bowenliang123/dsh-context' },
      metadata: {
        category: 'context',
        keywords: ['context', '上下文', 'token', '统计', 'insight', '洞察', 'dashboard', '仪表盘', 'usage', '用量'],
      },
      versions: [{ version: '0.97.0', publishTimestamp: contextTs, source: { type: 'npm' } }],
    },
    {
      // Same rule: the package's own locale strings, verbatim. It ships no icon,
      // so the card falls back to a letter placeholder.
      name: 'dsh-union-search',
      title: { en: 'Union Search', zh: '联合搜索' },
      description: {
        en: 'Union of free keyless search engines and many professional paid search APIs, with smart routing and failure-aware fallback.',
        zh: '免费引擎与多种专业付费搜索 API 的联合体，带自动路由与失败回退。',
      },
      author: 'drscrewdriver',
      homepage: 'https://github.com/drscrewdriver/dsh-union-search#readme',
      repository: { url: 'https://github.com/drscrewdriver/dsh-union-search' },
      metadata: {
        category: 'search',
        keywords: ['search', '搜索', 'web search', '联网搜索', 'bing', 'duckduckgo', 'engine', '引擎', 'fallback', '回退'],
      },
      versions: [{ version: '0.41.84', publishTimestamp: unionSearchTs, source: { type: 'npm' } }],
    },
    {
      // Ships no locale bundle and no icon, so the card keeps the package name and
      // the package's own Chinese description. The profile installs it from the
      // default branch; this entry pins the commit the lockfile resolved.
      name: 'dsh-infinite-gen-n',
      author: 'Minglink',
      homepage: 'https://github.com/Minglink/dsh-infinite-gen-n#readme',
      repository: { url: 'https://github.com/Minglink/dsh-infinite-gen-n' },
      metadata: {
        category: 'prompt',
        keywords: ['prompt', '提示词', 'agent preset', '智能体预设', 'knowledge base', '知识库', 'specialists', '专家'],
      },
      versions: [
        {
          version: '2.9.0',
          publishTimestamp: infiniteGenTs,
          source: {
            type: 'git',
            url: 'https://github.com/Minglink/dsh-infinite-gen-n',
            commit: 'c7d60f42849e83f83896adf9fe93c1b15a5c919e',
          },
        },
      ],
    },
    {
      // My own fork of mantonlove/dsh-saynext with the statistics panel and the
      // feedback upload removed. Title and description are copied verbatim from
      // the package's own locale/zh.json and locale/en.json. The profile installs
      // this one from tag v1.0.2, so the pinned commit is exactly what it runs;
      // 1.0.2 is the release that admits dsh 0.4.0-alpha.x in engines.dsh.
      name: 'dsh-nextline',
      icon: nextlineIcon,
      title: {
        en: 'Nextline next-line suggestions',
        zh: 'Nextline 下一句建议',
      },
      description: {
        en: "After a turn ends, the current session's model drafts what you will likely say next: shown as ghost text, Enter takes it into the input, a second Enter sends it. The bundle page controls the candidate count (1-5, default 2) and the generation model (the session model by default). This fork has no statistics panel and uploads nothing to any third party.",
        zh: '在一轮回答结束后，用当前会话的模型替你想好下一句：灰字显示，回车收下，再回车发送。插件详情页可调候选条数（1~5，默认 2）与生成模型（默认跟随当前会话）。本分支不带统计面板，也不向任何第三方上传数据。',
      },
      author: 'caprimoon',
      homepage: 'https://github.com/caprimoon/dsh-nextline#readme',
      repository: { url: 'https://github.com/caprimoon/dsh-nextline' },
      metadata: {
        category: 'prompt',
        keywords: ['suggestion', '下一句', 'composer', '输入框', 'prediction', '建议', 'fork'],
      },
      versions: [
        {
          version: '1.0.2',
          publishTimestamp: nextlineTs,
          source: {
            type: 'git',
            url: 'https://github.com/caprimoon/dsh-nextline',
            commit: '0bf1e2219d25622fa357cb7fdcb2e0213324b905',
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
