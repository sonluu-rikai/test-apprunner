'use client'

import { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Slider } from './ui/slider';

const yearlyTrendData = [
  { year: '2025', population: 125430, households: 51780, avgSize: 2.42 },
  { year: '2026', population: 124855, households: 51340, avgSize: 2.43 },
  { year: '2027', population: 124250, households: 50920, avgSize: 2.44 },
  { year: '2028', population: 123630, households: 50480, avgSize: 2.45 },
  { year: '2029', population: 122980, households: 50050, avgSize: 2.46 },
  { year: '2030', population: 122310, households: 49610, avgSize: 2.47 },
];

const ageGroupData = [
  { year: '2025', young: 15430, working: 75680, elderly: 34320 },
  { year: '2030', young: 13890, working: 72450, elderly: 35970 },
  { year: '2035', young: 12560, working: 69230, elderly: 37840 },
  { year: '2040', young: 11320, working: 66120, elderly: 39420 },
  { year: '2045', young: 10240, working: 63340, elderly: 40780 },
  { year: '2050', young: 9380, working: 60720, elderly: 41900 },
];

export function IntegrationVisualization() {
  const [mapYear, setMapYear] = useState([2027]);

  return (
    <div className="grid grid-cols-3 gap-6">
      {/* Yearly Trend */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-sm text-gray-900 mb-4">年次別人口推移</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={yearlyTrendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="year" stroke="#6B7280" style={{ fontSize: '11px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '11px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Line
              type="monotone"
              dataKey="population"
              stroke="#2563EB"
              name="総人口"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="households"
              stroke="#10B981"
              name="世帯数"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">平均世帯人員</span>
            <span className="text-gray-900">
              {yearlyTrendData[yearlyTrendData.length - 1].avgSize}人
            </span>
          </div>
        </div>
      </div>

      {/* Age Group Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-sm text-gray-900 mb-4">年齢階級別人口</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={ageGroupData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="year" stroke="#6B7280" style={{ fontSize: '11px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '11px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '11px' }} />
            <Bar dataKey="young" stackId="a" fill="#2563EB" name="0-14歳" />
            <Bar dataKey="working" stackId="a" fill="#10B981" name="15-64歳" />
            <Bar dataKey="elderly" stackId="a" fill="#F59E0B" name="65歳以上" />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-3 bg-orange-50 rounded-lg text-xs">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">高齢化率（2050年）</span>
            <span className="text-orange-600">37.4%</span>
          </div>
        </div>
      </div>

      {/* Spatial Distribution */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-sm text-gray-900 mb-4">空間分布変化</h3>
        
        {/* Mini Map Placeholder */}
        <div className="relative h-[250px] bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden">
          {/* Simulated choropleth map */}
          <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-1 p-2">
            {[...Array(25)].map((_, i) => {
              const density = Math.random();
              const bgColor =
                density > 0.7
                  ? 'bg-red-500'
                  : density > 0.4
                  ? 'bg-orange-400'
                  : density > 0.2
                  ? 'bg-yellow-300'
                  : 'bg-green-200';
              return (
                <div
                  key={i}
                  className={`${bgColor} rounded opacity-80`}
                ></div>
              );
            })}
          </div>
          
          {/* Highlight indicator */}
          <div className="absolute top-4 left-4 px-2 py-1 bg-white rounded shadow text-xs text-gray-900">
            高変化エリア
          </div>
        </div>

        {/* Year Slider */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-600">表示年次</span>
            <span className="text-xs text-gray-900">{mapYear[0]}年</span>
          </div>
          <Slider
            value={mapYear}
            onValueChange={setMapYear}
            min={2025}
            max={2050}
            step={1}
            className="w-full"
          />
        </div>

        {/* Legend */}
        <div className="mt-3 flex items-center justify-between text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-200 rounded"></div>
            <span className="text-gray-600">低</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-300 rounded"></div>
            <span className="text-gray-600">中</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded"></div>
            <span className="text-gray-600">高</span>
          </div>
        </div>
      </div>
    </div>
  );
}
