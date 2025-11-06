'use client'

import { useState } from 'react';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';

export function DatasetConfiguration() {
  const [positiveRatio, setPositiveRatio] = useState([1]);
  const [negativeRatio, setNegativeRatio] = useState([2]);
  const [trainRatio, setTrainRatio] = useState([70]);
  const [validRatio, setValidRatio] = useState([15]);
  const [testRatio, setTestRatio] = useState([15]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      <h3 className="text-lg text-gray-900">データセット構築設定</h3>

      {/* Positive-Negative Balance */}
      <div className="space-y-4">
        <Label className="text-gray-900">正例・負例バランス</Label>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">正例</span>
              <span className="text-gray-900">{positiveRatio[0]}</span>
            </div>
            <Slider
              value={positiveRatio}
              onValueChange={setPositiveRatio}
              min={1}
              max={5}
              step={1}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">負例</span>
              <span className="text-gray-900">{negativeRatio[0]}</span>
            </div>
            <Slider
              value={negativeRatio}
              onValueChange={setNegativeRatio}
              min={1}
              max={5}
              step={1}
              className="w-full"
            />
          </div>
        </div>
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="text-sm text-gray-700">
            比率: 正例 1 : 負例 {negativeRatio[0]}
          </div>
        </div>
      </div>

      {/* Data Split Ratio */}
      <div className="space-y-4">
        <Label className="text-gray-900">データ分割比率</Label>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">学習用</span>
              <span className="text-gray-900">{trainRatio[0]}%</span>
            </div>
            <Slider
              value={trainRatio}
              onValueChange={(val: number[]) => {
                setTrainRatio(val);
                const remaining = 100 - val[0];
                const validPct = Math.floor(remaining / 2);
                const testPct = remaining - validPct;
                setValidRatio([validPct]);
                setTestRatio([testPct]);
              }}
              min={50}
              max={80}
              step={5}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">検証用</span>
              <span className="text-gray-900">{validRatio[0]}%</span>
            </div>
            <Slider
              value={validRatio}
              onValueChange={(val: number[]) => {
                setValidRatio(val);
                const remaining = 100 - trainRatio[0] - val[0];
                setTestRatio([Math.max(0, remaining)]);
              }}
              min={10}
              max={25}
              step={5}
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">テスト用</span>
              <span className="text-gray-900">{testRatio[0]}%</span>
            </div>
            <Slider
              value={testRatio}
              onValueChange={setTestRatio}
              min={10}
              max={25}
              step={5}
              className="w-full"
            />
          </div>
        </div>

        {/* Visual Ratio Bar */}
        <div className="h-8 flex rounded-lg overflow-hidden">
          <div
            style={{ width: `${trainRatio[0]}%` }}
            className="bg-blue-500 flex items-center justify-center text-xs text-white"
          >
            {trainRatio[0]}%
          </div>
          <div
            style={{ width: `${validRatio[0]}%` }}
            className="bg-green-500 flex items-center justify-center text-xs text-white"
          >
            {validRatio[0]}%
          </div>
          <div
            style={{ width: `${testRatio[0]}%` }}
            className="bg-yellow-500 flex items-center justify-center text-xs text-white"
          >
            {testRatio[0]}%
          </div>
        </div>
        <div className="flex gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>学習用</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>検証用</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>テスト用</span>
          </div>
        </div>
      </div>

      {/* Feature Engineering */}
      <div className="space-y-3">
        <Label className="text-gray-900">特徴量エンジニアリング</Label>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox defaultChecked />
            <label htmlFor="encoding" className="text-sm text-gray-700 cursor-pointer">
              カテゴリ変数のエンコーディング
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox defaultChecked />
            <label htmlFor="normalization" className="text-sm text-gray-700 cursor-pointer">
              数値変数の標準化
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox defaultChecked />
            <label htmlFor="imputation" className="text-sm text-gray-700 cursor-pointer">
              欠損値の補完
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
