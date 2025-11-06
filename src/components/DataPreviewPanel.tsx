'use client'

import { ChevronRight } from 'lucide-react';

const previewData = [
  { id: 1, column1: '渋谷区', column2: '1234', column3: '2024-03' },
  { id: 2, column1: '新宿区', column2: '5678', column3: '2024-03' },
  { id: 3, column1: '港区', column2: '9012', column3: '2024-03' },
  { id: 4, column1: '目黒区', column2: '3456', column3: '2024-03' },
  { id: 5, column1: '品川区', column2: '7890', column3: '2024-03' },
];

interface DataPreviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DataPreviewPanel({ isOpen, onClose }: DataPreviewPanelProps) {
  if (!isOpen) return null;

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-gray-900">データプレビュー</h3>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Preview Table */}
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden mb-4">
          <table className="w-full text-sm">
            <thead className="bg-white border-b border-gray-200">
              <tr>
                <th className="px-3 py-2 text-left text-xs text-gray-500">区</th>
                <th className="px-3 py-2 text-left text-xs text-gray-500">ID</th>
                <th className="px-3 py-2 text-left text-xs text-gray-500">年月</th>
              </tr>
            </thead>
            <tbody>
              {previewData.map((row) => (
                <tr key={row.id} className="border-b border-gray-100">
                  <td className="px-3 py-2 text-gray-900">{row.column1}</td>
                  <td className="px-3 py-2 text-gray-600">{row.column2}</td>
                  <td className="px-3 py-2 text-gray-600">{row.column3}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="text-[#2563EB] hover:text-[#1d4ed8] transition-colors mb-6">
          詳細を表示 →
        </button>

        {/* Statistics */}
        <div className="space-y-3">
          <h4 className="text-gray-900 mb-3">データ統計情報</h4>
          
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="text-xs text-gray-500 mb-1">総レコード数</div>
            <div className="text-gray-900">156,789 件</div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="text-xs text-gray-500 mb-1">欠損値数</div>
            <div className="text-gray-900">23 件</div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="text-xs text-gray-500 mb-1">重複数</div>
            <div className="text-gray-900">0 件</div>
          </div>
        </div>
      </div>
    </div>
  );
}
