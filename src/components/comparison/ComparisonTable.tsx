import { useMemo, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  flexRender,
  createColumnHelper,
  SortingState,
} from '@tanstack/react-table';
import { ArrowUpDown, ArrowUp, ArrowDown, Check, X, Eye, Zap, Sparkles } from 'lucide-react';
import { ModelWithDetails, Currency } from '../../data/types';
import { convertCurrency } from '../../data/exchangeRate';
import { formatPrice, formatContextWindow, formatRPM } from '../../utils/formatters';

interface ComparisonTableProps {
  data: ModelWithDetails[];
  currency: Currency;
}

const columnHelper = createColumnHelper<ModelWithDetails>();

export default function ComparisonTable({ data, currency }: ComparisonTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const columns = useMemo(
    () => [
      columnHelper.accessor('provider', {
        header: '厂商',
        cell: (info) => {
          const provider = info.getValue();
          return (
            <div className="provider-cell">
              <div className="provider-logo" style={{ background: provider.color + '20', color: provider.color }}>
                {provider.logo}
              </div>
              <div>
                <div className="provider-name">{provider.nameZh}</div>
                <div className="provider-sub">
                  <span className="region-badge">
                    {provider.region === 'cn' ? '🇨🇳' : '🌍'} {provider.region === 'cn' ? '中国' : '国际'}
                  </span>
                </div>
              </div>
            </div>
          );
        },
        sortingFn: (a, b) => a.original.provider.name.localeCompare(b.original.provider.name),
      }),

      columnHelper.accessor('model.name', {
        header: '模型',
        cell: (info) => {
          const model = info.row.original.model;
          return (
            <div>
              <div className="model-name">{info.getValue()}</div>
              <div className="provider-sub" style={{ marginTop: 2 }}>
                <span className={`tier-badge tier-${model.performanceTier}`}>
                  {model.performanceTier === 'flagship' ? '旗舰' : model.performanceTier === 'standard' ? '标准' : '轻量'}
                </span>
              </div>
            </div>
          );
        },
      }),

      columnHelper.accessor(
        (row) => {
          if (!row.pricing) return Infinity;
          return convertCurrency(row.pricing.inputPrice, row.pricing.currency, currency);
        },
        {
          id: 'inputPrice',
          header: '输入价格',
          cell: (info) => {
            const pricing = info.row.original.pricing;
            if (!pricing) return <span className="price-cell" style={{ color: 'var(--text-dim)' }}>—</span>;
            const price = convertCurrency(pricing.inputPrice, pricing.currency, currency);
            if (price === 0) return <span className="price-cell price-free">Free ✨</span>;
            const cachedPrice = pricing.cachedInputPrice
              ? convertCurrency(pricing.cachedInputPrice, pricing.currency, currency)
              : null;
            return (
              <div className="price-cell">
                <div className="price-input">{formatPrice(price, currency)}</div>
                {cachedPrice !== null && (
                  <div className="price-cached">缓存: {formatPrice(cachedPrice, currency)}</div>
                )}
              </div>
            );
          },
        }
      ),

      columnHelper.accessor(
        (row) => {
          if (!row.pricing) return Infinity;
          return convertCurrency(row.pricing.outputPrice, row.pricing.currency, currency);
        },
        {
          id: 'outputPrice',
          header: '输出价格',
          cell: (info) => {
            const pricing = info.row.original.pricing;
            if (!pricing) return <span className="price-cell" style={{ color: 'var(--text-dim)' }}>—</span>;
            const price = convertCurrency(pricing.outputPrice, pricing.currency, currency);
            if (price === 0) return <span className="price-cell price-free">Free ✨</span>;
            return (
              <div className="price-cell">
                <div className="price-output">{formatPrice(price, currency)}</div>
                <div className="price-cached">/{pricing.unit}</div>
              </div>
            );
          },
        }
      ),

      columnHelper.accessor('model.contextWindow', {
        header: '上下文窗口',
        cell: (info) => (
          <span className="context-cell">{formatContextWindow(info.getValue())}</span>
        ),
      }),

      columnHelper.accessor('model.maxOutput', {
        header: '最大输出',
        cell: (info) => (
          <span className="context-cell">{formatContextWindow(info.getValue())}</span>
        ),
      }),

      columnHelper.accessor(
        (row) => row.limits?.rpm ?? 0,
        {
          id: 'rpm',
          header: 'RPM',
          cell: (info) => {
            const limits = info.row.original.limits;
            return <span className="context-cell">{formatRPM(limits?.rpm ?? null)}</span>;
          },
        }
      ),

      columnHelper.display({
        id: 'features',
        header: '能力',
        cell: (info) => {
          const model = info.row.original.model;
          return (
            <div style={{ display: 'flex', gap: 6 }}>
              <div className="tooltip-wrapper">
                <span className={`feature-icon ${model.supportsStreaming ? 'feature-yes' : 'feature-no'}`}>
                  {model.supportsStreaming ? <Zap size={13} /> : <X size={13} />}
                </span>
                <span className="tooltip">流式输出</span>
              </div>
              <div className="tooltip-wrapper">
                <span className={`feature-icon ${model.supportsFunctionCall ? 'feature-yes' : 'feature-no'}`}>
                  {model.supportsFunctionCall ? <Sparkles size={13} /> : <X size={13} />}
                </span>
                <span className="tooltip">函数调用</span>
              </div>
              <div className="tooltip-wrapper">
                <span className={`feature-icon ${model.supportsVision ? 'feature-yes' : 'feature-no'}`}>
                  {model.supportsVision ? <Eye size={13} /> : <X size={13} />}
                </span>
                <span className="tooltip">视觉理解</span>
              </div>
            </div>
          );
        },
      }),
    ],
    [currency]
  );

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="table-container" id="comparison-table">
      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className={header.column.getIsSorted() ? 'sorted' : ''}
                    style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getCanSort() && (
                        <span className={`sort-indicator ${header.column.getIsSorted() ? 'active' : ''}`}>
                          {header.column.getIsSorted() === 'asc' ? (
                            <ArrowUp size={12} />
                          ) : header.column.getIsSorted() === 'desc' ? (
                            <ArrowDown size={12} />
                          ) : (
                            <ArrowUpDown size={12} />
                          )}
                        </span>
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>共 {data.length} 个模型</span>
        <span>价格单位: 每 1M tokens</span>
      </div>
    </div>
  );
}
