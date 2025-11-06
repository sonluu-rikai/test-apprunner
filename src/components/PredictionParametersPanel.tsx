'use client'

import { Calendar, RotateCw, Droplet, TrendingUp } from 'lucide-react';

export function PredictionParametersPanel() {
  return (
    <div className="fixed right-0 top-16 w-80 h-[calc(100vh-4rem)] bg-white border-l border-gray-200 overflow-auto p-6 z-10">
      <h3 className="text-lg text-gray-900 mb-6">予測パラメータ</h3>

      <div className="space-y-6">
        {/* Prediction Period */}
        <div>
          <h4 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-600" />
            予測期間
          </h4>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">予測開始年</div>
              <div className="text-xl text-gray-900">2025年</div>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">予測終了年</div>
              <div className="text-xl text-gray-900">2050年</div>
            </div>
          </div>
        </div>

        {/* Iteration */}
        <div>
          <h4 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
            <RotateCw className="w-4 h-4 text-gray-600" />
            実行回数
          </h4>
          <div className="p-3 bg-green-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-1">年次反復回数</div>
            <div className="text-xl text-gray-900">26回</div>
            <div className="text-xs text-gray-500 mt-1">
              (2025年 → 2050年)
            </div>
          </div>
        </div>

        {/* Water Usage Unit */}
        <div>
          <h4 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
            <Droplet className="w-4 h-4 text-gray-600" />
            水道原単位
          </h4>
          <div className="space-y-3">
            <div className="p-3 bg-cyan-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">一人当たり使用量</div>
              <div className="text-xl text-gray-900">250 L/人/日</div>
            </div>
            <div className="p-3 bg-cyan-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">有収率</div>
              <div className="text-xl text-gray-900">90%</div>
            </div>
          </div>
        </div>

        {/* Additional Settings */}
        <div>
          <h4 className="text-sm text-gray-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-gray-600" />
            補正設定
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">社会増減補正</span>
              <span className="text-gray-900">ON</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">自然増減補正</span>
              <span className="text-gray-900">ON</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">季節性考慮</span>
              <span className="text-gray-900">ON</span>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="pt-4 border-t border-gray-200">
          <div className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-2">予測総人口変動予測</div>
            <div className="text-sm text-gray-700">
              2025年: 125,430人
              <br />
              2050年: 約98,000人
            </div>
            <div className="mt-2 text-xs text-gray-500">
              (約22%減少)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
