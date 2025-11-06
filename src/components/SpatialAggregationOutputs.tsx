'use client'

import { useState } from 'react';
import { Download, FileText, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';

const outputFiles = [
  {
    id: 'service-area-demand',
    label: '配水区域別需要予測（CSV/Excel）',
    size: '45 KB',
  },
  {
    id: 'main-facility-usage',
    label: '主要設備別利用状況（CSV/Excel）',
    size: '128 KB',
  },
  {
    id: 'branch-facility-usage',
    label: '末端設備別利用状況（CSV/Excel）',
    size: '892 KB',
  },
  {
    id: 'low-utilization-list',
    label: '低利用設備リスト（CSV/Excel）',
    size: '78 KB',
  },
  {
    id: 'spatial-population',
    label: '空間結合済み人口データ（GeoPackage）',
    size: '234 MB',
  },
];

export function SpatialAggregationOutputs() {
  const [selectedFiles, setSelectedFiles] = useState<Record<string, boolean>>({
    'service-area-demand': true,
    'main-facility-usage': true,
    'branch-facility-usage': true,
    'low-utilization-list': false,
    'spatial-population': false,
  });

  const toggleFile = (fileId: string) => {
    setSelectedFiles((prev) => ({
      ...prev,
      [fileId]: !prev[fileId],
    }));
  };

  const selectedCount = Object.values(selectedFiles).filter(Boolean).length;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg text-gray-900">空間集計結果出力</h3>
        <div className="text-sm text-gray-600">{selectedCount}件選択</div>
      </div>

      {/* File List */}
      <div className="space-y-3 mb-6">
        {outputFiles.map((file) => (
          <div
            key={file.id}
            className={`flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
              selectedFiles[file.id]
                ? 'border-blue-200 bg-blue-50'
                : 'border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Checkbox
                
                checked={selectedFiles[file.id]}
                onChange={() => toggleFile(file.id)}
              />
              <label htmlFor={file.id} className="cursor-pointer">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="text-sm text-gray-900">{file.label}</div>
                    <div className="text-xs text-gray-500">{file.size}</div>
                  </div>
                </div>
              </label>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Button variant="outline" disabled={selectedCount === 0}>
          <Download className="w-4 h-4 mr-2" />
          選択データをダウンロード
        </Button>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          すべてダウンロード（ZIP）
        </Button>
      </div>

      {/* Next Step */}
      <div className="pt-6 border-t border-gray-200">
        <Button
          className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
          size="lg"
        >
          <ArrowRight className="w-5 h-5 mr-2" />
          収支シミュレーションへ
        </Button>
      </div>
    </div>
  );
}
