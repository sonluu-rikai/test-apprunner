'use client'

import { useState } from 'react';
import { Download, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const branchFacilityData = [
  {
    id: 'B-001',
    length: 145,
    households2025: 12,
    households2050: 8,
    demand: 2.0,
    isLowUtilization: false,
  },
  {
    id: 'B-002',
    length: 89,
    households2025: 5,
    households2050: 2,
    demand: 0.5,
    isLowUtilization: true,
  },
  {
    id: 'B-003',
    length: 210,
    households2025: 18,
    households2050: 14,
    demand: 3.5,
    isLowUtilization: false,
  },
  {
    id: 'B-004',
    length: 67,
    households2025: 4,
    households2050: 1,
    demand: 0.3,
    isLowUtilization: true,
  },
  {
    id: 'B-005',
    length: 156,
    households2025: 14,
    households2050: 11,
    demand: 2.8,
    isLowUtilization: false,
  },
  {
    id: 'B-006',
    length: 92,
    households2025: 6,
    households2050: 2,
    demand: 0.5,
    isLowUtilization: true,
  },
  {
    id: 'B-007',
    length: 178,
    households2025: 16,
    households2050: 13,
    demand: 3.3,
    isLowUtilization: false,
  },
  {
    id: 'B-008',
    length: 54,
    households2025: 3,
    households2050: 1,
    demand: 0.3,
    isLowUtilization: true,
  },
];

export function BranchFacilityTable() {
  const [threshold, setThreshold] = useState('3');
  const [filter, setFilter] = useState('all');

  const filteredData = branchFacilityData.filter((facility) => {
    if (filter === 'low') return facility.isLowUtilization;
    if (filter === 'normal') return !facility.isLowUtilization;
    return true;
  });

  const lowUtilCount = branchFacilityData.filter((f) => f.isLowUtilization).length;
  const lowUtilPercentage = ((lowUtilCount / branchFacilityData.length) * 100).toFixed(1);
  const lowUtilTotalLength = branchFacilityData
    .filter((f) => f.isLowUtilization)
    .reduce((sum, f) => sum + f.length, 0);

  return (
    <div className="space-y-4">
      {/* Low Utilization Panel */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-sm text-gray-900 mb-4">低利用設備判定</h3>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-xs text-gray-600 mb-2 block">判定閾値設定</label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700">2050年利用世帯数が</span>
              <Input
                type="number"
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                className="w-16 h-8 text-center"
              />
              <span className="text-sm text-gray-700">世帯未満</span>
            </div>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-xs text-gray-600 mb-2">低利用設備統計</div>
            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-700">低利用設備数:</span>
                <span className="text-gray-900">
                  {lowUtilCount}本（{lowUtilPercentage}%）
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">総延長:</span>
                <span className="text-gray-900">{(lowUtilTotalLength / 1000).toFixed(1)} km</span>
              </div>
              <div className="text-orange-600 mt-2">統廃合候補として抽出</div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-sm text-gray-900">末端設備別利用状況</h3>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-32 h-8 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">すべて表示</SelectItem>
                <SelectItem value="low">低利用のみ</SelectItem>
                <SelectItem value="normal">通常のみ</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            低利用設備リスト
          </Button>
        </div>

        <div className="overflow-auto max-h-96">
          <table className="w-full text-xs">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-3 py-2 text-left text-gray-500">末端設備ID</th>
                <th className="px-3 py-2 text-right text-gray-500">延長(m)</th>
                <th className="px-3 py-2 text-right text-gray-500">利用世帯数</th>
                <th className="px-3 py-2 text-right text-gray-500">需要量<br/>(㎥/日)</th>
                <th className="px-3 py-2 text-center text-gray-500">判定</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((facility) => (
                <tr
                  key={facility.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-3 py-3 text-gray-900">{facility.id}</td>
                  <td className="px-3 py-3 text-right text-gray-700">
                    {facility.length}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <div className="text-gray-700">{facility.households2025}</div>
                    <div className="text-gray-900">→ {facility.households2050}</div>
                  </td>
                  <td className="px-3 py-3 text-right text-gray-900">
                    {facility.demand.toFixed(1)}
                  </td>
                  <td className="px-3 py-3 text-center">
                    {facility.isLowUtilization ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 rounded text-xs">
                        <AlertTriangle className="w-3 h-3" />
                        低利用
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
                        <CheckCircle className="w-3 h-3" />
                        通常
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
