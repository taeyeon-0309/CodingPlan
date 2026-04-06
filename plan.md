# 大模型定价对比网站 - 实现规划

## 📌 项目概述

**产品名称**：AI Model Pricing Comparator（暂定）

**核心价值**：一站式对标工具，帮助开发者和企业快速对比主流大模型厂商的 Coding Plan / Token Plan 定价、计费模式和用量限制。

**目标用户**：开发者、AI 产品经理、企业决策者

**架构策略**：纯前端项目 + JSON 静态数据，零后端运维，通过 Git 管理数据更新。

---

## 🎯 核心功能定位

### 对比维度
- **Token 定价**：Input/Output 分别计费、缓存价格、批量价格
- **Coding Plan 定价**：月费方案、包含功能、用量额度
- **计费模式**：按需计费、折扣规则、免费额度
- **用量限制**：RPS、RPM、上下文窗口、输出长度限制
- **模型能力**：流式支持、函数调用、知识截止日期
- **厂商覆盖**：
  - 🇨🇳 中国主流：阿里（通义千问）、腾讯（混元）、百度（文心一言）、字节（豆包）、讯飞（星火）
  - 🌍 国外主流：OpenAI（GPT-4/ChatGPT）、Anthropic（Claude）、Google（Gemini）、Deepseek、Mistral

---

## 📊 数据结构设计

### 1. 厂商数据（providers.ts）
```typescript
interface Provider {
  id: string;
  name: string;
  nameZh: string;              // 中文名
  logo: string;                // 本地 SVG/PNG 路径
  website: string;
  pricingUrl: string;          // 官方定价页面链接
  region: "cn" | "global";
  description: string;
  foundedYear: number;
}
```

### 2. 模型数据（models.ts）
```typescript
interface Model {
  id: string;
  providerId: string;
  name: string;
  category: "chat" | "embedding" | "image" | "audio" | "code" | "multimodal";
  releaseDate: string;
  contextWindow: number;
  maxOutput: number;
  performanceTier: "flagship" | "standard" | "lite";
  supportsStreaming: boolean;
  supportsFunctionCall: boolean;
  supportsVision: boolean;
  knowledgeCutoff: string | null;
  isActive: boolean;
}
```

### 3. Token 定价数据（tokenPricing.ts）
```typescript
interface TokenPricing {
  id: string;
  modelId: string;
  currency: "USD" | "CNY";
  inputPrice: number;            // 每 1M tokens
  outputPrice: number;           // 每 1M tokens
  cachedInputPrice?: number;     // 缓存输入价格
  batchInputPrice?: number;      // 批量 API 输入价格
  batchOutputPrice?: number;     // 批量 API 输出价格
  fineTuningPrice?: number;      // 微调价格
  unit: "1M tokens";
  effectiveDate: string;
  discountRules?: {
    monthlyVolume: Array<{
      minTokens: number;
      discountRate: number;
    }>;
  };
}
```

### 4. Coding Plan 数据（codingPlans.ts）
```typescript
interface CodingPlan {
  id: string;
  providerId: string;
  planName: string;              // 如 "Claude Max", "ChatGPT Plus"
  monthlyPrice: number;
  currency: "USD" | "CNY";
  includedFeatures: string[];
  usageLimits: {
    messagesPerDay?: number | null;
    fastRequestsPerMonth?: number | null;
    modelsIncluded: string[];    // 关联的 model id 列表
  };
  isRecommended: boolean;
}
```

### 5. 用量限制（limits.ts）
```typescript
interface ModelLimits {
  id: string;
  modelId: string;
  rps: number | null;
  rpm: number | null;
  dailyTokenLimit: number | null;
  freeQuota: number;
  trialPeriodDays: number;
  notes: string;
}
```

### 6. 价格历史（priceHistory.ts）
```typescript
interface PriceHistory {
  id: string;
  modelId: string;
  oldInputPrice: number;
  newInputPrice: number;
  oldOutputPrice: number;
  newOutputPrice: number;
  changeDate: string;
  reason: string;
}
```

---

