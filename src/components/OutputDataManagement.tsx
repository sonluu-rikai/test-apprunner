'use client'

import { useState } from 'react';
import { Download, FileText, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';

const outputFiles = [
  {
    id: 'yearly-building',
    label: '年次別建物別人口データ（CSV）',
    size: '125 MB',
    format: 'CSV',
  },
  {
    id: 'age-trend',
    label: '年齢階級別人口推移（CSV）',
    size: '8.5 MB',
    format: 'CSV',
  },
  {
    id: 'household-trend',
    label: '世帯数推移（CSV）',
    size: '5.2 MB',
    format: 'CSV',
  },
  {
    id: 'spatial-data',
    label: '空間分布データ（GeoPackage）',
    size: '342 MB',
    format: 'GPKG',
  },
];

export function OutputDataManagement() {
  const [selectedFiles, setSelectedFiles] = useState<Record<string, boolean>>({
    'yearly-building': true,
    'age-trend': true,
    'household-trend': true,
    'spatial-data': false,
  });

  const toggleFile = (fileId: string) => {
    setSelectedFiles((prev) => ({
      ...prev,
      [fileId]: !prev[fileId],
    }));
  };

  const selectedCount = Object.values(selectedFiles).filter(Boolean).length;
  const totalSize = outputFiles
    .filter((file) => selectedFiles[file.id])
    .reduce((sum, file) => {
      const sizeNum = parseFloat(file.size);
      return sum + sizeNum;
    }, 0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg text-gray-900">統合データ出力</h3>
        <div className="text-sm text-gray-600">
          {selectedCount}件選択 / 合計 {totalSize.toFixed(1)} MB
        </div>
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
                    <div className="text-xs text-gray-500">
                      {file.format} • {file.size}
                    </div>
                  </div>
                </div>
              </label>
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Button
          variant="outline"
          disabled={selectedCount === 0}
          className="w-full"
        >
          <Download className="w-4 h-4 mr-2" />
          選択データをダウンロード
        </Button>
        <Button variant="outline" className="w-full">
          <Download className="w-4 h-4 mr-2" />
          すべてダウンロード（ZIP）
        </Button>
      </div>

      {/* Next Step */}
      <div className="pt-6 border-t border-gray-200">
        <Button className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white" size="lg">
          <ArrowRight className="w-5 h-5 mr-2" />
          次のステップへ（空間集計）
        </Button>
      </div>
    </div>
  );
}
