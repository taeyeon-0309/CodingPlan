// 汇率常量（手动维护，定期更新）
export const EXCHANGE_RATES = {
  USD_TO_CNY: 7.24,
  CNY_TO_USD: 0.138,
} as const;

export const LAST_RATE_UPDATE = '2025-03-01';

export function convertToUSD(amount: number, fromCurrency: 'USD' | 'CNY'): number {
  if (fromCurrency === 'USD') return amount;
  return amount * EXCHANGE_RATES.CNY_TO_USD;
}

export function convertToCNY(amount: number, fromCurrency: 'USD' | 'CNY'): number {
  if (fromCurrency === 'CNY') return amount;
  return amount * EXCHANGE_RATES.USD_TO_CNY;
}

export function convertCurrency(
  amount: number,
  fromCurrency: 'USD' | 'CNY',
  toCurrency: 'USD' | 'CNY'
): number {
  if (fromCurrency === toCurrency) return amount;
  if (toCurrency === 'USD') return convertToUSD(amount, fromCurrency);
  return convertToCNY(amount, fromCurrency);
}
