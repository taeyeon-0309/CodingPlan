import { TokenPricing, Currency } from '../data/types';
import { convertCurrency } from '../data/exchangeRate';

/**
 * 计算月度成本
 * @param pricing - 模型定价
 * @param monthlyInputTokens - 月输入 tokens (单位: tokens)
 * @param monthlyOutputTokens - 月输出 tokens (单位: tokens)
 * @param displayCurrency - 显示币种
 */
export function calculateMonthlyCost(
  pricing: TokenPricing,
  monthlyInputTokens: number,
  monthlyOutputTokens: number,
  displayCurrency: Currency
): number {
  // 价格单位是 per 1M tokens
  const inputCost = (monthlyInputTokens / 1_000_000) * pricing.inputPrice;
  const outputCost = (monthlyOutputTokens / 1_000_000) * pricing.outputPrice;
  const totalCost = inputCost + outputCost;

  return convertCurrency(totalCost, pricing.currency, displayCurrency);
}

/**
 * 计算使用缓存时的月度成本
 */
export function calculateCachedMonthlyCost(
  pricing: TokenPricing,
  monthlyInputTokens: number,
  monthlyOutputTokens: number,
  cacheHitRate: number, // 0-1
  displayCurrency: Currency
): number {
  const cachedPrice = pricing.cachedInputPrice ?? pricing.inputPrice;
  const cachedTokens = monthlyInputTokens * cacheHitRate;
  const uncachedTokens = monthlyInputTokens * (1 - cacheHitRate);

  const inputCost =
    (uncachedTokens / 1_000_000) * pricing.inputPrice +
    (cachedTokens / 1_000_000) * cachedPrice;
  const outputCost = (monthlyOutputTokens / 1_000_000) * pricing.outputPrice;
  const totalCost = inputCost + outputCost;

  return convertCurrency(totalCost, pricing.currency, displayCurrency);
}
