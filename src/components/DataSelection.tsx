'use client'

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Checkbox from './ui/checkbox';
import { Button } from './ui/button';

const datasets = [
  { id: 'jumin', label: '住民基本台帳', file: 'file_jumin_2024.csv', records: 125430 },
  { id: 'usage', label: '水道使用量', file: 'file_suido_usage.csv', records: 89234 },
  { id: 'meter', label: '水道メータ', file: 'file_meter.csv', records: 45678 },
  { id: 'tap', label: '水道栓', file: 'file_tap.csv', records: 34521 },
];

interface DataSelectionProps {
  onSelectionChange?: (selected: string[]) => void;
  onNext?: () => void;
}

export function DataSelection({ onSelectionChange, onNext }: DataSelectionProps) {
  const [selected, setSelected] = useState<string[]>(['jumin']);

  const handleToggle = (id: string) => {
    const newSelected = selected.includes(id)
      ? selected.filter(s => s !== id)
      : [...selected, id];
    setSelected(newSelected);
    onSelectionChange?.(newSelected);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg text-gray-900 mb-4">処理対象データ</h3>
      <div className="space-y-3 mb-6">
        {datasets.map((dataset) => (
          <div
            key={dataset.id}
            className="flex items-center justify-between p-4 border rounded-lg  cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3">
              <Checkbox
                label=""
                checked={selected.includes(dataset.id)}
                onChange={() => handleToggle(dataset.id)}
              />
              <div>
                <div className="text-gray-900">{dataset.label}</div>
                <div className="text-sm text-gray-500">{dataset.file}</div>
              </div>
            </div>
            <div className="text-gray-600">
              {dataset.records.toLocaleString()}件
            </div>
          </div>
        ))}
      </div>

      {onNext && (
        <div className="flex justify-end">
          <Button
            onClick={onNext}
            disabled={selected.length === 0}
            className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
          >
            次へ：クレンジング設定
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
}
