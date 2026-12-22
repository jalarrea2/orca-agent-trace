// Number and name formatting for the view. Pure.
import { copy, locale } from './i18n.js';

// 412 → "<1s", 7100 → "7.1s", 41000 → "41s", 65000 → "1m 05s", 8040000 → "2h 14m".
// `axis` drops the padding and zero parts, for tick labels: 60000 → "1m", 5400000 → "1h 30m".
// The units follow the view language: 7100 → "7.1秒", 65000 → "1分 05秒", 8040000 → "2小时 14分".
export function fmtDuration(ms, axis = false) {
  if (!Number.isFinite(ms) || ms < 0) return '';
  const c = copy();
  if (ms < 1000) return axis ? `${Math.round(ms)}${c.durMs}` : c.durLessThan1;
  const seconds = ms / 1000;
  if (seconds < 10 && !axis) return `${seconds.toFixed(1)}${c.durS}`;
  if (seconds < 60) return `${Math.round(seconds)}${c.durS}`;
  const totalMinutes = Math.floor(seconds / 60);
  const restSeconds = Math.floor(seconds % 60);
  if (totalMinutes < 60) {
    if (axis) return restSeconds ? `${totalMinutes}${c.durM} ${restSeconds}${c.durS}` : `${totalMinutes}${c.durM}`;
    return `${totalMinutes}${c.durM} ${String(restSeconds).padStart(2, '0')}${c.durS}`;
  }
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  if (hours < 48) return axis && !minutes ? `${hours}${c.durH}` : `${hours}${c.durH} ${String(minutes).padStart(axis ? 1 : 2, '0')}${c.durM}`;
  const days = Math.floor(hours / 24);
  return `${days}${c.durD} ${hours % 24}${c.durH}`;
}

// 583300 → "583.3K", 1240000 → "1.24M".
export function fmtTokens(count) {
  if (!Number.isFinite(count)) return '';
  if (count < 1000) return String(Math.round(count));
  if (count < 1e6) return `${(count / 1e3).toFixed(count < 1e5 ? 1 : 0)}K`;
  if (count < 1e9) return `${(count / 1e6).toFixed(2)}M`;
  return `${(count / 1e9).toFixed(2)}B`;
}

export function fmtCost(usd) {
  if (!Number.isFinite(usd)) return '';
  if (usd === 0) return '$0';
  if (usd < 0.01) return '<$0.01';
  if (usd < 100) return `$${usd.toFixed(2)}`;
  return `$${Math.round(usd).toLocaleString('en-US')}`;
}

export function fmtClock(ts) {
  const date = new Date(ts);
  const two = (value) => String(value).padStart(2, '0');
  return `${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}`;
}

// '2026-11-12' → '2026年11月12日' in Chinese; kept as written in English.
export function fmtDate(value) {
  const text = String(value ?? '');
  if (locale() !== 'zh') return text;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return text;
  return `${Number(match[1])}年${Number(match[2])}月${Number(match[3])}日`;
}

// 'claude-opus-5-5-20261001' → 'Opus 5.5'; 'gpt-6-sol' → 'GPT-6 Sol'; anything else stays as it is.
export function prettyModel(model) {
  if (typeof model !== 'string' || !model) return '';
  let id = model.slice(model.lastIndexOf('/') + 1).replace(/\[[^\]]*\]$/, '').replace(/-\d{8}$/, '');
  const claude = /^claude-([a-z]+)-(\d+)(?:-(\d+))?$/.exec(id);
  if (claude) return `${cap(claude[1])} ${claude[2]}${claude[3] ? `.${claude[3]}` : ''}`;
  const gpt = /^gpt-([\d.]+)(?:-(.+))?$/.exec(id);
  if (gpt) return `GPT-${gpt[1]}${gpt[2] ? ` ${gpt[2].split('-').map(cap).join(' ')}` : ''}`;
  const gemini = /^gemini-([\d.]+)-(.+)$/.exec(id);
  if (gemini) return `Gemini ${gemini[1]} ${gemini[2].split('-').map(cap).join(' ')}`;
  return id;
}

function cap(word) {
  return word ? word.charAt(0).toUpperCase() + word.slice(1) : '';
}

const STEPS = [
  1000, 2000, 5000, 10_000, 15_000, 30_000, 60_000, 120_000, 300_000, 600_000, 900_000, 1_800_000,
  3_600_000, 7_200_000, 10_800_000, 21_600_000, 43_200_000, 86_400_000, 172_800_000,
];

// The smallest round step that is at least `ms`.
export function niceStep(ms) {
  return STEPS.find((step) => step >= ms) ?? STEPS[STEPS.length - 1];
}
