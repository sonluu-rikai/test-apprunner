'use client'

import { useState } from 'react';
import { Play } from 'lucide-react';
import { Button } from './ui/button';
import { SubNavigation } from './SubNavigation';
import { ProgressSteps } from './ProgressSteps';
import { DataSelection } from './DataSelection';
import { CleansingSettings } from './CleansingSettings';
import { PreviewPanel } from './PreviewPanel';
import { CleansingExecutionStep } from './CleansingExecutionStep';
import { ResultsSummary } from './ResultsSummary';

type Step = 1 | 2 | 3 | 4;

interface DataCleansingProps {
  onTabChange?: (tab: string) => void;
}

export function DataCleansing({ onTabChange }: DataCleansingProps) {
  const [currentStep, setCurrentStep] = useState<Step>(1);

  const handleDataSelectionNext = () => {
    setCurrentStep(2);
  };

  const handleExecute = () => {
    setCurrentStep(3);
  };

  const handleExecutionComplete = () => {
    setCurrentStep(4);
  };

  const handleCancel = () => {
    setCurrentStep(2);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="h-16 px-8 flex items-center justify-between">
          <h1 className="text-gray-900">データクレンジング</h1>
          {currentStep === 2 && (
            <Button
              onClick={handleExecute}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              実行
            </Button>
          )}
        </div>
        <SubNavigation activeTab="cleansing" onTabChange={onTabChange} />
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200">
        <ProgressSteps currentStep={currentStep} />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {currentStep === 3 ? (
          // Step 3: Execution
          <div className="p-8">
            <CleansingExecutionStep 
              onComplete={handleExecutionComplete}
              onCancel={handleCancel}
            />
          </div>
        ) : currentStep === 4 ? (
          // Step 4: Results
          <div className="p-8">
            <ResultsSummary />
          </div>
        ) : (
          // Steps 1 & 2: Configuration
          <div className="grid grid-cols-5 gap-6 p-8">
            {/* Left Column - Configuration */}
            <div className="col-span-3 space-y-6">
              {/* Step 1: Data Selection */}
              {currentStep >= 1 && (
                <DataSelection 
                  onNext={currentStep === 1 ? handleDataSelectionNext : undefined}
                />
              )}

              {/* Step 2: Cleansing Settings */}
              {currentStep >= 2 && (
                <CleansingSettings />
              )}
            </div>

            {/* Right Column - Preview */}
            <div className="col-span-2">
              <PreviewPanel />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
