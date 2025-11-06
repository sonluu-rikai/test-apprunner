'use client'

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const featureCategories = {
  personal: {
    label: '個人・世帯属性',
    features: [
      { id: 'age', label: '年齢', checked: true },
      { id: 'gender', label: '性別', checked: true },
      { id: 'relationship', label: '続柄', checked: true },
      { id: 'household_size', label: '世帯人数', checked: true },
      { id: 'household_type', label: '世帯構成', checked: true },
      { id: 'occupation', label: '職業（オプション）', checked: false },
    ],
  },
  building: {
    label: '住居属性',
    features: [
      { id: 'building_id', label: '建物ID', checked: true },
      { id: 'building_use', label: '建物用途', checked: true },
      { id: 'building_age', label: '築年数', checked: true },
      { id: 'floor_area', label: '延床面積', checked: true },
      { id: 'floors', label: '階数', checked: false },
    ],
  },
  spatial: {
    label: '空間属性',
    features: [
      { id: 'land_use', label: '用途地域', checked: true },
      { id: 'station_dist', label: '駅距離', checked: true },
      { id: 'population_density', label: '人口密度', checked: true },
      { id: 'pipeline_dist', label: '配水管距離', checked: false },
    ],
  },
  behavior: {
    label: '行動属性',
    features: [
      { id: 'water_usage', label: '平均水道使用量', checked: true },
      { id: 'water_closure', label: '水道閉栓経過日', checked: false },
    ],
  },
  temporal: {
    label: '時間属性',
    features: [
      { id: 'residence_years', label: '居住年数', checked: true },
      { id: 'season', label: '季節', checked: true },
      { id: 'year', label: '年度', checked: false },
    ],
  },
};

export function EventExtractionSettings() {
  const [activeEvent, setActiveEvent] = useState('death');
  const [selectedFeatures, setSelectedFeatures] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    Object.values(featureCategories).forEach(category => {
      category.features.forEach(feature => {
        initial[feature.id] = feature.checked;
      });
    });
    return initial;
  });

  const toggleFeature = (featureId: string) => {
    setSelectedFeatures(prev => ({
      ...prev,
      [featureId]: !prev[featureId],
    }));
  };

  const selectAll = () => {
    const allSelected: Record<string, boolean> = {};
    Object.values(featureCategories).forEach(category => {
      category.features.forEach(feature => {
        allSelected[feature.id] = true;
      });
    });
    setSelectedFeatures(allSelected);
  };

  const applyRecommended = () => {
    const recommended: Record<string, boolean> = {};
    Object.values(featureCategories).forEach(category => {
      category.features.forEach(feature => {
        recommended[feature.id] = feature.checked;
      });
    });
    setSelectedFeatures(recommended);
  };

  const countSelected = () => {
    return Object.values(selectedFeatures).filter(Boolean).length;
  };

  const countTotal = () => {
    return Object.values(featureCategories).reduce(
      (sum, category) => sum + category.features.length,
      0
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg text-gray-900">イベント抽出設定</h3>
          <div className="text-sm text-gray-600">
            選択中: {countSelected()} / {countTotal()}項目
          </div>
        </div>

        <Tabs value={activeEvent} onValueChange={setActiveEvent}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="death">死亡</TabsTrigger>
            <TabsTrigger value="moveout">転出</TabsTrigger>
            <TabsTrigger value="movein">転入</TabsTrigger>
            <TabsTrigger value="relocation">転居</TabsTrigger>
            <TabsTrigger value="birth">出生</TabsTrigger>
          </TabsList>

          <TabsContent value={activeEvent} className="mt-6">
            <div className="space-y-6">
              {/* Event Rule */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="text-sm text-gray-900 mb-3">イベント判定ルール</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-600 block mb-1">移動事由コード</label>
                    <Select defaultValue="death">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="death">死亡（コード：99）</SelectItem>
                        <SelectItem value="other">その他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox defaultChecked />
                    <label htmlFor="water-check" className="text-xs text-gray-700 cursor-pointer">
                      水道閉栓フラグを追加条件とする
                    </label>
                  </div>
                </div>
              </div>

              {/* Feature Selection */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm text-gray-900">特徴量選択</h4>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={selectAll}>
                      全選択
                    </Button>
                    <Button size="sm" variant="outline" onClick={applyRecommended}>
                      推奨設定を適用
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  {Object.entries(featureCategories).map(([key, category]) => (
                    <div key={key} className="border border-gray-200 rounded-lg p-4">
                      <div className="text-sm text-gray-900 mb-3">
                        {category.label} ({category.features.filter(f => selectedFeatures[f.id]).length}/
                        {category.features.length}項目)
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {category.features.map(feature => (
                          <div key={feature.id} className="flex items-center space-x-2">
                            <Checkbox
                              checked={selectedFeatures[feature.id]}
                              onChange={() => toggleFeature(feature.id)}
                            />
                            <label
                              className="text-sm text-gray-700 cursor-pointer"
                            >
                              {feature.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
