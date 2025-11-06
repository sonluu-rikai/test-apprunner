'use client'

import { AlertCircle, CheckCircle } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';

const classBalanceData = [
  { name: '正例', value: 33, color: '#2563EB' },
  { name: '負例', value: 67, color: '#9CA3AF' },
];

const missingValueData = [
  { feature: '年齢', missing: 0, total: 63953 },
  { feature: '性別', missing: 12, total: 63953 },
  { feature: '続柄', missing: 45, total: 63953 },
  { feature: '世帯人数', missing: 0, total: 63953 },
  { feature: '建物ID', missing: 234, total: 63953 },
  { feature: '建物用途', missing: 189, total: 63953 },
];

export function DataQualityPanel() {
  return (
    <div className="fixed right-0 top-0 w-80 h-screen bg-white border-l border-gray-200 overflow-auto p-6">
      <h3 className="text-lg text-gray-900 mb-6">データ品質チェック</h3>

      {/* Class Balance */}
      <div className="mb-6">
        <h4 className="text-sm text-gray-900 mb-3">クラスバランス</h4>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={classBalanceData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              label={(entry) => `${entry.value}%`}
            >
              {classBalanceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-4 text-xs text-gray-600 mt-2">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-[#2563EB] rounded"></div>
            <span>正例: 33%</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-[#9CA3AF] rounded"></div>
            <span>負例: 67%</span>
          </div>
        </div>
        <div className="mt-3 p-3 bg-green-50 rounded-lg flex items-start gap-2">
          <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-700">
            バランスは適切です
          </div>
        </div>
      </div>

      {/* Missing Values */}
      <div className="mb-6">
        <h4 className="text-sm text-gray-900 mb-3">欠損値統計</h4>
        <div className="space-y-2">
          {missingValueData.map((item) => (
            <div key={item.feature} className="text-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-700">{item.feature}</span>
                <span className="text-gray-900">
                  {item.missing} / {item.total.toLocaleString()}
                </span>
              </div>
              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${
                    item.missing === 0
                      ? 'bg-green-500'
                      : item.missing < 100
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }`}
                  style={{
                    width: `${Math.max(1, (item.missing / item.total) * 100)}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 p-3 bg-yellow-50 rounded-lg flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-700">
            建物IDに234件の欠損値があります
          </div>
        </div>
      </div>

      {/* Feature Correlation Heatmap */}
      <div>
        <h4 className="text-sm text-gray-900 mb-3">特徴量相関（簡易版）</h4>
        <div className="grid grid-cols-5 gap-1">
          {/* Simplified heatmap visualization */}
          {[...Array(25)].map((_, i) => {
            const correlation = Math.random();
            const color =
              correlation > 0.7
                ? 'bg-red-500'
                : correlation > 0.4
                ? 'bg-yellow-500'
                : correlation > 0.2
                ? 'bg-blue-300'
                : 'bg-blue-100';
            return <div key={i} className={`h-8 ${color} rounded`}></div>;
          })}
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-100 rounded"></div>
            <span>弱</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>中</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span>強</span>
          </div>
        </div>
        <div className="mt-3 p-3 bg-blue-50 rounded-lg">
          <div className="text-xs text-gray-700">
            年齢と居住年数に強い相関が検出されました
          </div>
        </div>
      </div>
    </div>
  );
}
