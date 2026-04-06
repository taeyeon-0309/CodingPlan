import { useState, useMemo } from 'react';
import { Calculator, TrendingDown } from 'lucide-react';
import { models } from '../../data/models';
import { providers } from '../../data/providers';
import { tokenPricings } from '../../data/tokenPricing';
import { Currency, ModelWithDetails } from '../../data/types';
import { calculateMonthlyCost } from '../../utils/calculations';
import { formatMonthlyCost } from '../../utils/formatters';
import { convertCurrency } from '../../data/exchangeRate';

interface CostCalculatorProps {
  currency: Currency;
}

export default function CostCalculator({ currency }: CostCalculatorProps) {
  const [monthlyTokens, setMonthlyTokens] = useState<string>('10');
  const [inputRatio, setInputRatio] = useState<string>('70');

  const tokensNum = parseFloat(monthlyTokens) || 0;
  const ratioNum = Math.min(100, Math.max(0, parseFloat(inputRatio) || 70));
  const totalTokens = tokensNum * 1_000_000;
  const inputTokens = totalTokens * (ratioNum / 100);
  const outputTokens = totalTokens * (1 - ratioNum / 100);

  const results = useMemo(() => {
    if (totalTokens <= 0) return [];

    const costs: Array<{
      model: ModelWithDetails;
      cost: number;
    }> = [];

    for (const pricing of tokenPricings) {
      const model = models.find((m) => m.id === pricing.modelId);
      const provider = providers.find((p) => p.id === model?.providerId);
      if (!model || !provider) continue;

      const cost = calculateMonthlyCost(pricing, inputTokens, outputTokens, currency);

      costs.push({
        model: { model, provider, pricing, limits: undefined },
        cost,
      });
    }

    return costs
      .filter((c) => c.cost > 0)
      .sort((a, b) => a.cost - b.cost);
  }, [totalTokens, inputTokens, outputTokens, currency]);

  const maxCost = results.length > 0 ? results[results.length - 1].cost : 1;

  return (
    <div className="calculator-section" id="cost-calculator">
      <div className="calc-hero">
        <h1>
          <Calculator size={28} style={{ verticalAlign: 'middle', marginRight: 8 }} />
          成本计算器
        </h1>
        <p>输入你的月预估用量，一键对比各模型费用</p>
      </div>

      <div className="calc-card">
        <div className="calc-form">
          <div className="form-group">
            <label className="form-label" htmlFor="calc-tokens">月均 Token 用量</label>
            <input
              id="calc-tokens"
              className="form-input"
              type="number"
              min="0"
              step="1"
              value={monthlyTokens}
              onChange={(e) => setMonthlyTokens(e.target.value)}
              placeholder="10"
            />
            <span className="form-hint">单位：百万 tokens（M）| 当前: {(totalTokens / 1_000_000).toFixed(1)}M tokens</span>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="calc-ratio">输入 / 输出比例</label>
            <input
              id="calc-ratio"
              className="form-input"
              type="range"
              min="10"
              max="90"
              step="5"
              value={inputRatio}
              onChange={(e) => setInputRatio(e.target.value)}
            />
            <span className="form-hint">
              输入 {ratioNum}% / 输出 {100 - ratioNum}% — 
              输入 {(inputTokens / 1_000_000).toFixed(1)}M, 输出 {(outputTokens / 1_000_000).toFixed(1)}M
            </span>
          </div>
        </div>

        {results.length > 0 && (
          <div className="calc-results">
            <h3>
              <TrendingDown size={18} />
              费用排名（{currency === 'USD' ? '美元' : '人民币'}/月）
            </h3>
            {results.map((result, index) => (
              <div className="result-item animate-in" key={result.model.model.id} style={{ animationDelay: `${index * 30}ms` }}>
                <div className={`result-rank ${index === 0 ? 'top-1' : index === 1 ? 'top-2' : index === 2 ? 'top-3' : ''}`}>
                  #{index + 1}
                </div>
                <div className="provider-logo" style={{ background: result.model.provider.color + '20', color: result.model.provider.color, flexShrink: 0 }}>
                  {result.model.provider.logo}
                </div>
                <div className="result-info">
                  <div className="result-model">{result.model.model.name}</div>
                  <div className="result-provider">{result.model.provider.nameZh}</div>
                </div>
                <div className="result-bar-container">
                  <div
                    className="result-bar"
                    style={{ width: `${Math.max(3, (result.cost / maxCost) * 100)}%` }}
                  />
                </div>
                <div className="result-cost">
                  {formatMonthlyCost(result.cost, currency)}
                  <span className="result-cost-unit"> /月</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalTokens <= 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">🧮</div>
            <h3>输入用量开始计算</h3>
            <p>设置你的月均 token 用量，立即查看各模型费用对比</p>
          </div>
        )}
      </div>
    </div>
  );
}
