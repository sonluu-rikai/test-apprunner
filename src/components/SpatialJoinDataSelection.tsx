'use client'

import { useState } from 'react';
import { Eye, FileUp } from 'lucide-react';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Button } from './ui/button';
import { Cell, Pie, PieChart, ResponsiveContainer, Legend } from 'recharts';

const buildingUsageData = [
  { name: '住宅', value: 28450, color: '#2563EB' },
  { name: '商業', value: 8920, color: '#10B981' },
  { name: '工業', value: 3560, color: '#F59E0B' },
  { name: 'その他', value: 4300, color: '#6B7280' },
];

export function SpatialJoinDataSelection() {
  const [selectedData, setSelectedData] = useState('jumin');

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Left Column - Cleansed Data */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">クレンジング済みデータ</h3>
        <RadioGroup value={selectedData} onValueChange={setSelectedData}>
          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <RadioGroupItem value="jumin" id="jumin" />
                <div>
                  <Label htmlFor="jumin" className="cursor-pointer text-gray-900">
                    file_jumin_cleansed.csv
                  </Label>
                  <div className="text-sm text-gray-500">125,385件</div>
                </div>
              </div>
            </label>
            <label className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <RadioGroupItem value="suido" id="suido" />
                <div>
                  <Label htmlFor="suido" className="cursor-pointer text-gray-900">
                    file_suido_cleansed.csv
                  </Label>
                  <div className="text-sm text-gray-500">122,340件</div>
                </div>
              </div>
            </label>
          </div>
        </RadioGroup>
        <Button variant="outline" className="w-full mt-4 text-gray-700 border-gray-300">
          <Eye className="w-4 h-4 mr-2" />
          データプレビュー
        </Button>
      </div>

      {/* Right Column - PLATEAU Building Data */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">PLATEAU建物データ</h3>
        
        {/* File Selection */}
        <div className="border border-gray-200 rounded-lg p-4 mb-4 bg-gray-50">
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm text-gray-700">plateau_building_53392.gpkg</div>
            <Button size="sm" variant="ghost" className="h-8">
              <FileUp className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-xs text-gray-500">GeoPackage形式</div>
        </div>

        {/* Building Statistics */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
            <span className="text-gray-700">総建物数</span>
            <span className="text-gray-900">45,230棟</span>
          </div>

          {/* Usage Breakdown Chart */}
          <div>
            <div className="text-sm text-gray-700 mb-2">用途別内訳</div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={buildingUsageData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {buildingUsageData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry: any) => (
                    <span className="text-xs text-gray-600">
                      {value}: {entry.payload.value.toLocaleString()}棟
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
