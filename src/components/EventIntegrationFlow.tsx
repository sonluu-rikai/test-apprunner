'use client'

import { Database, UserMinus, UserX, UserPlus, Home, Baby, ArrowDown } from 'lucide-react';

interface FlowStep {
  id: string;
  label: string;
  count: string;
  time: string;
  icon: React.ReactNode;
  color: string;
  isActive: boolean;
}

const flowSteps: FlowStep[] = [
  {
    id: 'source',
    label: '住民基本台帳 t年',
    count: '125,430人',
    time: '',
    icon: <Database className="w-6 h-6" />,
    color: '#6B7280',
    isActive: false,
  },
  {
    id: 'death',
    label: '① 死亡者除去',
    count: '-1,245人',
    time: '2.3秒',
    icon: <UserX className="w-6 h-6" />,
    color: '#EF4444',
    isActive: false,
  },
  {
    id: 'moveout',
    label: '② 転出者除去',
    count: '-2,130人',
    time: '3.1秒',
    icon: <UserMinus className="w-6 h-6" />,
    color: '#F59E0B',
    isActive: false,
  },
  {
    id: 'movein',
    label: '③ 転入者追加',
    count: '+1,890人',
    time: '2.8秒',
    icon: <UserPlus className="w-6 h-6" />,
    color: '#10B981',
    isActive: true,
  },
  {
    id: 'relocation',
    label: '④ 転居者住所変更',
    count: '450件更新',
    time: '',
    icon: <Home className="w-6 h-6" />,
    color: '#2563EB',
    isActive: false,
  },
  {
    id: 'birth',
    label: '⑤ 出生者追加',
    count: '+680人',
    time: '',
    icon: <Baby className="w-6 h-6" />,
    color: '#8B5CF6',
    isActive: false,
  },
  {
    id: 'result',
    label: '住民基本台帳 t+1年',
    count: '124,855人',
    time: '',
    icon: <Database className="w-6 h-6" />,
    color: '#6B7280',
    isActive: false,
  },
];

export function EventIntegrationFlow() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <h3 className="text-lg text-gray-900 mb-6">イベント統合フロー</h3>

      <div className="flex flex-col items-center space-y-4 max-w-xl mx-auto">
        {flowSteps.map((step, index) => (
          <div key={step.id} className="w-full">
            {/* Step Card */}
            <div
              className={`relative p-6 rounded-lg border-2 transition-all ${
                step.isActive
                  ? 'border-blue-500 bg-blue-50 shadow-lg animate-pulse'
                  : 'border-gray-200 bg-white'
              }`}
              style={{
                borderColor: step.isActive ? step.color : undefined,
              }}
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: `${step.color}20`,
                    color: step.color,
                  }}
                >
                  {step.icon}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="text-gray-900 mb-1">{step.label}</div>
                  <div className="flex items-center gap-3 text-sm">
                    <span
                      className="font-medium"
                      style={{ color: step.color }}
                    >
                      {step.count}
                    </span>
                    {step.time && (
                      <span className="text-gray-500">実行時間: {step.time}</span>
                    )}
                  </div>
                </div>

                {/* Active Indicator */}
                {step.isActive && (
                  <div className="flex-shrink-0">
                    <div className="px-3 py-1 bg-blue-500 text-white rounded text-xs">
                      処理中
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Connector Arrow */}
            {index < flowSteps.length - 1 && (
              <div className="flex justify-center py-2">
                <ArrowDown
                  className={`w-6 h-6 ${
                    step.isActive ? 'text-blue-500' : 'text-gray-400'
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="p-4 bg-red-50 rounded-lg text-center">
          <div className="text-xs text-gray-600 mb-1">除去合計</div>
          <div className="text-xl text-red-600">-3,375人</div>
        </div>
        <div className="p-4 bg-green-50 rounded-lg text-center">
          <div className="text-xs text-gray-600 mb-1">追加合計</div>
          <div className="text-xl text-green-600">+2,570人</div>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg text-center">
          <div className="text-xs text-gray-600 mb-1">純増減</div>
          <div className="text-xl text-blue-600">-805人</div>
        </div>
      </div>
    </div>
  );
}
