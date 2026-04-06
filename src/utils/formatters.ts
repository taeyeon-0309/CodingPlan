import { Currency } from '../data/types';

/**
 * 格式化数字为价格字符串
 */
export function formatPrice(
  amount: number,
  currency: Currency,
  options?: { compact?: boolean; showUnit?: boolean }
): string {
  if (amount === 0) return 'Free';

  const symbol = currency === 'USD' ? '$' : '¥';

  if (options?.compact && amount >= 1000) {
    return `${symbol}${(amount / 1000).toFixed(1)}K`;
  }

  if (amount < 0.01) {
    return `${symbol}${amount.toFixed(4)}`;
  }
  if (amount < 1) {
    return `${symbol}${amount.toFixed(3)}`;
  }
  if (amount < 100) {
    return `${symbol}${amount.toFixed(2)}`;
  }
  return `${symbol}${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

/**
 * 格式化 token 数量
 */
export function formatTokens(tokens: number): string {
  if (tokens >= 1_000_000_000) {
    return `${(tokens / 1_000_000_000).toFixed(1)}B`;
  }
  if (tokens >= 1_000_000) {
    return `${(tokens / 1_000_000).toFixed(tokens % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  if (tokens >= 1_000) {
    return `${(tokens / 1_000).toFixed(tokens % 1_000 === 0 ? 0 : 1)}K`;
  }
  return tokens.toLocaleString();
}

/**
 * 格式化上下文窗口大小
 */
export function formatContextWindow(tokens: number): string {
  if (tokens >= 1_000_000) {
    return `${(tokens / 1_000_000).toFixed(tokens % 1_000_000 === 0 ? 0 : 1)}M`;
  }
  return `${(tokens / 1_000).toFixed(0)}K`;
}

/**
 * 格式化月费用
 */
export function formatMonthlyCost(amount: number, currency: Currency): string {
  const symbol = currency === 'USD' ? '$' : '¥';
  if (amount < 0.01) return `< ${symbol}0.01`;
  if (amount >= 10000) {
    return `${symbol}${(amount / 1000).toFixed(1)}K`;
  }
  return `${symbol}${amount.toFixed(2)}`;
}

/**
 * 格式化日期
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'short',
  });
}

/**
 * 格式化 RPM
 */
export function formatRPM(rpm: number | null): string {
  if (rpm === null) return '—';
  if (rpm >= 1000) return `${(rpm / 1000).toFixed(rpm % 1000 === 0 ? 0 : 1)}K`;
  return rpm.toString();
}
