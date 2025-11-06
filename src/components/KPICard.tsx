'use client'

import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  trend?: number;
  iconBgColor?: string;
}

export function KPICard({ 
  icon: Icon, 
  value, 
  label, 
  trend,
  iconBgColor = 'bg-blue-100'
}: KPICardProps) {
  const getTrendIcon = () => {
    if (trend === undefined || trend === 0) return Minus;
    return trend > 0 ? TrendingUp : TrendingDown;
  };

  const getTrendColor = () => {
    if (trend === undefined || trend === 0) return 'text-gray-500';
    // 空き家の場合は増加が赤、それ以外は通常の傾向
    if (label.includes('空き家')) {
      return trend > 0 ? 'text-[#EF4444]' : 'text-[#10B981]';
    }
    return trend > 0 ? 'text-[#10B981]' : 'text-[#EF4444]';
  };

  const TrendIcon = getTrendIcon();

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`${iconBgColor} p-3 rounded-lg`}>
          <Icon className="w-6 h-6 text-[#2563EB]" />
        </div>
      </div>
      
      <div className="mb-2">
        <div className="text-3xl text-gray-900 mb-1">{value}</div>
        <div className="text-gray-600">{label}</div>
      </div>

      {trend !== undefined && (
        <div className={`flex items-center gap-1 ${getTrendColor()}`}>
          <TrendIcon className="w-4 h-4" />
          <span className="text-sm">
            {trend > 0 ? '+' : ''}{trend.toFixed(1)}%
          </span>
        </div>
      )}
    </div>
  );
}
