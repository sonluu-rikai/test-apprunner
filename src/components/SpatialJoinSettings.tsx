'use client'

import { useState } from 'react';
import { GripVertical } from 'lucide-react';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Progress } from './ui/progress';

const initialMethods = [
  { id: 1, name: 'Point in Polygon', description: '最優先' },
  { id: 2, name: 'Nearest Neighbor', description: '' },
  { id: 3, name: '住所マッチング', description: '' },
];

export function SpatialJoinSettings() {
  const [methods] = useState(initialMethods);
  const [maxDistance, setMaxDistance] = useState([100]);
  const [similarity, setSimilarity] = useState([0.85]);
  const targetJoinRate = 90;

  return (
    <div className="space-y-6">
      {/* Join Method Priority */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">結合方法の優先順位</h3>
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

      {/* Join Parameters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">結合パラメータ</h3>
        <div className="space-y-6">
          {/* Max Distance */}
          <div className="space-y-3">
            <Label className="text-gray-700">最大距離閾値</Label>
            <Slider
              value={maxDistance}
              onValueChange={setMaxDistance}
              min={0}
              max={500}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">0m</span>
              <span className="text-gray-900">{maxDistance[0]}m</span>
              <span className="text-gray-500">500m</span>
            </div>
          </div>

          {/* Similarity Threshold */}
          <div className="space-y-3">
            <Label className="text-gray-700">住所マッチング類似度</Label>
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
              <span className="text-gray-900">{similarity[0].toFixed(2)}</span>
              <span className="text-gray-500">1.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Join Rate Goal */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">結合率目標</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-700">目標結合率</span>
            <span className="text-gray-900">{targetJoinRate}%以上</span>
          </div>
          <Progress value={targetJoinRate} className="h-3" />
          <div className="text-sm text-gray-500">
            現在の設定で予想結合率: 92%
          </div>
        </div>
      </div>
    </div>
  );
}
