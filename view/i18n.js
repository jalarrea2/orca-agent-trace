// UI language and copy for the view.
//
// Orca exposes its UI language as `window.orca.locale` (a BCP-47 tag such as `zh-CN`). When
// that is missing the browser's `navigator.language` is used, and when both are missing the
// view falls back to English. Any `zh` tag selects Simplified Chinese; everything else is English.
// The English copy is the original view copy; the Chinese copy keeps the same meaning and uses
// the plugin's glossary (Agent, 子 Agent, 工作区, 工作树, Token, 费用, 耗时, 运行, 调用, 工具调用,
// 会话记录, 提示词).

export function resolveLocale(orcaLocale, navigatorLanguage) {
  const exposed = typeof orcaLocale === 'string' ? orcaLocale.trim() : '';
  const fallback = typeof navigatorLanguage === 'string' ? navigatorLanguage.trim() : '';
  const tag = exposed || fallback;
  return /^zh/i.test(tag) ? 'zh' : 'en';
}

export function locale() {
  const orca = (typeof window !== 'undefined' && window.orca) || (typeof globalThis !== 'undefined' && globalThis.orca);
  const nav = typeof navigator !== 'undefined' ? navigator : (typeof globalThis !== 'undefined' ? globalThis.navigator : null);
  return resolveLocale(orca?.locale, nav?.language);
}

