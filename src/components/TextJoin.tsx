'use client'

import { useState } from 'react';
import { Play, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { SubNavigation } from './SubNavigation';
import { TextJoinDataSelection } from './TextJoinDataSelection';
import { TextJoinMatchingSettings } from './TextJoinMatchingSettings';
import { TextJoinSimulation } from './TextJoinSimulation';
import { TextJoinExecution } from './TextJoinExecution';
import { TextJoinResults } from './TextJoinResults';

type Step = 1 | 2 | 3 | 4;

interface TextJoinProps {
  onTabChange?: (tab: string) => void;
}

const steps = [
  { id: 1, label: 'データ選択' },
  { id: 2, label: 'マッチング設定' },
  { id: 3, label: '実行' },
  { id: 4, label: '結合結果' },
];

export function TextJoin({ onTabChange }: TextJoinProps) {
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
          <h1 className="text-gray-900">テキスト結合</h1>
          {currentStep === 1 && (
            <Button
              onClick={handleNext}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              次へ：マッチング設定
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
        <SubNavigation activeTab="text-join" onTabChange={onTabChange} />
      </div>

      {/* Progress Steps */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                      currentStep >= step.id
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-white border-gray-300 text-gray-400'
                    }`}
                  >
                    {step.id}
                  </div>
                  <div
                    className={`mt-2 text-sm ${
                      currentStep >= step.id ? 'text-gray-900' : 'text-gray-500'
                    }`}
                  >
                    {step.label}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mx-4 transition-colors ${
                      currentStep > step.id ? 'bg-[#2563EB]' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {currentStep === 1 && <TextJoinDataSelection />}
          {currentStep === 2 && (
            <div className="space-y-6">
              <TextJoinMatchingSettings />
              <TextJoinSimulation />
            </div>
          )}
          {currentStep === 3 && <TextJoinExecution onComplete={handleComplete} />}
          {currentStep === 4 && <TextJoinResults />}
        </div>
      </div>
    </div>
  );
}
