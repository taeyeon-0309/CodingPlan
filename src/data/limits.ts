import { ModelLimits } from './types';

export const modelLimits: ModelLimits[] = [
  // OpenAI
  { id: 'lim-openai-gpt-54', modelId: 'openai-gpt-54', rps: 500, rpm: 10000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Rate limits vary by usage tier' },
  { id: 'lim-openai-gpt-54-mini', modelId: 'openai-gpt-54-mini', rps: 500, rpm: 30000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Higher rate limits available' },
  { id: 'lim-openai-o1', modelId: 'openai-o1', rps: 500, rpm: 10000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Reasoning model, longer response time' },
  { id: 'lim-openai-o3-mini', modelId: 'openai-o3-mini', rps: 500, rpm: 10000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Compact reasoning model' },
  // Anthropic
  { id: 'lim-anthropic-claude-46-sonnet', modelId: 'anthropic-claude-46-sonnet', rps: 50, rpm: 4000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Higher limits for Build/Scale plans' },
  { id: 'lim-anthropic-claude-45-haiku', modelId: 'anthropic-claude-45-haiku', rps: 50, rpm: 4000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Fast inference, lower latency' },
  { id: 'lim-anthropic-claude-46-opus', modelId: 'anthropic-claude-46-opus', rps: 50, rpm: 2000, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Premium model, higher costs' },
  // Google
  { id: 'lim-google-gemini31-pro-preview', modelId: 'google-gemini31-pro-preview', rps: 15, rpm: 1000, dailyTokenLimit: null, freeQuota: 1500000, freeQuotaUnit: 'tokens/day (free tier)', notes: 'Updated limits for 3.1 Pro Preview' },
  { id: 'lim-google-gemini31-flash-lite', modelId: 'google-gemini31-flash-lite', rps: 15, rpm: 1500, dailyTokenLimit: null, freeQuota: 1500000, freeQuotaUnit: 'tokens/day (free tier)', notes: 'Fast and affordable Flash-Lite 3.1' },
  // DeepSeek
  { id: 'lim-deepseek-v3', modelId: 'deepseek-v3', rps: null, rpm: 60, dailyTokenLimit: null, freeQuota: 5000000, freeQuotaUnit: 'tokens (signup bonus)', notes: 'Open source model, self-hosting available' },
  { id: 'lim-deepseek-r1', modelId: 'deepseek-r1', rps: null, rpm: 60, dailyTokenLimit: null, freeQuota: 5000000, freeQuotaUnit: 'tokens (signup bonus)', notes: 'Reasoning model, open source' },
  // Mistral
  { id: 'lim-mistral-large', modelId: 'mistral-large', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Enterprise-grade limits available' },
  { id: 'lim-mistral-small', modelId: 'mistral-small', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: 'Efficient for routine tasks' },
  // Alibaba
  { id: 'lim-alibaba-qwen-max', modelId: 'alibaba-qwen-max', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 1000000, freeQuotaUnit: 'tokens (trial)', notes: '新用户赠送 100 万 tokens' },
  { id: 'lim-alibaba-qwen-plus', modelId: 'alibaba-qwen-plus', rps: null, rpm: 300, dailyTokenLimit: null, freeQuota: 2000000, freeQuotaUnit: 'tokens (trial)', notes: '限时免费体验中' },
  { id: 'lim-alibaba-qwen-turbo', modelId: 'alibaba-qwen-turbo', rps: null, rpm: 600, dailyTokenLimit: null, freeQuota: 5000000, freeQuotaUnit: 'tokens (trial)', notes: '高并发场景推荐' },
  // Tencent
  { id: 'lim-tencent-hunyuan-pro', modelId: 'tencent-hunyuan-pro', rps: null, rpm: 100, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: '企业版支持更高并发' },
  { id: 'lim-tencent-hunyuan-standard', modelId: 'tencent-hunyuan-standard', rps: null, rpm: 200, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: '标准版性价比高' },
  // Baidu
  { id: 'lim-baidu-ernie4', modelId: 'baidu-ernie4', rps: 10, rpm: 300, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: '付费版本，需开通智能云' },
  { id: 'lim-baidu-ernie35', modelId: 'baidu-ernie35', rps: 10, rpm: 300, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: '性能稳定，适合生产环境' },
  // ByteDance
  { id: 'lim-bytedance-doubao-pro', modelId: 'bytedance-doubao-pro', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 500000, freeQuotaUnit: 'tokens (trial)', notes: '通过火山引擎申请' },
  { id: 'lim-bytedance-doubao-lite', modelId: 'bytedance-doubao-lite', rps: null, rpm: 300, dailyTokenLimit: null, freeQuota: 500000, freeQuotaUnit: 'tokens (trial)', notes: '轻量快速，适合实时场景' },
  // iFlytek
  { id: 'lim-iflytek-spark4', modelId: 'iflytek-spark4', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 2000000, freeQuotaUnit: 'tokens', notes: '注册赠送 200 万 tokens' },
  { id: 'lim-iflytek-spark-pro', modelId: 'iflytek-spark-pro', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 2000000, freeQuotaUnit: 'tokens', notes: '适合中等复杂度任务' },
  { id: 'lim-iflytek-spark-lite', modelId: 'iflytek-spark-lite', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: 'forever free', notes: '永久免费，功能有限' },
  // Zhipu
  { id: 'lim-zhipu-glm4', modelId: 'zhipu-glm4', rps: null, rpm: 100, dailyTokenLimit: null, freeQuota: 5000000, freeQuotaUnit: 'tokens (trial)', notes: '新用户赠送 500 万 tokens' },
  { id: 'lim-zhipu-glm4-plus', modelId: 'zhipu-glm4-plus', rps: null, rpm: 100, dailyTokenLimit: null, freeQuota: 2000000, freeQuotaUnit: 'tokens (trial)', notes: '增强版旗舰模型' },
  { id: 'lim-zhipu-glm4-flash', modelId: 'zhipu-glm4-flash', rps: null, rpm: 300, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: 'free model', notes: '免费模型，适合高并发场景' },
  { id: 'lim-zhipu-glm4v', modelId: 'zhipu-glm4v', rps: null, rpm: 60, dailyTokenLimit: null, freeQuota: 2000000, freeQuotaUnit: 'tokens (trial)', notes: '多模态模型，支持图像理解' },
  // MiniMax
  { id: 'lim-minimax-m27', modelId: 'minimax-m27', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: '旗舰长文本与多模态模型，245K 上下文' },
  { id: 'lim-minimax-m25', modelId: 'minimax-m25', rps: null, rpm: 200, dailyTokenLimit: null, freeQuota: 0, freeQuotaUnit: '', notes: '标准高效模型' },
  // Xiaomi
  { id: 'lim-xiaomi-milm-large', modelId: 'xiaomi-milm-large', rps: null, rpm: 60, dailyTokenLimit: null, freeQuota: 1000000, freeQuotaUnit: 'tokens (trial)', notes: '小米旗舰模型' },
  { id: 'lim-xiaomi-milm-lite', modelId: 'xiaomi-milm-lite', rps: null, rpm: 120, dailyTokenLimit: null, freeQuota: 2000000, freeQuotaUnit: 'tokens (trial)', notes: '轻量版，端侧优化' },
];
