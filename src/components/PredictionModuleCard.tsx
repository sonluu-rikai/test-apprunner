'use client'

import { Settings, CheckCircle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';

interface PredictionModuleCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  isEnabled: boolean;
  onToggle: () => void;
  onSettings: () => void;
}

export function PredictionModuleCard({
  icon: IconComponent,
  title,
  description,
  color,
  isEnabled,
  onToggle,
  onSettings,
}: PredictionModuleCardProps) {
  return (
    <div
      className={`bg-white rounded-lg border-2 transition-all ${
        isEnabled ? `border-[${color}]` : 'border-gray-200'
      } p-6 hover:shadow-lg`}
    >
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Icon */}
        <div
          className="flex justify-center"
          style={{ filter: isEnabled ? 'none' : 'grayscale(100%) opacity(0.5)' }}
        >
          <IconComponent className="w-16 h-16" style={{ color: isEnabled ? color : '#9CA3AF' }} />
        </div>

        {/* Title */}
        <h3 className="text-lg text-gray-900">{title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-600 min-h-[3rem]">{description}</p>

        {/* Status */}
        <div className="flex items-center gap-2 text-sm text-green-600">
          <CheckCircle className="w-4 h-4" />
          <span>設定完了</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 w-full pt-2 border-t border-gray-200">
          <Button
            variant="outline"
            size="sm"
            onClick={onSettings}
            className="flex-1"
            disabled={!isEnabled}
          >
            <Settings className="w-4 h-4 mr-1" />
            設定
          </Button>
          <div className="flex items-center gap-2">
            <Switch checked={isEnabled} onCheckedChange={onToggle} />
          </div>
        </div>
      </div>
    </div>
  );
}
