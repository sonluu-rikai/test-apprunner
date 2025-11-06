'use client'

import { TrendingDown, Download } from 'lucide-react';
import { Button } from './ui/button';

const serviceAreaData = [
  {
    id: 'A',
    name: 'A配水池エリア',
    population2025: 15000,
    population2050: 11500,
    households2025: 6500,
    households2050: 5800,
    demand: 2875,
    distribution: 3194,
    changeRate: -23.3,
  },
  {
    id: 'B',
    name: 'B配水池エリア',
    population2025: 18200,
    population2050: 13680,
    households2025: 7800,
    households2050: 6890,
    demand: 3420,
    distribution: 3800,
    changeRate: -24.8,
  },
  {
    id: 'C',
    name: 'C配水池エリア',
    population2025: 12300,
    population2050: 8600,
    households2025: 5200,
    households2050: 4320,
    demand: 2150,
    distribution: 2389,
    changeRate: -30.1,
  },
  {
    id: 'D',
    name: 'D配水池エリア',
    population2025: 10800,
    population2050: 7920,
    households2025: 4650,
    households2050: 3980,
    demand: 1980,
    distribution: 2200,
    changeRate: -26.7,
  },
  {
    id: 'E',
    name: 'E配水池エリア',
    population2025: 14500,
    population2050: 10720,
    households2025: 6100,
    households2050: 5380,
    demand: 2680,
    distribution: 2978,
    changeRate: -26.1,
  },
  {
    id: 'F',
    name: 'F配水池エリア',
    population2025: 11200,
    population2050: 7560,
    households2025: 4780,
    households2050: 3790,
    demand: 1890,
    distribution: 2100,
    changeRate: -32.5,
  },
  {
    id: 'G',
    name: 'G配水池エリア',
    population2025: 13400,
    population2050: 8960,
    households2025: 5680,
    households2050: 4490,
    demand: 2240,
    distribution: 2489,
    changeRate: -33.1,
  },
  {
    id: 'H',
    name: 'H配水池エリア',
    population2025: 9100,
    population2050: 6340,
    households2025: 3870,
    households2050: 3180,
    demand: 1585,
    distribution: 1761,
    changeRate: -30.3,
  },
];

interface ServiceAreaTableProps {
  onRowClick?: (areaId: string) => void;
  selectedArea?: string | null;
}

export function ServiceAreaTable({ onRowClick, selectedArea }: ServiceAreaTableProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 h-full flex flex-col">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-sm text-gray-900">配水区域別需要予測</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Excel
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-1" />
            CSV
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-xs">
          <thead className="bg-gray-50 sticky top-0">
            <tr>
              <th className="px-3 py-2 text-left text-gray-500">配水区域</th>
              <th className="px-3 py-2 text-right text-gray-500">人口</th>
              <th className="px-3 py-2 text-right text-gray-500">世帯数</th>
              <th className="px-3 py-2 text-right text-gray-500">需要量<br/>(㎥/日)</th>
              <th className="px-3 py-2 text-right text-gray-500">配水量<br/>(㎥/日)</th>
              <th className="px-3 py-2 text-right text-gray-500">変化率</th>
            </tr>
          </thead>
          <tbody>
            {serviceAreaData.map((area) => (
              <tr
                key={area.id}
                onClick={() => onRowClick?.(area.id)}
                className={`border-b border-gray-100 hover:bg-blue-50 cursor-pointer transition-colors ${
                  selectedArea === area.id ? 'bg-blue-100' : ''
                }`}
              >
                <td className="px-3 py-3 text-gray-900">{area.name}</td>
                <td className="px-3 py-3 text-right">
                  <div className="text-gray-700">
                    {area.population2025.toLocaleString()}
                  </div>
                  <div className="text-gray-900">
                    → {area.population2050.toLocaleString()}
                  </div>
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="text-gray-700">
                    {area.households2025.toLocaleString()}
                  </div>
                  <div className="text-gray-900">
                    → {area.households2050.toLocaleString()}
                  </div>
                </td>
                <td className="px-3 py-3 text-right text-gray-900">
                  {area.demand.toLocaleString()}
                </td>
                <td className="px-3 py-3 text-right text-gray-900">
                  {area.distribution.toLocaleString()}
                </td>
                <td className="px-3 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <TrendingDown className="w-4 h-4 text-red-600" />
                    <span className="text-red-600">
                      {area.changeRate.toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot className="bg-gray-50 sticky bottom-0">
            <tr className="border-t-2 border-gray-300">
              <td className="px-3 py-3 text-gray-900">合計</td>
              <td className="px-3 py-3 text-right">
                <div className="text-gray-700">
                  {serviceAreaData.reduce((sum, a) => sum + a.population2025, 0).toLocaleString()}
                </div>
                <div className="text-gray-900">
                  → {serviceAreaData.reduce((sum, a) => sum + a.population2050, 0).toLocaleString()}
                </div>
              </td>
              <td className="px-3 py-3 text-right">
                <div className="text-gray-700">
                  {serviceAreaData.reduce((sum, a) => sum + a.households2025, 0).toLocaleString()}
                </div>
                <div className="text-gray-900">
                  → {serviceAreaData.reduce((sum, a) => sum + a.households2050, 0).toLocaleString()}
                </div>
              </td>
              <td className="px-3 py-3 text-right text-gray-900">
                {serviceAreaData.reduce((sum, a) => sum + a.demand, 0).toLocaleString()}
              </td>
              <td className="px-3 py-3 text-right text-gray-900">
                {serviceAreaData.reduce((sum, a) => sum + a.distribution, 0).toLocaleString()}
              </td>
              <td className="px-3 py-3 text-right">
                <div className="flex items-center justify-end gap-1">
                  <TrendingDown className="w-4 h-4 text-red-600" />
                  <span className="text-red-600">-27.3%</span>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
