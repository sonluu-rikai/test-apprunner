'use client'

import { useState } from 'react';
import { Eye, FileText, CheckCircle2, Database } from 'lucide-react';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

export function TextJoinDataSelection() {
  const [baseData, setBaseData] = useState('building_integrated_2025');
  const [juminData, setJuminData] = useState('jumin');
  const [waterData, setWaterData] = useState('suido');

  return (
    <div className="space-y-6">
      {/* Overview Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Database className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg text-gray-900 mb-2">データ選択</h2>
            <p className="text-sm text-gray-600">
              テキスト結合するデータセットを選択してください。ベースデータに対して、複数のデータセットを住所ベースで結合します。
            </p>
          </div>
        </div>
      </div>

      {/* Data Selection Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Column 1 - Base Data */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <h3 className="text-gray-900">ベースデータ</h3>
          </div>
          <div className="space-y-4">
            <Select value={baseData} onValueChange={setBaseData}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="building_integrated_2025">building_integrated_2025.csv</SelectItem>
                <SelectItem value="building_integrated_2024">building_integrated_2024.csv</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-gray-900">空間結合済みデータ</span>
              </div>
              <div className="text-2xl text-gray-900 mb-1">115,385件</div>
              <div className="text-xs text-gray-600">2025年度データ</div>
            </div>
            
            <Button variant="outline" className="w-full border-gray-300">
              <Eye className="w-4 h-4 mr-2" />
              プレビュー
            </Button>
          </div>
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="text-xs text-gray-600 mb-2">含まれるカラム</div>
            <div className="space-y-1 text-xs text-gray-700">
              <div>• 住所（正規化済み）</div>
              <div>• 建物ID</div>
              <div>• 緯度経度</div>
              <div>• 建物用途</div>
              <div>• 階数・延床面積</div>
            </div>
          </div>
        </div>

        {/* Column 2 - Join Data 1 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <h3 className="text-gray-900">結合データ 1</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">住民基本台帳データ</label>
              <Select value={juminData} onValueChange={setJuminData}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jumin">jumin_master_2025.csv</SelectItem>
                  <SelectItem value="jumin2">jumin_master_2024.csv</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm text-gray-600 mb-2">データ件数</div>
              <div className="text-2xl text-gray-900">120,450件</div>
            </div>
            
            <Button variant="outline" className="w-full border-gray-300">
              <Eye className="w-4 h-4 mr-2" />
              プレビュー
            </Button>
          </div>
          
          <div className="mt-6 space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">住所カラム</div>
              <div className="text-sm text-gray-900">address</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">主要データ</div>
              <div className="space-y-1 text-xs text-gray-700">
                <div>• 世帯主氏名</div>
                <div>• 世帯人数</div>
                <div>• 年齢構成</div>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3 - Join Data 2 */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <h3 className="text-gray-900">結合データ 2</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-600 mb-2 block">水道使用量データ</label>
              <Select value={waterData} onValueChange={setWaterData}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="suido">water_usage_2025.csv</SelectItem>
                  <SelectItem value="suido2">water_usage_2024.csv</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-sm text-gray-600 mb-2">データ件数</div>
              <div className="text-2xl text-gray-900">118,230件</div>
            </div>
            
            <Button variant="outline" className="w-full border-gray-300">
              <Eye className="w-4 h-4 mr-2" />
              プレビュー
            </Button>
          </div>
          
          <div className="mt-6 space-y-3">
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">住所カラム</div>
              <div className="text-sm text-gray-900">service_address</div>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">主要データ</div>
              <div className="space-y-1 text-xs text-gray-700">
                <div>• 月別使用量</div>
                <div>• 契約種別</div>
                <div>• 口径</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-gray-900 mb-4">結合設定サマリー</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-sm text-gray-600 mb-1">ベースデータ</div>
            <div className="text-gray-900">building_integrated_2025.csv</div>
            <div className="text-2xl text-gray-900 mt-2">115,385件</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-sm text-gray-600 mb-1">結合データ合計</div>
            <div className="text-gray-900">2データセット</div>
            <div className="text-2xl text-gray-900 mt-2">238,680件</div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-sm text-gray-600 mb-1">予測結合率</div>
            <div className="text-gray-900">住所ベースマッチング</div>
            <div className="text-2xl text-purple-600 mt-2">96.8%</div>
          </div>
        </div>
      </div>
    </div>
  );
}
