import { ModelWithDetails } from '../data/types';

/**
 * 导出为 CSV
 */
export function exportToCSV(data: ModelWithDetails[], displayCurrency: 'USD' | 'CNY'): void {
  const symbol = displayCurrency === 'USD' ? '$' : '¥';
  const headers = [
    'Provider',
    'Model',
    'Category',
    'Tier',
    `Input Price (${symbol}/1M tokens)`,
    `Output Price (${symbol}/1M tokens)`,
    'Context Window',
    'Max Output',
    'Streaming',
    'Function Call',
    'Vision',
  ];

  const rows = data.map((item) => [
    item.provider.name,
    item.model.name,
    item.model.category,
    item.model.performanceTier,
    item.pricing?.inputPrice ?? 'N/A',
    item.pricing?.outputPrice ?? 'N/A',
    item.model.contextWindow,
    item.model.maxOutput,
    item.model.supportsStreaming ? 'Yes' : 'No',
    item.model.supportsFunctionCall ? 'Yes' : 'No',
    item.model.supportsVision ? 'Yes' : 'No',
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map((cell) => `"${cell}"`).join(','))
    .join('\n');

  downloadFile(csvContent, 'ai-model-pricing.csv', 'text/csv;charset=utf-8;');
}

/**
 * 导出为 JSON
 */
export function exportToJSON(data: ModelWithDetails[]): void {
  const jsonData = data.map((item) => ({
    provider: item.provider.name,
    model: item.model.name,
    category: item.model.category,
    tier: item.model.performanceTier,
    pricing: item.pricing
      ? {
          inputPrice: item.pricing.inputPrice,
          outputPrice: item.pricing.outputPrice,
          currency: item.pricing.currency,
          unit: item.pricing.unit,
        }
      : null,
    contextWindow: item.model.contextWindow,
    maxOutput: item.model.maxOutput,
    features: {
      streaming: item.model.supportsStreaming,
      functionCall: item.model.supportsFunctionCall,
      vision: item.model.supportsVision,
    },
  }));

  const jsonContent = JSON.stringify(jsonData, null, 2);
  downloadFile(jsonContent, 'ai-model-pricing.json', 'application/json');
}

function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
