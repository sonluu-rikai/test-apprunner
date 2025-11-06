'use client'

import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Switch } from './ui/switch';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible';

interface PredictionSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleTitle: string;
}

export function PredictionSettingsModal({
  isOpen,
  onClose,
  moduleTitle,
}: PredictionSettingsModalProps) {
  const [errorTolerance, setErrorTolerance] = useState([5]);
  const [probabilityRange, setProbabilityRange] = useState([0.3, 0.7]);
  const [hyperparamsOpen, setHyperparamsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>{moduleTitle}設定</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="macro" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="macro">マクロ予測</TabsTrigger>
            <TabsTrigger value="micro">ミクロ予測</TabsTrigger>
            <TabsTrigger value="adjustment">調整設定</TabsTrigger>
          </TabsList>

          {/* Macro Prediction Tab */}
          <TabsContent value="macro" className="space-y-4 mt-4">
            <div>
              <label className="text-sm text-gray-700 mb-2 block">モデル選択</label>
              <Select defaultValue="arima">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="arima">ARIMA</SelectItem>
                  <SelectItem value="prophet">Prophet</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm text-gray-700 mb-2 block">説明変数選択</label>
              <div className="space-y-2 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="var-trend" className="text-sm text-gray-700 cursor-pointer">
                    トレンド成分
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="var-seasonal" className="text-sm text-gray-700 cursor-pointer">
                    季節性成分
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox />
                  <label htmlFor="var-external" className="text-sm text-gray-700 cursor-pointer">
                    外部要因（オプション）
                  </label>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="text-sm text-gray-700 mb-2">精度評価指標</div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-gray-600">RMSE</div>
                  <div className="text-xl text-gray-900">0.045</div>
                </div>
                <div>
                  <div className="text-xs text-gray-600">MAPE</div>
                  <div className="text-xl text-gray-900">3.2%</div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Micro Prediction Tab */}
          <TabsContent value="micro" className="space-y-4 mt-4">
            <div>
              <label className="text-sm text-gray-700 mb-2 block">モデル選択</label>
              <Select defaultValue="lightgbm" disabled>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lightgbm">LightGBM（固定）</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm text-gray-700 mb-2 block">特徴量選択</label>
              <div className="space-y-2 p-4 bg-gray-50 rounded-lg max-h-48 overflow-auto">
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="feat-age" className="text-sm text-gray-700 cursor-pointer">
                    年齢
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="feat-gender" className="text-sm text-gray-700 cursor-pointer">
                    性別
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="feat-household" className="text-sm text-gray-700 cursor-pointer">
                    世帯人数
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="feat-residence" className="text-sm text-gray-700 cursor-pointer">
                    居住年数
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox defaultChecked />
                  <label htmlFor="feat-building" className="text-sm text-gray-700 cursor-pointer">
                    建物用途
                  </label>
                </div>
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="text-sm text-gray-700 mb-1">目標精度</div>
              <div className="text-lg text-gray-900">F値 0.80以上</div>
            </div>

            <Collapsible open={hyperparamsOpen} onOpenChange={setHyperparamsOpen}>
              <CollapsibleTrigger className="w-full">
                <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                  <span className="text-sm text-gray-900">ハイパーパラメータ</span>
                  <span className="text-xs text-gray-500">
                    {hyperparamsOpen ? '▼' : '▶'}
                  </span>
                </div>
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-2 p-4 bg-gray-50 rounded-lg space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-600">learning_rate</div>
                    <div className="text-gray-900">0.05</div>
                  </div>
                  <div>
                    <div className="text-gray-600">max_depth</div>
                    <div className="text-gray-900">7</div>
                  </div>
                  <div>
                    <div className="text-gray-600">num_leaves</div>
                    <div className="text-gray-900">31</div>
                  </div>
                  <div>
                    <div className="text-gray-600">n_estimators</div>
                    <div className="text-gray-900">200</div>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </TabsContent>

          {/* Adjustment Tab */}
          <TabsContent value="adjustment" className="space-y-6 mt-4">
            <div>
              <label className="text-sm text-gray-700 mb-3 block">
                誤差許容範囲: ±{errorTolerance[0]}%
              </label>
              <Slider
                value={errorTolerance}
                onValueChange={setErrorTolerance}
                min={1}
                max={10}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>1%</span>
                <span>10%</span>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-700 mb-3 block">
                確率閾値範囲: {probabilityRange[0].toFixed(1)} - {probabilityRange[1].toFixed(1)}
              </label>
              <Slider
                value={probabilityRange}
                onValueChange={setProbabilityRange}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0.0</span>
                <span>1.0</span>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <div className="text-sm text-gray-900 mb-1">整合性検証</div>
                <div className="text-xs text-gray-600">
                  マクロ・ミクロの整合性を自動チェック
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </TabsContent>
        </Tabs>

        <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-200">
          <Button variant="outline" onClick={onClose}>
            キャンセル
          </Button>
          <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white" onClick={onClose}>
            保存
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
