'use client'

import { useState } from 'react';
import { Download, Filter, TrendingDown } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import {
  Collapsible,
  CollapsibleContent,
} from './ui/collapsible';

const mainFacilityData = [
  {
    id: 'M-001',
    diameter: 500,
    length: 2340,
    households2025: 3200,
    households2050: 2450,
    population2025: 7800,
    population2050: 5980,
    demand: 1495,
    priority: 9.2,
    changeRate: -23.4,
  },
  {
    id: 'M-002',
    diameter: 400,
    length: 1850,
    households2025: 2800,
    households2050: 2120,
    population2025: 6820,
    population2050: 5170,
    demand: 1293,
    priority: 8.8,
    changeRate: -24.2,
  },
  {
    id: 'M-003',
    diameter: 400,
    length: 2100,
    households2025: 2950,
    households2050: 2180,
    population2025: 7190,
    population2050: 5320,
    demand: 1330,
    priority: 8.5,
    changeRate: -26.0,
  },
  {
    id: 'M-004',
    diameter: 300,
    length: 1420,
    households2025: 1850,
    households2050: 1380,
    population2025: 4510,
    population2050: 3370,
    demand: 843,
    priority: 7.3,
    changeRate: -25.3,
  },
  {
    id: 'M-005',
    diameter: 300,
    length: 1680,
    households2025: 2100,
    households2050: 1520,
    population2025: 5120,
    population2050: 3710,
    demand: 928,
    priority: 7.6,
    changeRate: -27.5,
  },
  {
    id: 'M-006',
    diameter: 250,
    length: 980,
    households2025: 1200,
    households2050: 850,
    population2025: 2920,
    population2050: 2070,
    demand: 518,
    priority: 6.1,
    changeRate: -29.1,
  },
];

export function MainFacilityTable() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [diameterRange, setDiameterRange] = useState([200, 500]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm text-gray-900">主要設備別利用状況</h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <Filter className="w-4 h-4 mr-1" />
              フィルター
            </Button>
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Excel
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Collapsible open={filterOpen} onOpenChange={setFilterOpen}>
          <CollapsibleContent>
            <div className="p-4 bg-gray-50 rounded-lg space-y-4">
              <div>
                <label className="text-xs text-gray-700 mb-2 block">
                  管径範囲: {diameterRange[0]}mm - {diameterRange[1]}mm
                </label>
                <Slider
                  value={diameterRange}
                  onValueChange={setDiameterRange}
                  min={100}
                  max={600}
                  step={50}
                />
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-3 py-2 text-left text-gray-500">設備ID</th>
              <th className="px-3 py-2 text-right text-gray-500">管径<br/>(mm)</th>
              <th className="px-3 py-2 text-right text-gray-500">延長<br/>(m)</th>
              <th className="px-3 py-2 text-right text-gray-500">利用世帯数</th>
              <th className="px-3 py-2 text-right text-gray-500">利用人口</th>
              <th className="px-3 py-2 text-right text-gray-500">需要量<br/>(㎥/日)</th>
              <th className="px-3 py-2 text-right text-gray-500">優先度</th>
              <th className="px-3 py-2 text-right text-gray-500">変化率</th>
            </tr>
          </thead>
          <tbody>
            {mainFacilityData.map((facility) => (
              <tr
                key={facility.id}
                className="border-b border-gray-100 hover:bg-gray-50"
              >
                <td className="px-3 py-3 text-gray-900">{facility.id}</td>
                <td className="px-3 py-3 text-right text-gray-900">
                  {facility.diameter}
                </td>
                <td className="px-3 py-3 text-right text-gray-700">
                  {facility.length.toLocaleString()}
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="text-gray-700">
                    {facility.households2025.toLocaleString()}
                  </div>
                  <div className="text-gray-900">
                    → {facility.households2050.toLocaleString()}
                  </div>
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="text-gray-700">
                    {facility.population2025.toLocaleString()}
                  </div>
                  <div className="text-gray-900">
                    → {facility.population2050.toLocaleString()}
                  </div>
                </td>
                <td className="px-3 py-3 text-right text-gray-900">
                  {facility.demand.toLocaleString()}
                </td>
                <td className="px-3 py-3 text-right">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                    {facility.priority.toFixed(1)}
                  </span>
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="text-red-600">
                      {facility.changeRate.toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
