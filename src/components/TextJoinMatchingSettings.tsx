'use client'

import { useState } from 'react';
import { GripVertical, Info, Check } from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';

const initialMethods = [
  { id: 1, name: '完全一致（正規化住所）', description: '最優先' },
  { id: 2, name: '部分一致（類似度閾値）', description: '' },
  { id: 3, name: '建物IDによる結合', description: '' },
];

export function TextJoinMatchingSettings() {
  const [methods] = useState(initialMethods);
  const [similarity, setSimilarity] = useState([0.80]);

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Left Column */}
      <div className="space-y-6">
        {/* Matching Method Priority */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">マッチング手法</h3>
          <div className="space-y-2">
            {methods.map((method, index) => (
              <div
                key={method.id}
                className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 cursor-move transition-colors"
              >
                <GripVertical className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-900">{index + 1}.</span>
                    <span className="text-gray-900">{method.name}</span>
                    {method.description && (
                      <span className="text-xs text-gray-500">({method.description})</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join Keys */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">結合キー選択</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox defaultChecked />
              <label
                htmlFor="key-address"
                className="text-sm text-gray-700 cursor-pointer"
              >
                正規化住所
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox defaultChecked />
              <label
                htmlFor="key-building"
                className="text-sm text-gray-700 cursor-pointer"
              >
                建物ID
              </label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox />
              <label
                htmlFor="key-coords"
                className="text-sm text-gray-700 cursor-pointer"
              >
                緯度経度（オプション）
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column - Similarity Threshold */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">類似度閾値設定</h3>
        
        <div className="space-y-6">
          <div className="space-y-3">
            <Slider
              value={similarity}
              onValueChange={setSimilarity}
              min={0}
              max={1}
              step={0.05}
              className="w-full"
            />
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">0.0</span>
              <span className="text-2xl text-gray-900">{similarity[0].toFixed(2)}</span>
              <span className="text-gray-500">1.0</span>
            </div>
          </div>

          {/* Example */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-gray-700">
                <div className="mb-2">
                  <span className="text-gray-900">例: {similarity[0].toFixed(2)}では</span>
                </div>
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>『愛知県豊田市〇〇町1-2-3』</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>『愛知県豊田市〇〇町１－２－３』</span>
                  </div>
                  <div className="mt-2 text-gray-600">が一致します</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendation */}
          <div className="p-4 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-2">推奨値</div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-700">厳密なマッチング</span>
                <span className="text-gray-900">0.90-1.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">標準（推奨）</span>
                <span className="text-gray-900">0.75-0.85</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">緩いマッチング</span>
                <span className="text-gray-900">0.60-0.75</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
