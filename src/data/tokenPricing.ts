import { TokenPricing } from './types';

export const tokenPricings: TokenPricing[] = [
  // ===== OpenAI (USD) =====
  // Source: https://openai.com/api/pricing/
  {
    id: 'tp-openai-gpt-54',
    modelId: 'openai-gpt-54',
    currency: 'USD',
    inputPrice: 2.50,
    outputPrice: 15.00,
    cachedInputPrice: 0.25,
    batchInputPrice: 1.25,
    batchOutputPrice: 7.50,
    unit: '1M tokens',
    effectiveDate: '2026-03-05',
  },
  {
    id: 'tp-openai-gpt-54-mini',
    modelId: 'openai-gpt-54-mini',
    currency: 'USD',
    inputPrice: 0.75,
    outputPrice: 4.50,
    cachedInputPrice: 0.075,
    batchInputPrice: 0.375,
    batchOutputPrice: 2.25,
    unit: '1M tokens',
    effectiveDate: '2026-03-05',
  },
  {
    id: 'tp-openai-o1',
    modelId: 'openai-o1',
    currency: 'USD',
    inputPrice: 15.00,
    outputPrice: 60.00,
    cachedInputPrice: 7.50,
    unit: '1M tokens',
    effectiveDate: '2024-12-17',
  },
  {
    id: 'tp-openai-o3-mini',
    modelId: 'openai-o3-mini',
    currency: 'USD',
    inputPrice: 1.10,
    outputPrice: 2.00,
    cachedInputPrice: 0.55,
    unit: '1M tokens',
    effectiveDate: '2026-04-01',
  },

  // ===== Anthropic (USD) =====
  // Source: https://www.anthropic.com/pricing
  // Claude Sonnet 4.6: $3/$15, Haiku 4.5: $1/$5, Opus 4.6: $5/$25
  {
    id: 'tp-anthropic-claude-46-sonnet',
    modelId: 'anthropic-claude-46-sonnet',
    currency: 'USD',
    inputPrice: 3.00,
    outputPrice: 15.00,
    cachedInputPrice: 0.30,
    batchInputPrice: 1.50,
    batchOutputPrice: 7.50,
    unit: '1M tokens',
    effectiveDate: '2026-03-13',
  },
  {
    id: 'tp-anthropic-claude-45-haiku',
    modelId: 'anthropic-claude-45-haiku',
    currency: 'USD',
    inputPrice: 1.00,
    outputPrice: 5.00,
    cachedInputPrice: 0.08,
    batchInputPrice: 0.50,
    batchOutputPrice: 2.50,
    unit: '1M tokens',
    effectiveDate: '2026-03-13',
  },
  {
    id: 'tp-anthropic-claude-46-opus',
    modelId: 'anthropic-claude-46-opus',
    currency: 'USD',
    inputPrice: 5.00,
    outputPrice: 25.00,
    cachedInputPrice: 0.50,
    batchInputPrice: 2.50,
    batchOutputPrice: 12.50,
    unit: '1M tokens',
    effectiveDate: '2026-03-13',
  },

  // ===== Google (USD) =====
  // Source: https://ai.google.dev/gemini-api/docs/pricing
  // Gemini 3.1 Pro Preview: $2.00/$12.00 (≤200K), Flash-Lite: $0.10/$0.40
  {
    id: 'tp-google-gemini31-pro-preview',
    modelId: 'google-gemini31-pro-preview',
    currency: 'USD',
    inputPrice: 2.00,
    outputPrice: 12.00,
    cachedInputPrice: 0.20,
    unit: '1M tokens',
    effectiveDate: '2026-04-01',
  },
  {
    id: 'tp-google-gemini31-flash-lite',
    modelId: 'google-gemini31-flash-lite',
    currency: 'USD',
    inputPrice: 0.10,
    outputPrice: 0.40,
    cachedInputPrice: 0.025,
    unit: '1M tokens',
    effectiveDate: '2026-04-01',
  },

  // ===== DeepSeek (USD) =====
  // Source: https://api-docs.deepseek.com/quick_start/pricing
  // DeepSeek-V3.2 unified: $0.28 input / $0.42 output, cache hit $0.028
  {
    id: 'tp-deepseek-v3',
    modelId: 'deepseek-v3',
    currency: 'USD',
    inputPrice: 0.28,
    outputPrice: 0.42,
    cachedInputPrice: 0.028,
    unit: '1M tokens',
    effectiveDate: '2025-12-01',
  },
  {
    id: 'tp-deepseek-r1',
    modelId: 'deepseek-r1',
    currency: 'USD',
    inputPrice: 0.28,
    outputPrice: 0.42,
    cachedInputPrice: 0.028,
    unit: '1M tokens',
    effectiveDate: '2025-12-01',
  },

  // ===== Mistral (USD) =====
  // Source: https://docs.mistral.ai/ & web search
  // Large latest: $0.50/$1.50, Small latest: $0.15/$0.60
  {
    id: 'tp-mistral-large',
    modelId: 'mistral-large',
    currency: 'USD',
    inputPrice: 0.50,
    outputPrice: 1.50,
    unit: '1M tokens',
    effectiveDate: '2025-12-01',
  },
  {
    id: 'tp-mistral-small',
    modelId: 'mistral-small',
    currency: 'USD',
    inputPrice: 0.15,
    outputPrice: 0.60,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },

  // ===== 阿里 Qwen (CNY) =====
  // Source: https://help.aliyun.com/zh/model-studio/models
  // Qwen-Plus: ¥0.8/¥2 (≤128K), Qwen-Turbo: ¥0.3/¥0.6
  {
    id: 'tp-alibaba-qwen-max',
    modelId: 'alibaba-qwen-max',
    currency: 'CNY',
    inputPrice: 20.00,
    outputPrice: 60.00,
    unit: '1M tokens',
    effectiveDate: '2024-09-19',
  },
  {
    id: 'tp-alibaba-qwen-plus',
    modelId: 'alibaba-qwen-plus',
    currency: 'CNY',
    inputPrice: 0.80,
    outputPrice: 2.00,
    unit: '1M tokens',
    effectiveDate: '2024-09-19',
  },
  {
    id: 'tp-alibaba-qwen-turbo',
    modelId: 'alibaba-qwen-turbo',
    currency: 'CNY',
    inputPrice: 0.30,
    outputPrice: 0.60,
    unit: '1M tokens',
    effectiveDate: '2024-09-19',
  },

  // ===== 腾讯 Hunyuan (CNY) =====
  // Source: https://cloud.tencent.com/document/product/1729
  // HY2.0 Instruct: ~¥4.5/¥11.1 (2026年3月调价后)
  {
    id: 'tp-tencent-hunyuan-pro',
    modelId: 'tencent-hunyuan-pro',
    currency: 'CNY',
    inputPrice: 4.50,
    outputPrice: 11.13,
    unit: '1M tokens',
    effectiveDate: '2026-03-13',
  },
  {
    id: 'tp-tencent-hunyuan-standard',
    modelId: 'tencent-hunyuan-standard',
    currency: 'CNY',
    inputPrice: 0.80,
    outputPrice: 2.00,
    unit: '1M tokens',
    effectiveDate: '2026-03-13',
  },

  // ===== 百度 ERNIE (CNY) =====
  // Source: https://cloud.baidu.com/doc/WENXINWORKSHOP/s/pricing
  // ERNIE 4.0: ~¥3-6/百万, ERNIE 3.5: 更低
  {
    id: 'tp-baidu-ernie4',
    modelId: 'baidu-ernie4',
    currency: 'CNY',
    inputPrice: 3.00,
    outputPrice: 6.00,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },
  {
    id: 'tp-baidu-ernie35',
    modelId: 'baidu-ernie35',
    currency: 'CNY',
    inputPrice: 0.80,
    outputPrice: 2.00,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },

  // ===== 字节 Doubao (CNY) =====
  // Source: https://www.volcengine.com/docs/82379/1298454
  // Doubao-Pro: ~¥0.8/¥2, Doubao-Lite: ~¥0.3/¥0.6
  {
    id: 'tp-bytedance-doubao-pro',
    modelId: 'bytedance-doubao-pro',
    currency: 'CNY',
    inputPrice: 0.80,
    outputPrice: 2.00,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },
  {
    id: 'tp-bytedance-doubao-lite',
    modelId: 'bytedance-doubao-lite',
    currency: 'CNY',
    inputPrice: 0.30,
    outputPrice: 0.60,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },

  // ===== 智谱 GLM (CNY) =====
  // Source: https://open.bigmodel.cn/pricing & web search
  // GLM-4-Plus: ¥5/百万 (2025价格战期间), GLM-4-Flash: 免费/极低
  {
    id: 'tp-zhipu-glm4',
    modelId: 'zhipu-glm4',
    currency: 'CNY',
    inputPrice: 15.00,
    outputPrice: 15.00,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },
  {
    id: 'tp-zhipu-glm4-plus',
    modelId: 'zhipu-glm4-plus',
    currency: 'CNY',
    inputPrice: 5.00,
    outputPrice: 5.00,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },
  {
    id: 'tp-zhipu-glm4-flash',
    modelId: 'zhipu-glm4-flash',
    currency: 'CNY',
    inputPrice: 0,
    outputPrice: 0,
    unit: '1M tokens',
    effectiveDate: '2024-06-05',
  },
  {
    id: 'tp-zhipu-glm4v',
    modelId: 'zhipu-glm4v',
    currency: 'CNY',
    inputPrice: 15.00,
    outputPrice: 15.00,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },

  // ===== MiniMax (CNY) =====
  // Source: https://platform.minimaxi.com & web search
  // 最新主推 M2.5, M2.7 系列, 输入 ¥2.1 / 输出 ¥8.4
  {
    id: 'tp-minimax-m27',
    modelId: 'minimax-m27',
    currency: 'CNY',
    inputPrice: 2.10,
    outputPrice: 8.40,
    cachedInputPrice: 0.42,
    unit: '1M tokens',
    effectiveDate: '2025-10-01',
  },
  {
    id: 'tp-minimax-m25',
    modelId: 'minimax-m25',
    currency: 'CNY',
    inputPrice: 2.10,
    outputPrice: 8.40,
    cachedInputPrice: 0.21,
    unit: '1M tokens',
    effectiveDate: '2025-06-01',
  },

  // ===== 小米 MiMo (CNY) =====
  // Source: web search — MiMo-V2-Flash
  // 输入: ¥0.7/百万, 输出: ¥2.1/百万, 缓存: ¥0.07/百万
  {
    id: 'tp-xiaomi-milm-large',
    modelId: 'xiaomi-milm-large',
    currency: 'CNY',
    inputPrice: 0.70,
    outputPrice: 2.10,
    cachedInputPrice: 0.07,
    unit: '1M tokens',
    effectiveDate: '2026-01-01',
  },
  {
    id: 'tp-xiaomi-milm-lite',
    modelId: 'xiaomi-milm-lite',
    currency: 'CNY',
    inputPrice: 0.30,
    outputPrice: 0.90,
    unit: '1M tokens',
    effectiveDate: '2026-01-01',
  },
];
