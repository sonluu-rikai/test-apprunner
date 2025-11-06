'use client'

import { useState } from 'react';
import { Settings, ChevronRight, ChevronLeft } from 'lucide-react';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

export function AdvancedSettingsPanel() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [polygonSimplify, setPolygonSimplify] = useState(true);
  const [threads, setThreads] = useState([4]);

  return (
    <div
      className={`fixed top-0 right-0 h-screen bg-white border-l border-gray-200 shadow-lg transition-transform duration-300 z-50 ${
        isExpanded ? 'translate-x-0' : 'translate-x-full'
      }`}
      style={{ width: '320px' }}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="absolute -left-10 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-l-lg p-2 shadow-lg hover:bg-gray-50"
      >
        {isExpanded ? (
          <ChevronRight className="w-5 h-5 text-gray-600" />
        ) : (
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        )}
      </button>

      {/* Panel Content */}
      <div className="h-full overflow-auto p-6">
        <div className="flex items-center gap-2 mb-6">
          <Settings className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg text-gray-900">高度な設定</h3>
        </div>

        <div className="space-y-6">
          {/* Polygon Simplification */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="polygon-simplify" className="text-gray-700">
                ポリゴン簡略化
              </Label>
              <Switch
                id="polygon-simplify"
                checked={polygonSimplify}
                onCheckedChange={setPolygonSimplify}
              />
            </div>
            <p className="text-xs text-gray-500">
              処理速度を向上させるため、建物ポリゴンを簡略化します
            </p>
          </div>

          {/* Thread Count */}
          <div className="space-y-3">
            <Label className="text-gray-700">並列処理スレッド数</Label>
            <Slider
              value={threads}
              onValueChange={setThreads}
              min={1}
              max={16}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">1</span>
              <span className="text-gray-900">{threads[0]}</span>
              <span className="text-gray-500">16</span>
            </div>
            <p className="text-xs text-gray-500">
              CPUコア数に応じて調整してください
            </p>
          </div>

          {/* Log Level */}
          <div className="space-y-2">
            <Label className="text-gray-700">ログレベル</Label>
            <Select defaultValue="info">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="debug">DEBUG</SelectItem>
                <SelectItem value="info">INFO</SelectItem>
                <SelectItem value="warning">WARNING</SelectItem>
                <SelectItem value="error">ERROR</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">
              詳細な処理ログを確認する場合はDEBUGを選択
            </p>
          </div>

          {/* Memory Limit */}
          <div className="space-y-2">
            <Label className="text-gray-700">メモリ制限</Label>
            <Select defaultValue="auto">
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">自動</SelectItem>
                <SelectItem value="2gb">2GB</SelectItem>
                <SelectItem value="4gb">4GB</SelectItem>
                <SelectItem value="8gb">8GB</SelectItem>
                <SelectItem value="16gb">16GB</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Spatial Index */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="spatial-index" className="text-gray-700">
                空間インデックス使用
              </Label>
              <Switch id="spatial-index" defaultChecked />
            </div>
            <p className="text-xs text-gray-500">
              R-treeインデックスを使用して検索を高速化
            </p>
          </div>

          {/* Backup */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-backup" className="text-gray-700">
                自動バックアップ
              </Label>
              <Switch id="auto-backup" defaultChecked />
            </div>
            <p className="text-xs text-gray-500">
              処理前にデータを自動的にバックアップ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
