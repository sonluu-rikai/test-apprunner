'use client'

import { Check } from 'lucide-react';
import { cn } from './ui/utils';

interface Step {
  number: number;
  label: string;
  status: 'completed' | 'current' | 'upcoming';
}

interface ProgressStepsProps {
  currentStep: number;
  type?: 'cleansing' | 'spatial-join' | 'text-join';
}

export function ProgressSteps({ currentStep, type = 'cleansing' }: ProgressStepsProps) {
  const getStepLabel = (stepNumber: number): string => {
    if (stepNumber === 1) return 'データ選択';
    if (stepNumber === 2) {
      if (type === 'spatial-join') return '空間結合設定';
      if (type === 'text-join') return 'マッチング設定';
      return 'クレンジング設定';
    }
    if (stepNumber === 3) return '実行';
    if (stepNumber === 4) return '結果確認';
    return '';
  };

  const steps: Step[] = [
    { number: 1, label: getStepLabel(1), status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'current' : 'upcoming' },
    { number: 2, label: getStepLabel(2), status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'current' : 'upcoming' },
    { number: 3, label: getStepLabel(3), status: currentStep > 3 ? 'completed' : currentStep === 3 ? 'current' : 'upcoming' },
    { number: 4, label: getStepLabel(4), status: currentStep > 4 ? 'completed' : currentStep === 4 ? 'current' : 'upcoming' },
  ];

  return (
    <div className="flex items-center justify-center gap-4 py-6">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center">
          <div className="flex items-center gap-3">
            {/* Step Circle */}
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                step.status === 'completed' && "bg-[#10B981]",
                step.status === 'current' && "bg-[#2563EB]",
                step.status === 'upcoming' && "bg-gray-200"
              )}
            >
              {step.status === 'completed' ? (
                <Check className="w-5 h-5 text-white" />
              ) : (
                <span
                  className={cn(
                    step.status === 'current' && "text-white",
                    step.status === 'upcoming' && "text-gray-500"
                  )}
                >
                  {step.number}
                </span>
              )}
            </div>
            {/* Step Label */}
            <span
              className={cn(
                "text-sm",
                step.status === 'current' && "text-gray-900",
                step.status === 'completed' && "text-gray-600",
                step.status === 'upcoming' && "text-gray-400"
              )}
            >
              {step.label}
            </span>
          </div>
          {/* Connector */}
          {index < steps.length - 1 && (
            <div
              className={cn(
                "w-24 h-0.5 mx-4",
                step.status === 'completed' ? "bg-[#10B981]" : "bg-gray-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
