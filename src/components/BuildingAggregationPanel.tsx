'use client'

import { Building2, Users, Home, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from './ui/button';

const topBuildings = [
  { id: 'BLD-45230', population: 245, households: 98, change: 5, changePercent: 2.1 },
  { id: 'BLD-38921', population: 198, households: 82, change: -3, changePercent: -1.5 },
  { id: 'BLD-52103', population: 187, households: 76, change: 2, changePercent: 1.1 },
  { id: 'BLD-29847', population: 165, households: 68, change: 0, changePercent: 0 },
  { id: 'BLD-41256', population: 152, households: 63, change: -7, changePercent: -4.4 },
  { id: 'BLD-33489', population: 148, households: 61, change: 4, changePercent: 2.8 },
  { id: 'BLD-56712', population: 142, households: 59, change: 1, changePercent: 0.7 },
  { id: 'BLD-28934', population: 138, households: 57, change: -2, changePercent: -1.4 },
  { id: 'BLD-47821', population: 135, households: 56, change: 3, changePercent: 2.3 },
  { id: 'BLD-39102', population: 132, households: 54, change: 0, changePercent: 0 },
];

export function BuildingAggregationPanel() {
  return (
    <div className="space-y-4">
      <h3 className="text-lg text-gray-900">建物別人口集計</h3>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <Building2 className="w-5 h-5 text-purple-600" />
            <span className="text-xs text-gray-600">集計建物数</span>
          </div>
          <div className="text-2xl text-gray-900">45,230棟</div>
        </div>

        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="text-xs text-gray-600">総人口</span>
          </div>
          <div className="text-2xl text-gray-900">124,855人</div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Home className="w-5 h-5 text-green-600" />
            <span className="text-xs text-gray-600">総世帯数</span>
          </div>
          <div className="text-2xl text-gray-900">51,340世帯</div>
        </div>
      </div>

      {/* Top 10 Buildings Table */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h4 className="text-sm text-gray-900">建物別人口トップ10</h4>
        </div>
        <div className="overflow-auto max-h-96">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-3 py-2 text-left text-xs text-gray-500">建物ID</th>
                <th className="px-3 py-2 text-right text-xs text-gray-500">人口</th>
                <th className="px-3 py-2 text-right text-xs text-gray-500">世帯数</th>
                <th className="px-3 py-2 text-right text-xs text-gray-500">増減</th>
              </tr>
            </thead>
            <tbody>
              {topBuildings.map((building, index) => (
                <tr
                  key={building.id}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">#{index + 1}</span>
                      <span className="text-gray-900">{building.id}</span>
                    </div>
                  </td>
                  <td className="px-3 py-2 text-right text-gray-900">
                    {building.population.toLocaleString()}
                  </td>
                  <td className="px-3 py-2 text-right text-gray-700">
                    {building.households.toLocaleString()}
                  </td>
                  <td className="px-3 py-2 text-right">
                    {building.change !== 0 ? (
                      <div className="flex items-center justify-end gap-1">
                        {building.change > 0 ? (
                          <>
                            <TrendingUp className="w-4 h-4 text-green-600" />
                            <span className="text-green-600">
                              +{building.change}
                            </span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="w-4 h-4 text-red-600" />
                            <span className="text-red-600">{building.change}</span>
                          </>
                        )}
                        <span className="text-xs text-gray-500">
                          ({building.changePercent > 0 ? '+' : ''}
                          {building.changePercent.toFixed(1)}%)
                        </span>
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-3 border-t border-gray-200 text-center">
          <Button variant="link" size="sm" className="text-blue-600">
            全データを表示
          </Button>
        </div>
      </div>
    </div>
  );
}