export const COPY = {
  en: {
    // Static chrome
    projectSelect: 'Project',
    workspaceSelect: 'Workspace',
    live: 'LIVE',
    viewGroup: 'View',
    tree: 'Tree',
    treeTitle: 'Agents as a tree',
    sequence: 'Sequence',
    seqTitle: 'Messages between agents, in order',
    seqWsLabel: 'Workspace shown in the sequence',
    toolCalls: 'Tool calls',
    showAllAgents: 'Show every agent again',
    timeRange: 'Time range',
    agentsSection: 'Agents',
    tabTrace: 'Trace',
    tabTokens: 'Tokens & cost',
    tabEvents: 'Events',
    attnTitle: 'Agents that need you or failed',
    tabDelivery: 'Delivery',
    deliveryTitle: 'Pull requests, contributors and DORA metrics from GitHub',
    zoomOut: 'Zoom out',
    zoomIn: 'Zoom in',

    // States
    stateRunning: 'Running',
    stateNeedsYou: 'Needs you',
    stateWaiting: 'Waiting',
    stateDone: 'Done',
    stateFailed: 'Failed',
    stateStopped: 'Stopped',
    stateUnknown: 'Unknown',

    // Progress bar
    progDone: 'done',
    progFailed: 'failed',
    progStopped: 'stopped',
    progRunning: 'running',
    progNeedsYou: 'needs you',
    progWaiting: 'waiting',
    progUnknown: 'unknown',
    progressTip: (pct, parts) => `${pct}% settled · ${parts}`,

    // Top bar and cards
    loadError: (error) => `Could not load the trace (${error}).`,
    allProjects: 'All projects',
    focusedSuffix: ' (focused)',
    allActiveIn: (project) => `All active in ${project}`,
    allActiveWorkspaces: 'All active workspaces',
    focusedWorkspace: 'Focused workspace',
    rangeHours: (hours) => `Last ${hours} h`,
    range24h: 'Last 24 h',
    rangeDays: (days) => `Last ${days} days`,
    activeSummary: (workspaces, running) => `${workspaces} active · ${running} running`,
    allWorkspaces: 'All workspaces',
    runsOn: (name, remote) => `Runs on ${name}${remote ? ' (remote Orca host)' : ''}`,
    costTitle: (partial) => `Estimated cost${partial ? ', incomplete: some models have no price' : ''}`,
    tokensShort: 'tok',
    agentCount: (count) => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    eventsOnly: 'Events only',
    fleetSummary: (workspaces, running) => `${workspaces} ${workspaces === 1 ? 'workspace' : 'workspaces'} · ${running} running`,
    noTranscript: 'No transcript for this agent',
    cardTitleHost: (name) => `\nRuns on ${name}`,
    emptyFleet: 'No active workspaces. A workspace shows here while an agent in it is running or waiting on you, and for 15 minutes after its last activity.',
    emptyWorkspace: 'No agent activity in this workspace for the selected range.',

    // Totals
    totalsProgressTitle: 'Agents finished / agents in range',
    agentsUnit: 'agents',
    totalsElapsedTitle: 'From the first activity in range to now, or to the last activity when nothing is running',
    totalsTokensTitle: 'Tokens: input, output and cache',
    tokensUnit: 'tok',
    totalsCostTitle: (partial) => `Estimated cost from a local price table${partial ? '. Incomplete: some models have no price' : ''}`,

    // Trace
    emptyTrace: 'Nothing to trace yet.',
    tickZero: '0s',
    stateBlocked: 'Needs you',
    stateWorking: 'Working',
    tipFailed: 'failed',
    tipRunning: 'running',
    droppedCalls: (count) => `${count} older calls are not drawn.`,
    traceHead: 'Agent · call',
    legendModel: 'Model',
    legendTool: 'Tool call',
    legendFailed: 'Failed call',
    legendNeedsYou: 'Needs you',
    legendWaiting: 'Waiting',
    legendWorking: 'Working (events only)',

    // Delivery
    statsError: (error) => `Could not load delivery statistics (${error}).`,
    ratePerDay: (value) => `${value}/day`,
    ratePerWeek: (value) => `${value}/week`,
    bandElite: 'elite',
    bandHigh: 'high',
    bandMedium: 'medium',
    bandLow: 'low',
    doraDeployFreq: 'Deployment frequency',
    doraDeploys: (count) => `${count} deploys`,
    doraDeployFreqTip: 'Successful runs of the deploy workflow on the production branch',
    doraLead: 'Lead time for changes',
    doraLeadTip: 'Median time from pull request opened to merged, for PRs merged in the window',
    doraCfr: 'Change failure rate',
    doraFailed: (count) => `${count} failed`,
    doraCfrTip: 'Failed deploy runs / finished deploy runs',
    doraRestore: 'Time to restore',
    doraNotRestored: (count) => `${count} not restored `,
    doraRestoreTip: 'Median time from a failed deploy run to the next successful one',
    loadingDelivery: 'Loading delivery statistics…',
    noDelivery: 'No delivery statistics.',
    prOpened: 'Opened',
    prMerged: 'Merged',
    prClosed: 'Closed without merge',
    prOpenNow: 'Open now',
    prLines: 'Lines merged',
    bot: 'bot',
    tableProject: 'Project',
    thPrMerged24: 'PRs merged 24 h',
    thPrMerged7: 'PRs merged 7 d',
    thDeploys7: 'Deploys 7 d',
    thLead7: 'Lead time 7 d',
    thCfr7: 'CFR 7 d',
    deploySourceTooltip: (source) => ` · deploys: ${source}`,
    noDeployWorkflow: 'no deploy workflow found',
    last24h: 'Last 24 hours',
    allProjectsLabel: '· all projects',
    last7d: 'Last 7 days',
    thPullRequests: 'Pull requests',
    th24h: '24 h',
    th7d: '7 d',
    thContributor: 'Contributor',
    th24OpenedMerged: '24 h opened / merged',
    th7OpenedMerged: '7 d opened / merged',
    th7Lines: '7 d lines',
    noPrInWindow: 'No pull requests in the window.',
    deliveryLegend: (hub, time, sources) => `From GitHub through the ${hub} hub's <code>gh</code> sign-in, refreshed every 5 minutes (fetched ${time}). DORA metrics are proxies: lead time is PR opened → merged; deploys are ${sources}. Bands follow the DORA report (elite/high/medium/low).`,

    // Tokens & cost
    eventsOnlyTokens: "Events only: Orca reports this agent's status and tool calls, not its tokens.",
    noPrice: 'no price',
    noPriceTitle: 'No price for this model in the local table',
    reported: (cost) => `${cost} reported`,
    reportedTitle: 'Reported by the agent over OpenTelemetry, for the whole session including subagents',
    noAgents: 'No agents in range.',
    thAgent: 'Agent',
    thModel: 'Model',
    thInput: 'Input',
    thOutput: 'Output',
    thCacheRead: 'Cache read',
    thCacheWrite: 'Cache write',
    thTotal: 'Total',
    thEstCost: 'Est. cost',
    totalRow: 'Total',
    tokensFoot: (fleet, prices) => `Each agent row is that agent's own usage${fleet ? '; a workspace row is the sum of its agents' : ''}. Cost is an estimate from a local price table${prices ? ` (prices as of ${prices})` : ''}, not a bill; a “+” means some usage had no price. “Reported” is the cost the agent itself sent over OpenTelemetry to an Agent Trace hub (remote hosts).`,

    // Events
    noEvents: 'No events in range.',
    levelInfo: 'info',
    levelWarn: 'warn',
    levelError: 'error',

    // Sequence view
    seqEmpty: 'No messages between agents in this range yet.',
    seqDropped: (count) => `${count} earlier messages are not shown.`,
    sessionPrompt: 'Prompt',
    laneShell: 'Shell',
    laneFiles: 'Files',
    laneWeb: 'Web',
    laneOtherTools: 'Other tools',
    laneYou: 'You',
    laneOrcaSub: 'orchestration',
    laneToolsSub: 'tools',
    subagentReturn: (duration) => `done · ${duration}`,
    needsYouLabel: 'Needs you',
    waited: (duration) => `Waited ${duration}`,
    toolFailedSuffix: ' failed',
    callsGrouped: (count, names) => `${count} calls · ${names}`,
    framePar: 'PAR',
    frameRetry: 'RETRY',

    // Duration units
    durMs: 'ms',
    durS: 's',
    durM: 'm',
    durH: 'h',
    durD: 'd',
    durLessThan1: '<1s',

    // Display mapping for strings that come from the worker or core data structures
    eventText: (text) => text,
    nodeName: (name) => name,
    nodeGroup: (group) => group,
    nodeTask: (task) => task,
    branchLabel: (branch) => branch,
    projectName: (name) => name,
    hostName: (name) => name,
    noticeText: (text) => text,
    turnLabel: (text) => text,
  },

  zh: {
    // Static chrome
    projectSelect: '项目',
    workspaceSelect: '工作区',
    live: '实时',
    viewGroup: '视图',
    tree: '树形',
    treeTitle: '以树形显示 Agent',
    sequence: '时序',
    seqTitle: '按顺序显示 Agent 之间的消息',
    seqWsLabel: '时序图中显示的工作区',
    toolCalls: '工具调用',
    showAllAgents: '再次显示所有 Agent',
    timeRange: '时间范围',
    agentsSection: 'Agent',
    tabTrace: '轨迹',
    tabTokens: 'Token 与费用',
    tabEvents: '事件',
    attnTitle: '需要你或失败的 Agent',
    tabDelivery: '交付',
    deliveryTitle: '来自 GitHub 的拉取请求、贡献者与 DORA 指标',
    zoomOut: '缩小',
    zoomIn: '放大',

    // States
    stateRunning: '运行中',
    stateNeedsYou: '需要你',
    stateWaiting: '等待中',
    stateDone: '已完成',
    stateFailed: '失败',
    stateStopped: '已停止',
    stateUnknown: '未知',

    // Progress bar
    progDone: '已完成',
    progFailed: '失败',
    progStopped: '已停止',
    progRunning: '运行中',
    progNeedsYou: '需要你',
    progWaiting: '等待中',
    progUnknown: '未知',
    progressTip: (pct, parts) => `${pct}% 已结束 · ${parts}`,

    // Top bar and cards
    loadError: (error) => `无法加载轨迹（${error}）。`,
    allProjects: '所有项目',
    focusedSuffix: '（已聚焦）',
    allActiveIn: (project) => `${project} 中所有活动工作区`,
    allActiveWorkspaces: '所有活动工作区',
    focusedWorkspace: '当前聚焦的工作区',
    rangeHours: (hours) => `最近 ${hours} 小时`,
    range24h: '最近 24 小时',
    rangeDays: (days) => `最近 ${days} 天`,
    activeSummary: (workspaces, running) => `${workspaces} 个活动 · ${running} 个运行中`,
    allWorkspaces: '所有工作区',
    runsOn: (name, remote) => `运行于 ${name}${remote ? '（远程 Orca 主机）' : ''}`,
    costTitle: (partial) => `预估费用${partial ? '，不完整：部分模型没有价格' : ''}`,
    tokensShort: 'Token',
    agentCount: (count) => `${count} 个 Agent`,
    eventsOnly: '仅事件',
    fleetSummary: (workspaces, running) => `${workspaces} 个工作区 · ${running} 个运行中`,
    noTranscript: '此 Agent 没有会话记录',
    cardTitleHost: (name) => `\n运行于 ${name}`,
    emptyFleet: '没有活动工作区。当工作区中有 Agent 正在运行或等待你处理时，以及最后一次活动后的 15 分钟内，该工作区会显示在这里。',
    emptyWorkspace: '所选时间范围内此工作区没有 Agent 活动。',

    // Totals
    totalsProgressTitle: '已结束的 Agent / 范围内的 Agent',
    agentsUnit: '个 Agent',
    totalsElapsedTitle: '从范围内首次活动到现在；若没有运行中的任务，则到最后一次活动',
    totalsTokensTitle: 'Token：输入、输出与缓存',
    tokensUnit: 'Token',
    totalsCostTitle: (partial) => `根据本地价格表预估的费用${partial ? '。不完整：部分模型没有价格' : ''}`,

    // Trace
    emptyTrace: '暂无可追踪内容。',
    tickZero: '0秒',
    stateBlocked: '需要你',
    stateWorking: '工作中',
    tipFailed: '失败',
    tipRunning: '运行中',
    droppedCalls: (count) => `另有 ${count} 个较早的调用未绘制。`,
    traceHead: 'Agent · 调用',
    legendModel: '模型',
    legendTool: '工具调用',
    legendFailed: '失败的调用',
    legendNeedsYou: '需要你',
    legendWaiting: '等待中',
    legendWorking: '工作中（仅事件）',

    // Delivery
    statsError: (error) => `无法加载交付统计（${error}）。`,
    ratePerDay: (value) => `${value}/天`,
    ratePerWeek: (value) => `${value}/周`,
    bandElite: '精英',
    bandHigh: '高',
    bandMedium: '中',
    bandLow: '低',
    doraDeployFreq: '部署频率',
    doraDeploys: (count) => `${count} 次部署`,
    doraDeployFreqTip: '生产分支上部署工作流的成功运行次数',
    doraLead: '变更前置时间',
    doraLeadTip: '时间窗口内已合并 PR 从打开到合并的中位时长',
    doraCfr: '变更失败率',
    doraFailed: (count) => `${count} 次失败`,
    doraCfrTip: '失败的部署运行次数 / 已完成的部署运行次数',
    doraRestore: '恢复时间',
    doraNotRestored: (count) => `${count} 个未恢复 `,
    doraRestoreTip: '从失败的部署运行到下一次成功运行的中位时长',
    loadingDelivery: '正在加载交付统计…',
    noDelivery: '没有交付统计。',
    prOpened: '已打开',
    prMerged: '已合并',
    prClosed: '未合并关闭',
    prOpenNow: '当前打开',
    prLines: '合并行数',
    bot: '机器人',
    tableProject: '项目',
    thPrMerged24: '24 小时合并的 PR',
    thPrMerged7: '7 天合并的 PR',
    thDeploys7: '7 天部署',
    thLead7: '7 天前置时间',
    thCfr7: '7 天变更失败率',
    deploySourceTooltip: (source) => ` · 部署：${source}`,
    noDeployWorkflow: '未找到部署工作流',
    last24h: '最近 24 小时',
    allProjectsLabel: '· 所有项目',
    last7d: '最近 7 天',
    thPullRequests: '拉取请求',
    th24h: '24 小时',
    th7d: '7 天',
    thContributor: '贡献者',
    th24OpenedMerged: '24 小时打开 / 合并',
    th7OpenedMerged: '7 天打开 / 合并',
    th7Lines: '7 天行数',
    noPrInWindow: '时间窗口内没有拉取请求。',
    deliveryLegend: (hub, time, sources) => `来自 GitHub，通过 ${hub} Hub 的 <code>gh</code> 登录获取，每 5 分钟刷新一次（获取于 ${time}）。DORA 指标为近似值：前置时间为 PR 打开 → 合并；部署为 ${sources}。等级划分遵循 DORA 报告（精英/高/中/低）。`,

    // Tokens & cost
    eventsOnlyTokens: '仅事件：Orca 只报告此 Agent 的状态和工具调用，不报告其 Token。',
    noPrice: '无价格',
    noPriceTitle: '本地价格表中没有此模型的价格',
    reported: (cost) => `${cost} 已上报`,
    reportedTitle: '由 Agent 通过 OpenTelemetry 上报，涵盖整个会话（含子 Agent）',
    noAgents: '范围内没有 Agent。',
    thAgent: 'Agent',
    thModel: '模型',
    thInput: '输入',
    thOutput: '输出',
    thCacheRead: '缓存读取',
    thCacheWrite: '缓存写入',
    thTotal: '合计',
    thEstCost: '预估费用',
    totalRow: '合计',
    tokensFoot: (fleet, prices) => `每个 Agent 行是它自身的使用量${fleet ? '；工作区行是其下所有 Agent 的总和' : ''}。费用是根据本地价格表估算的${prices ? `（价格截至 ${prices}）` : ''}，并非账单；“+”表示部分用量没有价格。“已上报”是 Agent 通过 OpenTelemetry 发送到 Agent Trace Hub（远程主机）的费用。`,

    // Events
    noEvents: '范围内没有事件。',
    levelInfo: '信息',
    levelWarn: '警告',
    levelError: '错误',

    // Sequence view
    seqEmpty: '此时间范围内还没有 Agent 之间的消息。',
    seqDropped: (count) => `另有 ${count} 条较早的消息未显示。`,
    sessionPrompt: '提示词',
    laneShell: '终端',
    laneFiles: '文件',
    laneWeb: '网络',
    laneOtherTools: '其他工具',
    laneYou: '你',
    laneOrcaSub: '编排',
    laneToolsSub: '工具',
    subagentReturn: (duration) => `完成 · ${duration}`,
    needsYouLabel: '需要你',
    waited: (duration) => `等待了 ${duration}`,
    toolFailedSuffix: ' 失败',
    callsGrouped: (count, names) => `${count} 次调用 · ${names}`,
    framePar: '并行',
    frameRetry: '重试',

    // Duration units
    durMs: '毫秒',
    durS: '秒',
    durM: '分',
    durH: '小时',
    durD: '天',
    durLessThan1: '<1秒',

    // Display mapping for strings that come from the worker or core data structures
    eventText: (text) => zhEventText(text),
    nodeName: (name) => zhNodeName(name),
    nodeGroup: (group) => zhNodeGroup(group),
    nodeTask: (task) => (task === 'Agent working (no detail yet)' ? 'Agent 工作中（暂无详情）' : task),
    branchLabel: (branch) => (branch === 'workspace not identified' ? '未识别工作区' : branch),
    projectName: (name) => (name === 'Other' ? '其他' : name),
    hostName: (name) => (['This Mac', 'This PC', 'This machine'].includes(name) ? '本机' : name),
    noticeText: (text) => zhNoticeText(text),
    turnLabel: (text) => zhTurnLabel(text),
  },
};

