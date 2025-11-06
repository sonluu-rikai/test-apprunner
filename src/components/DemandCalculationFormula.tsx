'use client'

import { Calculator, ArrowDown, Settings } from 'lucide-react';
import { Button } from './ui/button';

export function DemandCalculationFormula() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-blue-600" />
          <h3 className="text-sm text-gray-900">需要量計算式</h3>
        </div>
        <Button variant="link" size="sm" className="text-blue-600">
          <Settings className="w-4 h-4 mr-1" />
          パラメータ設定
        </Button>
      </div>

      <div className="space-y-6">
        {/* Demand Calculation */}
        <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
          <div className="text-center space-y-3">
            <div className="text-sm text-gray-700">需要量（㎥/日）の計算</div>
            
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-gray-900 space-y-1">
                <div>需要量（㎥/日）= 人口 × 一人当たり使用量原単位 ÷ 1000</div>
              </div>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-5 h-5 text-gray-400" />
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-gray-700 mb-2 text-xs">計算例：A配水池エリア（2050年）</div>
              <div className="text-gray-900 space-y-1">
                <div>11,500人 × 250 L/人/日 ÷ 1000</div>
                <div className="text-blue-600 pt-2 border-t border-gray-200">
                  = 2,875 ㎥/日
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Distribution Calculation */}
        <div className="bg-green-50 rounded-lg p-6 border border-green-200">
          <div className="text-center space-y-3">
            <div className="text-sm text-gray-700">配水量（㎥/日）の計算</div>
            
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-gray-900 space-y-1">
                <div>配水量（㎥/日）= 需要量 ÷ 有収率</div>
              </div>
            </div>

            <div className="flex justify-center">
              <ArrowDown className="w-5 h-5 text-gray-400" />
            </div>

            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="text-gray-700 mb-2 text-xs">計算例：A配水池エリア（2050年）</div>
              <div className="text-gray-900 space-y-1">
                <div>2,875 ㎥/日 ÷ 0.90</div>
                <div className="text-green-600 pt-2 border-t border-gray-200">
                  = 3,194 ㎥/日
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Parameters */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-xs text-gray-600 mb-2">使用している原単位</div>
            <div className="text-sm text-gray-900">一人当たり使用量</div>
            <div className="text-lg text-blue-600">250 L/人/日</div>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-xs text-gray-600 mb-2">使用している有収率</div>
            <div className="text-sm text-gray-900">有収率</div>
            <div className="text-lg text-green-600">90%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
