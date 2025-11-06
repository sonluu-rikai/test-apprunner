'use client'

import { useState } from 'react';
import { Play } from 'lucide-react';
import { Button } from './ui/button';
import { SubNavigation } from './SubNavigation';
import { Slider } from './ui/slider';
import { YearlyTimelineProgress } from './YearlyTimelineProgress';
import { EventIntegrationFlow } from './EventIntegrationFlow';
import { BuildingAggregationPanel } from './BuildingAggregationPanel';
import { IntegrationVisualization } from './IntegrationVisualization';
import { DataQualityCheckSection } from './DataQualityCheckSection';
import { OutputDataManagement } from './OutputDataManagement';
import { IntegrationLog } from './IntegrationLog';

interface PopulationIntegrationProps {
  onTabChange?: (tab: string) => void;
}

export function PopulationIntegration({ onTabChange }: PopulationIntegrationProps) {
  const [yearRange, setYearRange] = useState([2025, 2050]);
  const [currentYear] = useState(2027);
  const [isRunning, setIsRunning] = useState(true);

  const handleRunIntegration = () => {
    setIsRunning(true);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="h-16 px-8 flex items-center justify-between">
          <h1 className="text-gray-900">将来人口統合</h1>
          <div className="flex items-center gap-4">
            {/* Year Range Slider */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">年次選択:</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-900">{yearRange[0]}年</span>
                <div className="w-32">
                  <Slider
                    value={yearRange}
                    onValueChange={setYearRange}
                    min={2025}
                    max={2050}
                    step={1}
                  />
                </div>
                <span className="text-sm text-gray-900">{yearRange[1]}年</span>
              </div>
            </div>

            {/* Run Button */}
            <Button
              onClick={handleRunIntegration}
              disabled={isRunning}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              統合実行
            </Button>
          </div>
        </div>
        <SubNavigation 
          activeTab="population-integration" 
          onTabChange={onTabChange}
          type="prediction"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="space-y-6">
            {/* Yearly Timeline Progress */}
            <YearlyTimelineProgress
              startYear={yearRange[0]}
              endYear={yearRange[1]}
              currentYear={currentYear}
            />

            {/* Event Integration Flow and Building Aggregation */}
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <EventIntegrationFlow />
              </div>
              <div>
                <BuildingAggregationPanel />
              </div>
            </div>

            {/* Integration Visualization */}
            <div>
              <h3 className="text-lg text-gray-900 mb-4">統合結果可視化</h3>
              <IntegrationVisualization />
            </div>

            {/* Data Quality Check */}
            <DataQualityCheckSection />

            {/* Output Data Management and Log */}
            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2">
                <OutputDataManagement />
              </div>
              <div>
                <IntegrationLog />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