export function copy(lang = locale()) {
  return COPY[lang] ?? COPY.en;
}

const ZH_NAMES = {
  'Active workspaces': '活动工作区',
  'Workspace': '工作区',
  'Session': '会话',
  'Subagent': '子 Agent',
  'Other agents': '其他 Agent',
  'workspace not identified': '未识别工作区',
};

function zhNodeName(name) {
  return Object.hasOwn(ZH_NAMES, name) ? ZH_NAMES[name] : name;
}

function zhNodeGroup(group) {
  if (group === 'Workspace') return '工作区';
  if (group === 'Subagent') return '子 Agent';
  if (group === 'Agent') return 'Agent';
  return group;
}

const ZH_TURNS = {
  'Turn finished': '回合完成',
  'Turn failed': '回合失败',
  'Turn stopped': '回合已停止',
  'Needs you': '需要你',
  'Context compacted': '上下文已压缩',
};

function zhTurnLabel(text) {
  return Object.hasOwn(ZH_TURNS, text) ? ZH_TURNS[text] : text;
}

function zhEventText(text) {
  if (typeof text !== 'string' || !text) return text;
  if (Object.hasOwn(ZH_TURNS, text)) return ZH_TURNS[text];
  if (text === 'API error') return 'API 错误';
  if (text === 'Error') return '错误';
  const prompt = /^Prompt: ([\s\S]*)$/.exec(text);
  if (prompt) return `提示词：${prompt[1]}`;
  const failed = /^([\s\S]+?) failed(?:: ([\s\S]*))?$/.exec(text);
  if (failed) return `${failed[1]} 调用失败${failed[2] ? `：${failed[2]}` : ''}`;
  return text;
}

