'use client'

import { cn } from './ui/utils';

const preprocessingNavItems = [
  { id: 'cleansing', label: 'データクレンジング' },
  { id: 'spatial-join', label: '空間結合' },
  { id: 'text-join', label: 'テキスト結合' },
  { id: 'training-data', label: '教師データ生成' },
];

const predictionNavItems = [
  { id: 'prediction-execution', label: '予測実行' },
  { id: 'population-integration', label: '将来人口統合' },
];

interface SubNavigationProps {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  type?: 'preprocessing' | 'prediction';
}

export function SubNavigation({ 
  activeTab = 'cleansing', 
  onTabChange,
  type = 'preprocessing'
}: SubNavigationProps) {
  const navItems = type === 'prediction' ? predictionNavItems : preprocessingNavItems;

  const needsPanelPadding = type === 'prediction';
  
  return (
    <div className="bg-white border-b border-gray-200">
      <div className={cn("px-8", needsPanelPadding && "pr-[360px]")}>
        <nav className="flex gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange?.(item.id)}
              className={cn(
                "px-4 py-3 border-b-2 transition-colors",
                item.id === activeTab
                  ? "border-[#2563EB] text-[#2563EB]"
                  : "border-transparent text-gray-600 hover:text-gray-900"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
