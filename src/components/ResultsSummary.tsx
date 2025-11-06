'use client'

import { useState } from 'react';
import { CheckCircle2, XCircle, Download, ArrowRight, RotateCcw, ChevronDown, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const summaryData = [
  { label: '処理件数', value: '125,430件', icon: CheckCircle2, color: 'text-blue-600', bgColor: 'bg-blue-100' },
  { label: '修正件数', value: '8,234件', subtext: '6.6%', icon: CheckCircle2, color: 'text-green-600', bgColor: 'bg-green-100' },
  { label: 'エラー件数', value: '45件', subtext: '0.04%', icon: XCircle, color: 'text-red-600', bgColor: 'bg-red-100' },
];

const reportData = [
  { process: '住所表記の統一', total: 125430, success: 124890, warning: 495, error: 45 },
  { process: '丁目表記の統一', total: 125430, success: 125320, warning: 110, error: 0 },
  { process: '建物名の分離', total: 125430, success: 123450, warning: 1980, error: 0 },
  { process: '氏名の正規化', total: 125430, success: 125430, warning: 0, error: 0 },
];

const errorData = [
  { id: 1, content: '住所が不完全です', recordId: 'R-12345', action: '手動で住所を修正してください' },
  { id: 2, content: '住所が不完全です', recordId: 'R-12889', action: '手動で住所を修正してください' },
  { id: 3, content: '住所フォーマットが不正です', recordId: 'R-15234', action: 'フォーマットを確認してください' },
];

export function ResultsSummary() {
  const [errorsExpanded, setErrorsExpanded] = useState(false);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        {summaryData.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start gap-4">
                <div className={`${item.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-1">{item.label}</div>
                  <div className="text-2xl text-gray-900">{item.value}</div>
                  {item.subtext && (
                    <div className="text-sm text-gray-500 mt-1">{item.subtext}</div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Report */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">詳細レポート</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-gray-500">処理内容</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">対象件数</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">成功</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">警告</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">エラー</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((row, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="px-4 py-3 text-gray-900">{row.process}</td>
                  <td className="px-4 py-3 text-right text-gray-600">{row.total.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-[#10B981]">{row.success.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-[#F59E0B]">{row.warning.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right text-[#EF4444]">{row.error.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Error List */}
      <div className="bg-white rounded-lg border border-gray-200">
        <button
          onClick={() => setErrorsExpanded(!errorsExpanded)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <XCircle className="w-5 h-5 text-[#EF4444]" />
            <h3 className="text-lg text-gray-900">エラーリスト</h3>
            <span className="text-sm text-gray-500">({errorData.length}件)</span>
          </div>
          {errorsExpanded ? (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronRight className="w-5 h-5 text-gray-400" />
          )}
        </button>
        
        {errorsExpanded && (
          <div className="border-t border-gray-200 p-6">
            <div className="space-y-3">
              {errorData.map((error) => (
                <div key={error.id} className="border border-red-200 rounded-lg p-4 bg-red-50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-sm text-gray-900">{error.content}</div>
                    <span className="text-xs text-gray-500">ID: {error.recordId}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    <span className="text-gray-500">推奨対応:</span> {error.action}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 justify-end">
        <Button
          variant="outline"
          className="border-gray-300 text-gray-700"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          設定を変更して再実行
        </Button>
        <Button
          className="bg-[#10B981] hover:bg-[#059669] text-white"
        >
          <Download className="w-4 h-4 mr-2" />
          結果をダウンロード
        </Button>
        <Button
          className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
        >
          次のステップへ
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