## 🗂️ 项目结构

```
ai-pricing-comparator/
├── public/
│   ├── logos/                    # 厂商 Logo 文件
│   │   ├── openai.svg
│   │   ├── anthropic.svg
│   │   └── ...
│   └── favicon.svg
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Layout.tsx
│   │   ├── comparison/
│   │   │   ├── ComparisonTable.tsx       # 主对比表格
│   │   │   ├── ComparisonModal.tsx       # 多模型并排对比
│   │   │   └── ModelCard.tsx             # 模型卡片
│   │   ├── filters/
│   │   │   ├── FilterPanel.tsx           # 筛选器面板
│   │   │   ├── RegionFilter.tsx          # 地区筛选
│   │   │   └── CategoryFilter.tsx        # 类别筛选
│   │   ├── calculator/
│   │   │   └── CostCalculator.tsx        # 成本计算器
│   │   ├── charts/
│   │   │   └── PriceTrendChart.tsx       # 价格趋势图（Phase 2）
│   │   └── common/
│   │       ├── CurrencyToggle.tsx        # ¥/$ 切换
│   │       ├── SearchBar.tsx
│   │       └── ExportButton.tsx
│   │
│   ├── data/
│   │   ├── providers.ts                 # 厂商静态数据
│   │   ├── models.ts                    # 模型静态数据
│   │   ├── tokenPricing.ts             # Token 定价数据
│   │   ├── codingPlans.ts              # Coding Plan 数据
│   │   ├── limits.ts                    # 用量限制数据
│   │   ├── priceHistory.ts             # 价格历史数据
│   │   └── exchangeRate.ts             # 汇率常量
│   │
│   ├── hooks/
│   │   ├── useFilteredModels.ts         # 筛选逻辑
│   │   ├── useCurrencyConvert.ts        # 币种转换
│   │   └── useSortedData.ts             # 排序逻辑
│   │
│   ├── utils/
│   │   ├── calculations.ts             # 成本计算工具函数
│   │   ├── formatters.ts               # 数字/货币格式化
│   │   └── export.ts                   # CSV/JSON 导出
│   │
│   ├── pages/
│   │   ├── Home.tsx                     # 首页（核心对比表格）
│   │   ├── Compare.tsx                  # 多模型对比页
│   │   ├── Calculator.tsx               # 成本计算器页
│   │   └── About.tsx                    # 关于页面
│   │
│   ├── styles/
│   │   └── globals.css                  # 全局样式
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vercel.json
```

---

## 🚀 分阶段实现计划

### Phase 1：MVP（3-4 周）

**目标**：上线可用的对比工具，数据手动维护

#### Week 1：基础搭建 + 数据收集
- [ ] 项目初始化（Vite + React + TypeScript）
- [ ] 全局样式系统设计（配色、字体、响应式断点）
- [ ] 收集 5 个国外厂商定价数据（OpenAI, Anthropic, Google, Deepseek, Mistral）
- [ ] 收集 5 个国内厂商定价数据（阿里, 腾讯, 百度, 字节, 讯飞）
- [ ] 将数据整理为 TypeScript 静态文件

#### Week 2：核心组件开发
- [ ] Header + Footer + 整体布局
- [ ] ComparisonTable 主表格组件
  - 展示所有厂商 + 模型 + 定价 + 限制
  - 列排序（按价格、上下文窗口等）
  - 行展开查看详情
- [ ] FilterPanel 筛选器
  - 按地区（国内/国外）
  - 按类别（chat/code/embedding）
  - 按性能等级
  - 按价格区间
- [ ] CurrencyToggle 双币种切换（¥/$）

#### Week 3：功能完善
- [ ] CostCalculator 成本计算器
  - 输入月预估用量（token 数）
  - 输出各模型月成本排序
  - 自动应用折扣规则
- [ ] SearchBar 全局搜索
- [ ] ExportButton 导出功能（CSV / JSON）
- [ ] 响应式设计适配（手机 / 平板 / 桌面）

