// ============================================
// 共享类型定义
// ============================================

export type Region = 'cn' | 'global';
export type Currency = 'USD' | 'CNY';
export type ModelCategory = 'chat' | 'embedding' | 'image' | 'audio' | 'code' | 'multimodal';
export type PerformanceTier = 'flagship' | 'standard' | 'lite';

export interface Provider {
  id: string;
  name: string;
  nameZh: string;
  logo: string;
  website: string;
  pricingUrl: string;
  region: Region;
  description: string;
  color: string;
}

export interface Model {
  id: string;
  providerId: string;
  name: string;
  category: ModelCategory;
  releaseDate: string;
  contextWindow: number;
  maxOutput: number;
  performanceTier: PerformanceTier;
  supportsStreaming: boolean;
  supportsFunctionCall: boolean;
  supportsVision: boolean;
  knowledgeCutoff: string | null;
  isActive: boolean;
}

export interface TokenPricing {
  id: string;
  modelId: string;
  currency: Currency;
  inputPrice: number;
  outputPrice: number;
  cachedInputPrice?: number;
  batchInputPrice?: number;
  batchOutputPrice?: number;
  unit: '1M tokens';
  effectiveDate: string;
}

export interface CodingPlan {
  id: string;
  providerId: string;
  planName: string;
  monthlyPrice: number;
  currency: Currency;
  includedFeatures: string[];
  modelsIncluded: string[];
  isRecommended: boolean;
  planUrl?: string;
}

export interface ModelLimits {
  id: string;
  modelId: string;
  rps: number | null;
  rpm: number | null;
  dailyTokenLimit: number | null;
  freeQuota: number;
  freeQuotaUnit: string;
  notes: string;
}

export interface PriceHistoryEntry {
  id: string;
  modelId: string;
  oldInputPrice: number;
  newInputPrice: number;
  oldOutputPrice: number;
  newOutputPrice: number;
  changeDate: string;
  reason: string;
}

// 用于展示的合并数据
export interface ModelWithDetails {
  model: Model;
  provider: Provider;
  pricing: TokenPricing | undefined;
  limits: ModelLimits | undefined;
}
