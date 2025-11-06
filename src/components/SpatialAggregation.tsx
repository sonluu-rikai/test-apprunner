'use client'

import { useState } from 'react';
import { Play, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { SpatialAggregationMap } from './SpatialAggregationMap';
import { ServiceAreaTable } from './ServiceAreaTable';
import { DemandCalculationFormula } from './DemandCalculationFormula';
import { MainFacilityTable } from './MainFacilityTable';
import { BranchFacilityTable } from './BranchFacilityTable';
import { SpatialAggregationSummary } from './SpatialAggregationSummary';
import { SpatialAggregationOutputs } from './SpatialAggregationOutputs';

export function SpatialAggregation() {
  const [selectedYear, setSelectedYear] = useState('2050');
  const [activeTab, setActiveTab] = useState('service-area');
  const [areaDefinition, setAreaDefinition] = useState('auto');
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="h-16 px-8 flex items-center justify-between">
          <h1 className="text-gray-900">空間集計</h1>
          <div className="flex items-center gap-4">
            {/* Year Selection */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">年次選択:</span>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2025">2025年</SelectItem>
                  <SelectItem value="2030">2030年</SelectItem>
                  <SelectItem value="2035">2035年</SelectItem>
                  <SelectItem value="2040">2040年</SelectItem>
                  <SelectItem value="2045">2045年</SelectItem>
                  <SelectItem value="2050">2050年</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Run Button */}
            <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white">
              <Play className="w-4 h-4 mr-2" />
              集計実行
            </Button>
          </div>
        </div>
      </div>

      {/* Level Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full max-w-2xl grid-cols-3">
              <TabsTrigger value="service-area" className="relative">
                配水区域別
                <span className="ml-2 text-xs text-gray-500">(8区域)</span>
              </TabsTrigger>
              <TabsTrigger value="main-facility" className="relative">
                主要設備別
                <span className="ml-2 text-xs text-gray-500">(245本管)</span>
              </TabsTrigger>
              <TabsTrigger value="branch-facility" className="relative">
                末端設備別
                <span className="ml-2 text-xs text-gray-500">(1,823枝管)</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8 pr-96">
          {/* Service Area Tab */}
          {activeTab === 'service-area' && (
            <div className="space-y-6">
              {/* Spatial Join Settings */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-sm text-gray-900 mb-4">空間結合設定</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-700 mb-3 block">
                      配水区域定義方法
                    </label>
                    <RadioGroup value={areaDefinition} onValueChange={setAreaDefinition}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="auto" id="auto" />
                        <Label htmlFor="auto" className="text-sm text-gray-700 cursor-pointer">
                          自動設定（ボロノイ分割）
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="existing" id="existing" />
                        <Label htmlFor="existing" className="text-sm text-gray-700 cursor-pointer">
                          既存データ利用
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {areaDefinition === 'existing' && (
                    <div className="pl-6">
                      <label className="text-sm text-gray-700 mb-2 block">
                        ファイル選択
                      </label>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Upload className="w-4 h-4 mr-2" />
                          ファイルを選択
                        </Button>
                        <span className="text-sm text-gray-600">
                          service_area_polygon.gpkg
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Map and Table */}
              <div className="grid grid-cols-5 gap-6">
                <div className="col-span-3 h-[500px]">
                  <SpatialAggregationMap
                    activeTab={activeTab}
                    onAreaClick={setSelectedArea}
                    selectedArea={selectedArea}
                  />
                </div>
                <div className="col-span-2 h-[500px]">
                  <ServiceAreaTable
                    onRowClick={setSelectedArea}
                    selectedArea={selectedArea}
                  />
                </div>
              </div>

              {/* Demand Calculation Formula */}
              <DemandCalculationFormula />
            </div>
          )}

          {/* Main Facility Tab */}
          {activeTab === 'main-facility' && (
            <div className="space-y-6">
              {/* Map and Table */}
              <div className="grid grid-cols-5 gap-6">
                <div className="col-span-3 h-[500px]">
                  <SpatialAggregationMap activeTab={activeTab} />
                </div>
                <div className="col-span-2 h-[500px]">
                  <MainFacilityTable />
                </div>
              </div>

              {/* Demand Trend Chart */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-sm text-gray-900 mb-4">需要量推移グラフ</h3>
                <div className="text-sm text-gray-600 text-center py-8">
                  設備を選択すると年次別需要量推移が表示されます
                </div>
              </div>
            </div>
          )}

          {/* Branch Facility Tab */}
          {activeTab === 'branch-facility' && (
            <div className="space-y-6">
              {/* Map and Table */}
              <div className="grid grid-cols-5 gap-6">
                <div className="col-span-3 h-[500px]">
                  <SpatialAggregationMap activeTab={activeTab} />
                </div>
                <div className="col-span-2 h-[500px]">
                  <BranchFacilityTable />
                </div>
              </div>
            </div>
          )}

          {/* Output Data Management */}
          <SpatialAggregationOutputs />
        </div>
      </div>

      {/* Summary Panel */}
      <SpatialAggregationSummary />
    </div>
  );
}
