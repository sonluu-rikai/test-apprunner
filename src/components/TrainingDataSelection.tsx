'use client'

import { FileText, Calendar, Database } from 'lucide-react';

export function TrainingDataSelection() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg text-gray-900 mb-4">統合データ選択</h3>
      
      <div className="grid grid-cols-3 gap-6">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span className="text-sm text-gray-600">ファイル名</span>
          </div>
          <div className="text-gray-900">text_matched_integrated_2025.csv</div>
        </div>

        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-green-600" />
            <span className="text-sm text-gray-600">データ期間</span>
          </div>
          <div className="text-gray-900">2015-2024年（10年分）</div>
        </div>

        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-5 h-5 text-purple-600" />
            <span className="text-sm text-gray-600">総レコード数</span>
          </div>
          <div className="text-2xl text-gray-900">1,250,340件</div>
        </div>
      </div>
    </div>
  );
}
