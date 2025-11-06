'use client'

import { useState } from 'react';
import { Download, ArrowRight, AlertTriangle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Cell, Pie, PieChart, ResponsiveContainer, Legend } from 'recharts';

const methodBreakdown = [
  { name: '完全一致', value: 88.5, color: '#2563EB' },
  { name: '部分一致', value: 7.7, color: '#F59E0B' },
  { name: '建物ID', value: 3.8, color: '#10B981' },
];

const joinStatusData = [
  { dataType: '住民基本台帳', success: 110985, failed: 4400, rate: 96.2 },
  { dataType: '水道データ', success: 108125, failed: 7260, rate: 91.5 },
];

const unmatchedReasons = [
  { reason: '住所表記の揺れが大きい', count: 3420, suggestion: '手動で住所正規化を実施' },
  { reason: '建物IDが存在しない', count: 2850, suggestion: '空間結合を再実行' },
  { reason: 'データソースに存在しない', count: 2180, suggestion: 'データ提供元に確認' },
  { reason: '住所カラムが空白', count: 1210, suggestion: '元データを修正' },
];

export function TextJoinResults() {
  const [showUnmatched, setShowUnmatched] = useState(false);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">住民基本台帳結合率</div>
              <div className="text-2xl text-gray-900 mb-1">96.2%</div>
              <div className="text-xs text-green-600">目標95%達成</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">水道データ結合率</div>
              <div className="text-2xl text-gray-900 mb-1">91.5%</div>
              <div className="text-xs text-green-600">目標90%達成</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">完全一致割合</div>
              <div className="text-2xl text-gray-900 mb-1">88.5%</div>
              <div className="text-xs text-gray-500">高精度</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-yellow-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">部分一致割合</div>
              <div className="text-2xl text-gray-900 mb-1">7.7%</div>
              <div className="text-xs text-gray-500">要確認</div>
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-6">
        {/* Method Breakdown Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">結合方法別内訳</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={methodBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                label={(entry) => `${entry.value}%`}
              >
                {methodBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value) => <span className="text-sm text-gray-600">{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Join Status Table */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">結合フラグ付与状況</h3>
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-500">データ種別</th>
                  <th className="px-4 py-3 text-right text-xs text-gray-500">結合成功</th>
                  <th className="px-4 py-3 text-right text-xs text-gray-500">結合失敗</th>
                  <th className="px-4 py-3 text-right text-xs text-gray-500">結合率</th>
                </tr>
              </thead>
              <tbody>
                {joinStatusData.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-gray-900">{row.dataType}</td>
                    <td className="px-4 py-3 text-right text-green-600">
                      {row.success.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right text-red-600">
                      {row.failed.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span
                        className={`inline-flex px-2 py-1 rounded text-xs ${
                          row.rate >= 95
                            ? 'bg-green-100 text-green-700'
                            : row.rate >= 90
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {row.rate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Stats */}
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-600">総結合成功</div>
                <div className="text-xl text-gray-900">219,110件</div>
              </div>
              <div>
                <div className="text-gray-600">総結合失敗</div>
                <div className="text-xl text-gray-900">11,660件</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unmatched Records Analysis */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <button
          onClick={() => setShowUnmatched(!showUnmatched)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <h3 className="text-lg text-gray-900">未結合レコード分析</h3>
          {showUnmatched ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </button>

        {showUnmatched && (
          <div className="px-6 pb-6 border-t border-gray-200">
            <table className="w-full text-sm mt-4">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-500">未結合原因</th>
                  <th className="px-4 py-3 text-right text-xs text-gray-500">件数</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-500">対応方法</th>
                </tr>
              </thead>
              <tbody>
                {unmatchedReasons.map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-gray-900">{row.reason}</td>
                    <td className="px-4 py-3 text-right text-red-600">
                      {row.count.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{row.suggestion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Alert Box */}
      <Alert className="bg-yellow-50 border-yellow-200">
        <AlertTriangle className="h-5 w-5 text-yellow-600" />
        <AlertDescription className="text-gray-900">
          <div className="mb-2">
            <span className="text-yellow-900">重要：水道データ結合不足フラグ</span>
          </div>
          <div className="text-sm text-gray-700">
            7,260件の住居で水道データが結合できませんでした。
            将来需要予測の精度に影響する可能性があります。
          </div>
        </AlertDescription>
      </Alert>

      {/* Action Buttons */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex gap-3 justify-end">
          <Button variant="outline" className="border-yellow-600 text-yellow-700 hover:bg-yellow-50">
            <Download className="w-4 h-4 mr-2" />
            未結合レコードをダウンロード
          </Button>
          <Button className="bg-[#10B981] hover:bg-[#059669] text-white">
            <Download className="w-4 h-4 mr-2" />
            結果をダウンロード
          </Button>
          <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white">
            次のステップへ
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
