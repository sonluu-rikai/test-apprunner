'use client'

import { useState } from 'react';
import { Play } from 'lucide-react';
import { Button } from './ui/button';
import { SubNavigation } from './SubNavigation';
import { TrainingDataSelection } from './TrainingDataSelection';
import { EventExtractionSettings } from './EventExtractionSettings';
import { EventStatisticsPreview } from './EventStatisticsPreview';
import { DatasetConfiguration } from './DatasetConfiguration';
import { GenerationResults } from './GenerationResults';
import { DataQualityPanel } from './DataQualityPanel';

interface TrainingDataGenerationProps {
  onTabChange?: (tab: string) => void;
}

export function TrainingDataGeneration({ onTabChange }: TrainingDataGenerationProps) {
  const [isGenerated, setIsGenerated] = useState(false);

  const handleGenerate = () => {
    setIsGenerated(true);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="h-16 px-8 flex items-center justify-between">
          <h1 className="text-gray-900">教師データ生成</h1>
          {!isGenerated && (
            <Button
              onClick={handleGenerate}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              生成実行
            </Button>
          )}
        </div>
        <SubNavigation activeTab="training-data" onTabChange={onTabChange} />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8 pr-96">
          {!isGenerated ? (
            <div className="space-y-6">
              {/* Data Selection */}
              <TrainingDataSelection />

              {/* Event Extraction Settings */}
              <EventExtractionSettings />

              {/* Statistics Preview */}
              <EventStatisticsPreview />

              {/* Dataset Configuration */}
              <DatasetConfiguration />
            </div>
          ) : (
            <GenerationResults />
          )}
        </div>
      </div>

      {/* Data Quality Panel */}
      <DataQualityPanel />
    </div>
  );
}
