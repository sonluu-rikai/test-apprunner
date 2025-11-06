'use client'

import { CheckCircle, Clock, Loader2, AlertCircle } from 'lucide-react';
import { Progress } from './ui/progress';

interface TimelineStep {
  id: string;
  label: string;
  status: 'completed' | 'running' | 'waiting' | 'error';
  progress?: number;
  time?: string;
  color: string;
}

interface PredictionFlowTimelineProps {
  currentYear: number;
  steps: TimelineStep[];
}

export function PredictionFlowTimeline({ currentYear, steps }: PredictionFlowTimelineProps) {
  const getStatusIcon = (status: string, color: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'running':
        return <Loader2 className="w-6 h-6 animate-spin" style={{ color }} />;
      case 'waiting':
        return <Clock className="w-6 h-6 text-gray-400" />;
      case 'error':
        return <AlertCircle className="w-6 h-6 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="mb-4">
        <h3 className="text-lg text-gray-900">予測実行フロー</h3>
        <div className="text-sm text-gray-600 mt-1">年次: {currentYear}</div>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <div key={step.id}>
            <div className="flex items-start gap-4">
              {/* Status Icon */}
              <div className="flex-shrink-0 mt-1">{getStatusIcon(step.status, step.color)}</div>

              {/* Step Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-gray-900 ${
                      step.status === 'running' ? '' : ''
                    }`}
                  >
                    {step.label}
                  </span>
                  {step.time && (
                    <span className="text-xs text-gray-500">{step.time}</span>
                  )}
                </div>

                {/* Status Badge */}
                <div className="mb-2">
                  {step.status === 'completed' && (
                    <span className="inline-flex px-2 py-1 rounded text-xs bg-green-100 text-green-700">
                      完了
                    </span>
                  )}
                  {step.status === 'running' && (
                    <span className="inline-flex px-2 py-1 rounded text-xs bg-blue-100 text-blue-700">
                      予測中...
                    </span>
                  )}
                  {step.status === 'waiting' && (
                    <span className="inline-flex px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
                      待機中
                    </span>
                  )}
                  {step.status === 'error' && (
                    <span className="inline-flex px-2 py-1 rounded text-xs bg-red-100 text-red-700">
                      エラー
                    </span>
                  )}
                </div>

                {/* Progress Bar */}
                {step.status === 'running' && step.progress !== undefined && (
                  <div className="space-y-1">
                    <Progress value={step.progress} className="h-2" />
                    <div className="text-xs text-gray-600">{step.progress}%</div>
                  </div>
                )}
              </div>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div className="flex">
                <div className="w-6 flex justify-center">
                  <div
                    className={`w-0.5 h-8 ${
                      step.status === 'completed' ? 'bg-green-600' : 'bg-gray-300'
                    }`}
                  ></div>
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Integration Step */}
        <div className="flex items-start gap-4 pt-4 border-t border-gray-200">
          <Clock className="w-6 h-6 text-gray-400 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <div className="text-gray-900 mb-2">統合処理</div>
            <span className="inline-flex px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">
              待機中
            </span>
          </div>
        </div>

        {/* Next Year */}
        <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">→ 年次{currentYear + 1}へ</div>
        </div>
      </div>
    </div>
  );
}
