'use client'

import { Download, ArrowRight, FileDown, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Cell, Pie, PieChart, ResponsiveContainer, Legend } from 'recharts';

const unmatchedReasons = [
  { name: 'PLATEAU未整備地域', value: 45, color: '#EF4444' },
  { name: '住所不備', value: 30, color: '#F59E0B' },
  { name: '距離超過', value: 25, color: '#6B7280' },
];

const unmatchedRecords = [
  { id: 'R-10005', address: '東京都渋谷区神宮前1-2-3', reason: 'PLATEAU未整備地域' },
  { id: 'R-10007', address: '東京都渋谷区神宮前2-4-5', reason: '距離超過' },
  { id: 'R-10012', address: '東京都渋谷区神宮前3-6-7', reason: '住所不備' },
  { id: 'R-10018', address: '東京都渋谷区神宮前4-8-9', reason: 'PLATEAU未整備地域' },
  { id: 'R-10025', address: '東京都渋谷区神宮前5-10-11', reason: '距離超過' },
];

export function SpatialJoinResults() {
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
              <div className="text-sm text-gray-600 mb-1">結合率</div>
              <div className="text-2xl text-gray-900 mb-1">92.3%</div>
              <div className="text-xs text-green-600">目標達成</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">Point in Polygon</div>
              <div className="text-2xl text-gray-900 mb-1">85,230件</div>
              <div className="text-xs text-gray-500">68.0%</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">Nearest Neighbor</div>
              <div className="text-2xl text-gray-900 mb-1">28,450件</div>
              <div className="text-xs text-gray-500">22.7%</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-600 mb-1">住所マッチング</div>
              <div className="text-2xl text-gray-900 mb-1">11,705件</div>
              <div className="text-xs text-gray-500">9.3%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Unmatched Records Analysis */}
      <div className="grid grid-cols-2 gap-6">
        {/* Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">未結合レコード分析</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={unmatchedReasons}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
                label={(entry) => `${entry.value}%`}
              >
                {unmatchedReasons.map((entry, index) => (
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

        {/* Unmatched List */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg text-gray-900">未結合リスト</h3>
            <Button size="sm" variant="outline">
              <FileDown className="w-4 h-4 mr-2" />
              エクスポート
            </Button>
          </div>
          <div className="overflow-auto max-h-[300px]">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-3 py-2 text-left text-xs text-gray-500">ID</th>
                  <th className="px-3 py-2 text-left text-xs text-gray-500">住所</th>
                  <th className="px-3 py-2 text-left text-xs text-gray-500">原因</th>
                </tr>
              </thead>
              <tbody>
                {unmatchedRecords.map((row) => (
                  <tr key={row.id} className="border-b border-gray-100">
                    <td className="px-3 py-2 text-gray-900">{row.id}</td>
                    <td className="px-3 py-2 text-gray-600 text-xs">{row.address}</td>
                    <td className="px-3 py-2">
                      <span className="inline-flex px-2 py-1 rounded text-xs bg-red-100 text-red-700">
                        {row.reason}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Output Data */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">建物ID付与完了データ</h3>
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">出力ファイル名</div>
            <div className="text-gray-900">building_integrated_2025.csv</div>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="text-sm text-gray-600 mb-1">データ件数</div>
            <div className="text-gray-900">115,385件</div>
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button className="bg-[#10B981] hover:bg-[#059669] text-white">
            <Download className="w-4 h-4 mr-2" />
            ダウンロード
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
