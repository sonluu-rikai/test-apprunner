'use client'

import { Skull, LogOut, LogIn, Home, Baby } from 'lucide-react';

interface EventStatisticsProps {
  selectedYear?: string;
}

const eventDataByYear: Record<string, any> = {
  '2025': {
    events: [
      { icon: Skull, label: '死亡', count: 1245, color: 'text-gray-700' },
      { icon: LogOut, label: '転出', count: 2130, color: 'text-orange-600' },
      { icon: LogIn, label: '転入', count: 1890, color: 'text-blue-600' },
      { icon: Home, label: '転居', count: 450, color: 'text-purple-600' },
      { icon: Baby, label: '出生', count: 680, color: 'text-green-600' },
    ],
    netChange: -805,
    yearRange: '2025-2030',
  },
  '2030': {
    events: [
      { icon: Skull, label: '死亡', count: 1380, color: 'text-gray-700' },
      { icon: LogOut, label: '転出', count: 2280, color: 'text-orange-600' },
      { icon: LogIn, label: '転入', count: 1720, color: 'text-blue-600' },
      { icon: Home, label: '転居', count: 420, color: 'text-purple-600' },
      { icon: Baby, label: '出生', count: 620, color: 'text-green-600' },
    ],
    netChange: -1320,
    yearRange: '2030-2035',
  },
  '2035': {
    events: [
      { icon: Skull, label: '死亡', count: 1520, color: 'text-gray-700' },
      { icon: LogOut, label: '転出', count: 2450, color: 'text-orange-600' },
      { icon: LogIn, label: '転入', count: 1580, color: 'text-blue-600' },
      { icon: Home, label: '転居', count: 390, color: 'text-purple-600' },
      { icon: Baby, label: '出生', count: 560, color: 'text-green-600' },
    ],
    netChange: -1830,
    yearRange: '2035-2040',
  },
  '2040': {
    events: [
      { icon: Skull, label: '死亡', count: 1680, color: 'text-gray-700' },
      { icon: LogOut, label: '転出', count: 2620, color: 'text-orange-600' },
      { icon: LogIn, label: '転入', count: 1450, color: 'text-blue-600' },
      { icon: Home, label: '転居', count: 360, color: 'text-purple-600' },
      { icon: Baby, label: '出生', count: 510, color: 'text-green-600' },
    ],
    netChange: -2340,
    yearRange: '2040-2045',
  },
  '2045': {
    events: [
      { icon: Skull, label: '死亡', count: 1850, color: 'text-gray-700' },
      { icon: LogOut, label: '転出', count: 2780, color: 'text-orange-600' },
      { icon: LogIn, label: '転入', count: 1320, color: 'text-blue-600' },
      { icon: Home, label: '転居', count: 330, color: 'text-purple-600' },
      { icon: Baby, label: '出生', count: 460, color: 'text-green-600' },
    ],
    netChange: -2850,
    yearRange: '2045-2050',
  },
};

export function EventStatistics({ selectedYear = '2025' }: EventStatisticsProps) {
  const data = eventDataByYear[selectedYear];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg text-gray-900 mb-4">人口変動イベント（{data.yearRange}）</h3>
      
      <div className="space-y-3">
        {data.events.map((event: any, index: number) => {
          const IconComponent = event.icon;
          return (
            <div 
              key={index}
              className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
            >
              <div className="flex items-center gap-3">
                <IconComponent className={`w-5 h-5 ${event.color}`} />
                <span className={`${event.color}`}>{event.label}</span>
              </div>
              <div className="text-gray-900">
                {event.count.toLocaleString()}件
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">純変動</span>
          <span className="text-red-600">{data.netChange.toLocaleString()}件</span>
        </div>
      </div>
    </div>
  );
}
