'use client'

import { TrendingDown, Droplets, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from './ui/button';

const demandTrendData = [
  { year: '2025', demand: 75450 },
  { year: '2027', demand: 72880 },
  { year: '2030', demand: 69120 },
  { year: '2035', demand: 64350 },
  { year: '2040', demand: 61230 },
  { year: '2045', demand: 59670 },
  { year: '2050', demand: 58320 },
];

export function SpatialAggregationSummary() {
  return (
    <div className="fixed right-0 top-0 w-80 h-screen bg-white border-l border-gray-200 overflow-auto p-6">
      <h3 className="text-lg text-gray-900 mb-6">集計結果サマリー</h3>

      <div className="space-y-4">
        {/* KPI Cards */}
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-700">総需要量</span>
          </div>
          <div className="space-y-2">
            <div>
              <div className="text-xs text-gray-600">2025年</div>
              <div className="text-2xl text-gray-900">75,450</div>
              <div className="text-xs text-gray-600">㎥/日</div>
            </div>
            <div className="pt-2 border-t border-blue-200">
              <div className="text-xs text-gray-600">2050年</div>
              <div className="text-2xl text-gray-900">58,320</div>
              <div className="text-xs text-gray-600">㎥/日</div>
            </div>
            <div className="flex items-center gap-2 pt-2 border-t border-blue-200">
              <TrendingDown className="w-4 h-4 text-red-600" />
              <span className="text-sm text-red-600">-22.7%</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-700">総配水量</span>
          </div>
          <div className="space-y-2">
            <div>
              <div className="text-xs text-gray-600">2025年</div>
              <div className="text-2xl text-gray-900">83,833</div>
              <div className="text-xs text-gray-600">㎥/日</div>
            </div>
            <div className="pt-2 border-t border-green-200">
              <div className="text-xs text-gray-600">2050年</div>
              <div className="text-2xl text-gray-900">64,800</div>
              <div className="text-xs text-gray-600">㎥/日</div>
            </div>
          </div>
        </div>

        <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
          <div className="flex items-center gap-2 mb-3">
            <AlertCircle className="w-5 h-5 text-orange-600" />
            <span className="text-sm text-gray-700">低利用設備数</span>
          </div>
          <div>
            <div className="text-3xl text-gray-900">156本</div>
            <div className="text-sm text-gray-600 mt-1">(全体の8.6%)</div>
            <div className="mt-3 pt-3 border-t border-orange-200">
              <div className="text-xs text-orange-600">統廃合候補として抽出</div>
            </div>
          </div>
        </div>

        {/* Demand Trend Chart */}
        <div className="p-4 bg-white rounded-lg border border-gray-200">
          <h4 className="text-sm text-gray-900 mb-3">需要量推移</h4>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={demandTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="year" 
                stroke="#6B7280" 
                style={{ fontSize: '10px' }}
              />
              <YAxis 
                stroke="#6B7280" 
                style={{ fontSize: '10px' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  fontSize: '11px',
                }}
              />
              <Line
                type="monotone"
                dataKey="demand"
                stroke="#2563EB"
                strokeWidth={2}
                dot={{ fill: '#2563EB', r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Detailed Report Link */}
        <Button variant="link" className="w-full text-blue-600">
          詳細レポートを表示
        </Button>

        {/* Summary Stats */}
        <div className="pt-4 border-t border-gray-200">
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">集計配水区域数</span>
              <span className="text-gray-900">8区域</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">主要設備数</span>
              <span className="text-gray-900">245本管</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">末端設備数</span>
              <span className="text-gray-900">1,823枝管</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
