'use client'

import { useState } from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { SubNavigation } from './SubNavigation';
import { ProgressSteps } from './ProgressSteps';
import { SpatialJoinDataSelection } from './SpatialJoinDataSelection';
import { SpatialJoinSettings } from './SpatialJoinSettings';
import { SpatialJoinPreview } from './SpatialJoinPreview';
import { SpatialJoinResults } from './SpatialJoinResults';
import { AdvancedSettingsPanel } from './AdvancedSettingsPanel';

type Step = 1 | 2 | 3 | 4;

interface SpatialJoinProps {
  onTabChange?: (tab: string) => void;
}

export function SpatialJoin({ onTabChange }: SpatialJoinProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((currentStep + 1) as Step);
    }
  };

  const handleComplete = () => {
    setCurrentStep(4);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="h-16 px-8 flex items-center justify-between">
          <h1 className="text-gray-900">空間結合</h1>
          {currentStep === 1 && (
            <Button
              onClick={handleNext}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              次へ：空間結合設定
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          )}
          {currentStep === 2 && (
            <Button
              onClick={handleNext}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              実行
            </Button>
          )}
        </div>
        <SubNavigation activeTab="spatial-join" onTabChange={onTabChange} />
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200">
        <ProgressSteps currentStep={currentStep} type="spatial-join" />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {currentStep === 1 && <SpatialJoinDataSelection />}
          {currentStep === 2 && <SpatialJoinSettings />}
          {currentStep === 3 && <SpatialJoinPreview onComplete={handleComplete} />}
          {currentStep === 4 && <SpatialJoinResults />}
        </div>
      </div>

      {/* Advanced Settings Panel */}
      <AdvancedSettingsPanel />
    </div>
  );
}
