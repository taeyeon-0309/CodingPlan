import { useMemo, useState } from 'react';
import { Download, FileJson, FileSpreadsheet, Layers, Sparkles } from 'lucide-react';
import { models } from '../data/models';
import { providers } from '../data/providers';
import { tokenPricings } from '../data/tokenPricing';
import { modelLimits } from '../data/limits';
import { codingPlans } from '../data/codingPlans';
import { Currency, ModelWithDetails } from '../data/types';
import ComparisonTable from '../components/comparison/ComparisonTable';
import FilterPanel, { FilterState } from '../components/filters/FilterPanel';
import { exportToCSV, exportToJSON } from '../utils/export';
import { formatPrice } from '../utils/formatters';
import { convertCurrency } from '../data/exchangeRate';

interface HomeProps {
  currency: Currency;
}

export default function Home({ currency }: HomeProps) {
  const [activeTab, setActiveTab] = useState<'token' | 'plan'>('token');
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    region: 'all',
    tier: 'all',
    providerId: 'all',
  });

  // Merge all data
  const allModels: ModelWithDetails[] = useMemo(() => {
    return models
      .filter((m) => m.isActive)
      .map((model) => ({
        model,
        provider: providers.find((p) => p.id === model.providerId)!,
        pricing: tokenPricings.find((tp) => tp.modelId === model.id),
        limits: modelLimits.find((l) => l.modelId === model.id),
      }))
      .filter((item) => item.provider);
  }, []);

  // Apply filters
  const filteredModels = useMemo(() => {
    return allModels.filter((item) => {
      // Search
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const match =
          item.model.name.toLowerCase().includes(query) ||
          item.provider.name.toLowerCase().includes(query) ||
          item.provider.nameZh.includes(filters.search);
        if (!match) return false;
      }
      // Region
      if (filters.region !== 'all' && item.provider.region !== filters.region) return false;
      // Tier
      if (filters.tier !== 'all' && item.model.performanceTier !== filters.tier) return false;
      // Provider
      if (filters.providerId !== 'all' && item.provider.id !== filters.providerId) return false;

      return true;
    });
  }, [allModels, filters]);

  // Counts for filter chips
  const counts = useMemo(() => ({
    total: allModels.length,
    cn: allModels.filter((m) => m.provider.region === 'cn').length,
    global: allModels.filter((m) => m.provider.region === 'global').length,
    flagship: allModels.filter((m) => m.model.performanceTier === 'flagship').length,
    standard: allModels.filter((m) => m.model.performanceTier === 'standard').length,
    lite: allModels.filter((m) => m.model.performanceTier === 'lite').length,
  }), [allModels]);

  const plansByProvider = useMemo(() => {
    const map = new Map<string, typeof codingPlans>();
    codingPlans.forEach(plan => {
      if (!map.has(plan.providerId)) {
        map.set(plan.providerId, []);
      }
      map.get(plan.providerId)!.push(plan);
    });
    return Array.from(map.entries());
  }, []);

  const providerOptions = useMemo(() => {
    const map = new Map<string, { id: string; name: string; count: number }>();
    allModels.forEach((item) => {
      if (!map.has(item.provider.id)) {
        map.set(item.provider.id, { id: item.provider.id, name: item.provider.nameZh, count: 0 });
      }
      map.get(item.provider.id)!.count++;
    });
    return Array.from(map.values());
  }, [allModels]);

  // Stats
  const stats = useMemo(() => {
    const cheapest = allModels
      .filter(m => m.pricing && m.pricing.inputPrice > 0)
      .reduce((min, m) => {
        const price = convertCurrency(m.pricing!.inputPrice, m.pricing!.currency, 'USD');
        return price < min ? price : min;
      }, Infinity);

    return {
      providers: providers.length,
      models: allModels.length,
      cheapestInput: cheapest === Infinity ? 0 : cheapest,
    };
  }, [allModels]);

  return (
    <div>
      {/* Hero */}
      <section className="hero" id="hero-section">
        <div className="hero-badge">
          <Sparkles size={12} />
          实时更新 · 覆盖 {stats.providers} 家厂商
        </div>
        <h1>大模型定价一站式对比</h1>
        <p>
          对比 OpenAI、Claude、Gemini、通义千问等主流 AI 模型的 API 定价、
          用量限制和成本，助你做出最优选择
        </p>
      </section>

      {/* Stats */}
      <div className="stats-row" id="stats-row">
        <div className="stat-item">
          <div className="stat-value">{stats.providers}</div>
          <div className="stat-label">厂商覆盖</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{stats.models}</div>
          <div className="stat-label">模型数量</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">${stats.cheapestInput.toFixed(2)}</div>
          <div className="stat-label">最低输入价 / 1M</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-nav" id="tab-nav">
        <button
          className={`tab-btn ${activeTab === 'token' ? 'active' : ''}`}
          onClick={() => setActiveTab('token')}
          id="tab-token"
        >
          <Layers size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
          Token 定价对比
        </button>
        <button
          className={`tab-btn ${activeTab === 'plan' ? 'active' : ''}`}
          onClick={() => setActiveTab('plan')}
          id="tab-plan"
        >
          <Sparkles size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
          订阅方案对比
        </button>
      </div>

      {activeTab === 'token' && (
        <>
          {/* Filters + Export */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap', marginBottom: 8 }}>
            <FilterPanel
              filters={filters}
              onFilterChange={setFilters}
              providerOptions={providerOptions}
              counts={counts}
            />
            <div className="toolbar-group">
              <button
                className="btn btn-sm"
                onClick={() => exportToCSV(filteredModels, currency)}
                id="export-csv"
              >
                <FileSpreadsheet size={14} /> CSV
              </button>
              <button
                className="btn btn-sm"
                onClick={() => exportToJSON(filteredModels)}
                id="export-json"
              >
                <FileJson size={14} /> JSON
              </button>
            </div>
          </div>

          {/* Table */}
          {filteredModels.length > 0 ? (
            <ComparisonTable data={filteredModels} currency={currency} />
          ) : (
            <div className="table-container">
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3>没有匹配的模型</h3>
                <p>尝试调整筛选条件</p>
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === 'plan' && (
        <div>
          <div className="section-header">
            <div>
              <h2 className="section-title">📋 订阅方案对比</h2>
              <p className="section-subtitle">各厂商的 Coding Plan / 消费者订阅方案</p>
            </div>
          </div>
          <div className="plans-container" id="plans-grid">
            {plansByProvider.map(([providerId, plans]) => {
              const provider = providers.find((p) => p.id === providerId);
              if (!provider) return null;

              return (
                <div key={providerId} className="provider-plan-section">
                  <h3 className="provider-plan-title">
                    {provider.logo} <span style={{ marginLeft: 6 }}>{provider.nameZh} 方案</span>
                  </h3>
                  <div className="plans-row">
                    {plans.map((plan) => {
                      const displayPrice = convertCurrency(plan.monthlyPrice, plan.currency, currency);

                      return (
                        <div
                          className={`plan-card ${plan.isRecommended ? 'recommended' : ''}`}
                          key={plan.id}
                          id={`plan-${plan.id}`}
                        >
                          <div className="plan-name">{plan.planName}</div>
                          <div className="plan-price">
                            {displayPrice === 0
                              ? 'Free'
                              : formatPrice(displayPrice, currency)}
                            <span className="plan-price-unit"> /月</span>
                          </div>
                          <ul className="plan-features">
                            {plan.includedFeatures.map((feature, i) => (
                              <li key={i}>{feature}</li>
                            ))}
                          </ul>
                          <a
                            href={plan.planUrl || provider.pricingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm"
                            style={{
                              marginTop: 'auto',
                              display: 'block',
                              textAlign: 'center',
                              backgroundColor: plan.isRecommended ? 'var(--primary)' : 'var(--bg-secondary)',
                              color: plan.isRecommended ? '#fff' : 'inherit',
                              textDecoration: 'none'
                            }}
                          >
                            前往订阅
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