#### Week 4：部署 + 优化
- [ ] SEO 优化（Meta Tags、Open Graph、结构化数据）
- [ ] 页面性能优化（懒加载、代码分割）
- [ ] 部署到 Vercel
- [ ] 浏览器兼容性测试
- [ ] 用户体验优化细节调整

**MVP 验收标准**：
- ✅ 覆盖 10+ 厂商、30+ 模型的最新定价
- ✅ 支持筛选（地区、类别、性能等级）+ 排序
- ✅ 成本计算器可用
- ✅ 支持 ¥/$ 双币种
- ✅ 移动端友好
- ✅ 部署到公网可访问

---

### Phase 2：增强版（4-6 周）

**目标**：提升用户体验，增加高级功能

#### 功能清单
- [ ] **多模型对比**
  - 勾选 2-5 个模型进入对比视图
  - 并排展示关键指标（价格、上下文、限制）
  - 高亮差异项

- [ ] **Coding Plan 对比**
  - 独立 Tab / 视图展示各厂商订阅方案
  - 包含功能对比矩阵
  - 性价比计算

- [ ] **价格趋势图**
  - 时间轴展示近 6 个月价格变化
  - 标注重要事件（降价、新模型发布）

- [ ] **深色模式**

- [ ] **国际化**
  - 中英文切换
  - 日期/数字本地化

- [ ] **数据贡献机制**
  - 页面内 "报告数据错误" 按钮
  - 链接到 GitHub Issue 模板
  - CONTRIBUTING.md 贡献指南

---

### Phase 3：自动化 + 商业化（持续迭代）

- [ ] **GitHub Actions 自动化**
  - 定时脚本检查各厂商定价页面变化
  - 检测到变化时创建 PR（人工审核合并）

- [ ] **社区贡献**
  - GitHub PR 模板标准化数据提交
  - 自动校验提交数据格式

- [ ] **API 服务**（如果有需求）
  - 提供定价数据 JSON API
  - Vercel Serverless Functions 实现

- [ ] **价格变动通知**
  - RSS Feed
  - 邮件订阅（Mailchimp / Resend）

---

## 🛠️ 技术栈

| 层级 | 技术 | 说明 |
|------|------|------|
| **构建工具** | Vite | 极速开发体验 |
| **前端框架** | React 18 + TypeScript | 类型安全，组件化 |
| **路由** | React Router v6 | 页面导航 |
| **样式** | Vanilla CSS（CSS Variables） | 灵活可控，无依赖 |
| **表格** | TanStack Table | 排序、筛选、分页 |
| **图表** | Recharts（Phase 2） | 价格趋势展示 |
| **图标** | Lucide React | 轻量图标库 |
| **导出** | 原生实现 | CSV/JSON 导出 |
| **部署** | Vercel | 一键部署，免费额度充足 |
| **数据管理** | TypeScript 静态文件 + Git | 版本可控，零运维 |

---

## 📈 数据维护方案

### 当前阶段：手动 + Git

```
数据更新流程:
  1. 发现厂商价格变化
  2. 编辑 src/data/*.ts 文件
  3. 更新 priceHistory.ts 记录变化
  4. 提交 Git commit
  5. 推送后 Vercel 自动部署
```

### 后续升级路径

| 阶段 | 方案 | 实时性 | 工作量 |
|------|------|--------|--------|
| **当前** | 手动编辑 TS 文件 + Git | 低 | 低 |
| **Phase 2** | GitHub PR 贡献机制 | 低 | 极低（社区驱动） |
| **Phase 3** | GitHub Actions 定时检测 | 中 | 中 |
| **长期** | 接入官方 API + Webhook | 高 | 中 |

---

## 💾 初期数据收集清单

### 中国厂商（优先级高）
- [ ] 阿里通义千问（Qwen）— API 定价 + 百炼平台方案
- [ ] 腾讯混元（Hunyuan）— API 定价 + 云服务套餐
- [ ] 百度文心一言（ERNIE）— API 定价 + 智能云方案
- [ ] 字节豆包（Doubao）— API 定价 + 火山引擎方案
- [ ] 讯飞星火（Spark）— API 定价

