import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildSequence } from '../view/sequence.js';
import { COPY, copy, locale, resolveLocale } from '../view/i18n.js';

test('i18n: chooses Chinese for zh tags, English for everything else, with fallbacks', () => {
  assert.equal(resolveLocale('zh-CN', undefined), 'zh');
  assert.equal(resolveLocale('zh-TW', undefined), 'zh');
  assert.equal(resolveLocale('zh', 'en-US'), 'zh', 'window.orca.locale wins over navigator.language');
  assert.equal(resolveLocale('en-US', 'zh-CN'), 'en', 'window.orca.locale wins over navigator.language');
  assert.equal(resolveLocale('', 'zh-TW'), 'zh', 'an empty orca locale falls back to navigator.language');
  assert.equal(resolveLocale(undefined, 'zh-CN'), 'zh');
  assert.equal(resolveLocale(null, 'zh-Hant'), 'zh');
  assert.equal(resolveLocale(undefined, undefined), 'en', 'missing locale falls back to English');
  assert.equal(resolveLocale('', ''), 'en');
  assert.equal(resolveLocale('fr-FR', 'fr-FR'), 'en', 'only zh tags select Chinese');
});

test('i18n: locale() reads window.orca.locale first', () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'window');
  try {
    globalThis.window = { orca: { locale: 'zh-CN' } };
    assert.equal(locale(), 'zh');
    globalThis.window = { orca: { locale: 'en-US' } };
    assert.equal(locale(), 'en');
    globalThis.window = { orca: {} };
    assert.equal(locale(), 'en', 'in Node the navigator fallback is en-US');
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'window', descriptor);
    else delete globalThis.window;
  }
});

test('i18n: English copy keeps the original words and Chinese copy uses the glossary', () => {
  assert.deepEqual(Object.keys(COPY.zh).sort(), Object.keys(COPY.en).sort(), 'both languages have the same keys');
  assert.equal(copy('en').tabTokens, 'Tokens & cost');
  assert.equal(copy('zh').tabTokens, 'Token 与费用');
  assert.equal(copy('en').tabTrace, 'Trace');
  assert.equal(copy('zh').tabTrace, '轨迹');
  assert.equal(copy('zh').emptyWorkspace, '所选时间范围内此工作区没有 Agent 活动。');
  assert.equal(copy('zh').eventText('Turn failed'), '回合失败');
  assert.equal(copy('zh').eventText('Prompt: ship it'), '提示词：ship it');
  assert.equal(copy('zh').eventText('Bash failed: pnpm test'), 'Bash 调用失败：pnpm test');
  assert.equal(copy('en').eventText('Turn failed'), 'Turn failed', 'English keeps the core event text');
  assert.equal(copy('zh').hostName('This Mac'), '本机');
  assert.equal(copy('en').hostName('This Mac'), 'This Mac');
  assert.equal(
    copy('zh').noticeText('Orca did not list its workspaces, so only agents seen through events are shown and transcripts were not read.'),
    'Orca 未列出其工作区，因此仅显示通过事件看到的 Agent，且未读取会话记录。',
  );
  assert.equal(
    copy('zh').noticeText('Remote transcripts unavailable: srv did not answer (HTTP 401).'),
    '远程会话记录不可用：srv did not answer (HTTP 401)。',
  );
});

test('i18n: the sequence view localizes display copy but keeps logic kinds', () => {
  const snapshot = {
    scope: 'workspace',
    nodes: [
      { id: 'root', kind: 'workspace', group: 'Workspace', name: 'w', state: 'done', startedAt: 0, endedAt: 100, parentId: null },
      { id: 'a', parentId: 'root', kind: 'agent', group: 'Claude Code', agent: 'claude', name: 'Lead', state: 'done', startedAt: 0, endedAt: 100, model: '' },
    ],
    spans: [
      { nodeId: 'a', kind: 'state', name: 'blocked', start: 20, end: 40 },
      { nodeId: 'a', kind: 'tool', name: 'Bash', label: '', start: 50, end: 60, error: true },
    ],
    events: [{ ts: 70, nodeId: 'a', level: 'warn', text: 'Turn stopped' }],
    messages: [{ ts: 1, from: 'you', to: 'a', kind: 'prompt', verb: '', label: '', error: false }],
  };
  const originalWindow = globalThis.window;
  try {
    globalThis.window = { orca: { locale: 'zh-CN' } };
    const sequence = buildSequence(snapshot, { now: 100, tools: true });
    assert.equal(sequence.lanes.find((lane) => lane.kind === 'you').label, '你');
    assert.equal(sequence.lanes.find((lane) => lane.kind === 'tool').label, '终端');
    assert.ok(sequence.rows.some((row) => row.kind === 'needs-you' && row.label === '需要你'));
    assert.ok(sequence.rows.some((row) => row.kind === 'failed' && row.label === 'Bash 失败'));
    assert.ok(sequence.rows.some((row) => row.kind === 'stopped' && row.label === '回合已停止'));
    assert.ok(sequence.rows.some((row) => row.kind === 'prompt' && row.label === '提示词'));

    globalThis.window = { orca: { locale: 'en-US' } };
    const english = buildSequence(snapshot, { now: 100, tools: true });
    assert.equal(english.lanes.find((lane) => lane.kind === 'you').label, 'You');
    assert.equal(english.lanes.find((lane) => lane.kind === 'tool').label, 'Shell');
    assert.ok(english.rows.some((row) => row.kind === 'stopped' && row.label === 'Turn stopped'));
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});