const ZH_NOTICES = {
  'Orca did not list its workspaces, so only agents seen through events are shown and transcripts were not read.':
    'Orca 未列出其工作区，因此仅显示通过事件看到的 Agent，且未读取会话记录。',
  'This workspace is on another host with no Agent Trace hub configured, so tokens and cost are missing.':
    '此工作区位于另一台主机上，且未配置 Agent Trace Hub，因此缺少 Token 和费用。',
  'The workspace folder is unknown, so transcripts were not read: tokens and cost are missing.':
    '工作区文件夹未知，因此未读取会话记录：缺少 Token 和费用。',
  'No workspace is focused. Open a workspace in Orca, or pick one above.':
    '没有聚焦的工作区。请在 Orca 中打开一个工作区，或从上方选择一个。',
  'Delivery statistics need an Agent Trace hub: see "Remote hosts" in the plugin README (hub/install.sh, then scripts/pair.sh).':
    '交付统计需要一个 Agent Trace Hub：请查看插件 README 中的“Remote hosts”（先运行 hub/install.sh，再运行 scripts/pair.sh）。',
};

function zhNoticeText(text) {
  if (typeof text !== 'string' || !text) return text;
  if (Object.hasOwn(ZH_NOTICES, text)) return ZH_NOTICES[text];
  let match = /^Remote transcripts unavailable: ([\s\S]*)\.$/.exec(text);
  if (match) return `远程会话记录不可用：${match[1]}。`;
  match = /^Remote workspaces unavailable: ([\s\S]*)\.$/.exec(text);
  if (match) return `远程工作区不可用：${match[1]}。`;
  match = /^Delivery statistics unavailable: ([\s\S]*)\.$/.exec(text);
  if (match) return `交付统计不可用：${match[1]}。`;
  return text;
}