### 国外厂商（优先级高）
- [ ] OpenAI — API 定价 + ChatGPT Plus/Pro/Team
- [ ] Anthropic — API 定价 + Claude Pro/Max/Team
- [ ] Google — API 定价 + Gemini Advanced
- [ ] Deepseek — API 定价
- [ ] Mistral — API 定价 + Le Chat 方案

### 每个厂商需收集的维度
- 模型名称、发布日期、性能等级、类别
- Input/Output Token 价格
- 缓存输入价格（如有）
- 批量 API 价格（如有）
- RPS、RPM 限制
- 上下文窗口、输出长度上限
- 免费额度、试用期
- 折扣规则
- Coding Plan / 订阅方案详情
- 官方定价页面 URL

---

## 🎨 设计规范

### 配色方案
```css
/* 主色调 - 科技蓝紫渐变 */
--primary: #6366f1;
--primary-light: #818cf8;
--primary-dark: #4f46e5;

/* 背景 */
--bg-primary: #0f0f23;         /* 深色主背景 */
--bg-secondary: #1a1a3e;       /* 卡片背景 */
--bg-tertiary: #252550;        /* 悬浮态 */

/* 文字 */
--text-primary: #f1f5f9;
--text-secondary: #94a3b8;
--text-muted: #64748b;

/* 功能色 */
--success: #22c55e;
--warning: #f59e0b;
--danger: #ef4444;

/* 厂商标识色 */
--openai: #10a37f;
--anthropic: #d4a27f;
--google: #4285f4;
--deepseek: #0066ff;
```

### 字体
```css
--font-primary: 'Inter', -apple-system, sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### 响应式断点
```css
--mobile: 640px;
--tablet: 768px;
--desktop: 1024px;
--wide: 1280px;
```

---

## 🎯 核心竞争力

1. **国内外全覆盖** — 同时对比中国和国际厂商，双币种支持
2. **Coding Plan 对比** — 竞品较少覆盖的维度
3. **成本计算器** — 输入用量直接算出各厂商费用
4. **零门槛使用** — 无需注册，打开即用
5. **开源透明** — 数据开源，接受社区贡献和纠错

---

## 📅 时间规划

| 阶段 | 周期 | 主要任务 | 上线状态 |
|------|------|---------|---------| 
| **Phase 1** | 3-4 周 | 数据收集 + 核心对比功能 | 🟢 MVP 上线 |
| **Phase 2** | 4-6 周 | 多模型对比 + Coding Plan + 趋势图 | 🟢 增强版上线 |
| **Phase 3** | 持续 | 自动化 + 社区 + 商业化 | 🟡 持续迭代 |

---

## 🔧 快速启动

```bash
# 1. 项目初始化
npx -y create-vite@latest ./ --template react-ts

# 2. 安装依赖
npm install react-router-dom @tanstack/react-table lucide-react

# 3. 开发
npm run dev

# 4. 部署
vercel deploy
```

---

## ✅ 完成定义

### MVP 完成标准
- ✅ 覆盖 10+ 厂商、30+ 模型
- ✅ 展示 Token 定价、用量限制
- ✅ 筛选（地区、类别、性能等级）+ 排序
- ✅ 成本计算器
- ✅ 双币种切换（¥/$）
- ✅ CSV/JSON 导出
- ✅ 移动端适配
- ✅ 部署到 Vercel

### Phase 2 完成标准
- ✅ 多模型对比视图
- ✅ Coding Plan 对比
- ✅ 价格趋势图
- ✅ 深色/浅色模式
- ✅ 中英文切换
- ✅ 社区贡献机制

---

## 📝 下一步行动

1. **确认本规划** → 评估是否符合预期
2. **数据收集** → 开始整理 10 个厂商的定价数据
3. **项目初始化** → Vite + React + TypeScript 搭建
4. **开发核心表格** → ComparisonTable 组件
5. **部署上线** → Vercel 部署 + 域名配置

---

**更新日期**：2026 年 4 月
**状态**：规划确认中