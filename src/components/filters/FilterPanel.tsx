import { Search } from 'lucide-react';
import { Region, PerformanceTier } from '../../data/types';

export interface FilterState {
  search: string;
  region: Region | 'all';
  tier: PerformanceTier | 'all';
  providerId: string | 'all';
}

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  providerOptions: { id: string; name: string; count: number }[];
  counts: {
    total: number;
    cn: number;
    global: number;
    flagship: number;
    standard: number;
    lite: number;
  };
}

export default function FilterPanel({ filters, onFilterChange, providerOptions, counts }: FilterPanelProps) {
  const update = (partial: Partial<FilterState>) => {
    onFilterChange({ ...filters, ...partial });
  };

  return (
    <div className="toolbar" id="filter-panel">
      {/* Search */}
      <div className="search-bar" id="search-bar">
        <Search className="search-bar-icon" size={16} />
        <input
          type="text"
          placeholder="搜索模型或厂商..."
          value={filters.search}
          onChange={(e) => update({ search: e.target.value })}
          id="search-input"
        />
      </div>

      <div className="toolbar-divider" />

      {/* Region filter */}
      <div className="filter-chips" id="region-filters">
        <button
          className={`filter-chip ${filters.region === 'all' ? 'active' : ''}`}
          onClick={() => update({ region: 'all' })}
          id="filter-region-all"
        >
          全部
          <span className="filter-chip-count">{counts.total}</span>
        </button>
        <button
          className={`filter-chip ${filters.region === 'global' ? 'active' : ''}`}
          onClick={() => update({ region: 'global' })}
          id="filter-region-global"
        >
          🌍 国际
          <span className="filter-chip-count">{counts.global}</span>
        </button>
        <button
          className={`filter-chip ${filters.region === 'cn' ? 'active' : ''}`}
          onClick={() => update({ region: 'cn' })}
          id="filter-region-cn"
        >
          🇨🇳 中国
          <span className="filter-chip-count">{counts.cn}</span>
        </button>
      </div>

      <div className="toolbar-divider" />

      {/* Tier filter */}
      <div className="filter-chips" id="tier-filters">
        <button
          className={`filter-chip ${filters.tier === 'all' ? 'active' : ''}`}
          onClick={() => update({ tier: 'all' })}
          id="filter-tier-all"
        >
          全部等级
        </button>
        <button
          className={`filter-chip ${filters.tier === 'flagship' ? 'active' : ''}`}
          onClick={() => update({ tier: 'flagship' })}
          id="filter-tier-flagship"
        >
          🏆 旗舰
          <span className="filter-chip-count">{counts.flagship}</span>
        </button>
        <button
          className={`filter-chip ${filters.tier === 'standard' ? 'active' : ''}`}
          onClick={() => update({ tier: 'standard' })}
          id="filter-tier-standard"
        >
          ⚡ 标准
          <span className="filter-chip-count">{counts.standard}</span>
        </button>
        <button
          className={`filter-chip ${filters.tier === 'lite' ? 'active' : ''}`}
          onClick={() => update({ tier: 'lite' })}
          id="filter-tier-lite"
        >
          🍃 轻量
          <span className="filter-chip-count">{counts.lite}</span>
        </button>
      </div>
    </div>
  );
}
