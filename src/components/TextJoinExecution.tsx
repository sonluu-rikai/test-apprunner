'use client'

import { useState, useEffect } from 'react';
import { Play, Pause, Square, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface ProcessStep {
  id: string;
  name: string;
  status: 'waiting' | 'running' | 'completed' | 'error';
  progress: number;
  processedCount: number;
  totalCount: number;
  startTime?: Date;
  endTime?: Date;
}

interface TextJoinExecutionProps {
  onComplete?: () => void;
  onCancel?: () => void;
}

export function TextJoinExecution({ onComplete, onCancel }: TextJoinExecutionProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [steps, setSteps] = useState<ProcessStep[]>([
    {
      id: 'text-normalization',
      name: '住所テキスト正規化',
      status: 'waiting',
      progress: 0,
      processedCount: 0,
      totalCount: 120450,
    },
    {
      id: 'exact-match',
      name: '完全一致マッチング',
      status: 'waiting',
      progress: 0,
      processedCount: 0,
      totalCount: 120450,
    },
    {
      id: 'fuzzy-match',
      name: 'あいまいマッチング',
      status: 'waiting',
      progress: 0,
      processedCount: 0,
      totalCount: 15230,
    },
    {
      id: 'validation',
      name: '結果検証',
      status: 'waiting',
      progress: 0,
      processedCount: 0,
      totalCount: 120450,
    },
  ]);

  const overallProgress = steps.reduce((sum, step) => sum + step.progress, 0) / steps.length;
  const completedSteps = steps.filter(s => s.status === 'completed').length;

  useEffect(() => {
    if (!isRunning || isPaused) return;

    const interval = setInterval(() => {
      setSteps(prevSteps => {
        const newSteps = [...prevSteps];
        
        // Find the first non-completed step
        const currentIndex = newSteps.findIndex(s => s.status !== 'completed' && s.status !== 'error');
        
        if (currentIndex === -1) {
          // All steps completed
          setIsRunning(false);
          if (onComplete) {
            setTimeout(() => onComplete(), 500);
          }
          return newSteps;
        }

        const currentStep = newSteps[currentIndex];
        
        // Update current step
        if (currentStep.status === 'waiting') {
          currentStep.status = 'running';
          currentStep.startTime = new Date();
        }

        if (currentStep.status === 'running') {
          // Increment progress
          const increment = Math.random() * 15 + 5; // Random increment between 5-20
          currentStep.progress = Math.min(100, currentStep.progress + increment);
          currentStep.processedCount = Math.floor((currentStep.progress / 100) * currentStep.totalCount);

          // Complete step if progress reaches 100
          if (currentStep.progress >= 100) {
            currentStep.status = 'completed';
            currentStep.progress = 100;
            currentStep.processedCount = currentStep.totalCount;
            currentStep.endTime = new Date();
          }
        }

        return newSteps;
      });
    }, 300);

    return () => clearInterval(interval);
  }, [isRunning, isPaused, onComplete]);

  const handleStart = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleResume = () => {
    setIsPaused(false);
  };

  const handleStop = () => {
    setIsRunning(false);
    setIsPaused(false);
    if (onCancel) {
      onCancel();
    }
  };

  const getStatusIcon = (status: ProcessStep['status']) => {
    switch (status) {
      case 'waiting':
        return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
      case 'running':
        return <Loader2 className="w-5 h-5 text-[#2563EB] animate-spin" />;
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-[#10B981]" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-[#EF4444]" />;
    }
  };

  const formatDuration = (start?: Date, end?: Date) => {
    if (!start) return '-';
    const duration = end ? end.getTime() - start.getTime() : Date.now() - start.getTime();
    const seconds = Math.floor(duration / 1000);
    return `${seconds}秒`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl text-gray-900">テキスト結合実行</h2>
          <div className="text-sm text-gray-600">
            {completedSteps} / {steps.length} 完了
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-700">全体進捗</span>
            <span className="text-sm text-gray-900">{Math.floor(overallProgress)}%</span>
          </div>
          <Progress value={overallProgress} className="h-3" />
        </div>

        {/* Control Buttons */}
        <div className="flex gap-3">
          {!isRunning ? (
            <Button
              onClick={handleStart}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              実行開始
            </Button>
          ) : isPaused ? (
            <Button
              onClick={handleResume}
              className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
            >
              <Play className="w-4 h-4 mr-2" />
              再開
            </Button>
          ) : (
            <Button
              onClick={handlePause}
              variant="outline"
              className="border-gray-300"
            >
              <Pause className="w-4 h-4 mr-2" />
              一時停止
            </Button>
          )}
          
          {(isRunning || isPaused) && (
            <Button
              onClick={handleStop}
              variant="outline"
              className="border-red-300 text-red-600 hover:bg-red-50"
            >
              <Square className="w-4 h-4 mr-2" />
              中止
            </Button>
          )}
        </div>
      </div>

      {/* Process Steps */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">処理詳細</h3>
        <div className="space-y-4">
          {steps.map((step) => (
            <div key={step.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center gap-4 mb-3">
                {getStatusIcon(step.status)}
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-gray-900">{step.name}</span>
                    <span className="text-sm text-gray-600">
                      {step.processedCount.toLocaleString()} / {step.totalCount.toLocaleString()} 件
                    </span>
                  </div>
                  {(step.status === 'running' || step.status === 'completed') && (
                    <Progress value={step.progress} className="h-2" />
                  )}
                </div>
                <div className="text-right min-w-[80px]">
                  {step.status === 'waiting' && (
                    <span className="text-sm text-gray-500">待機中</span>
                  )}
                  {step.status === 'running' && (
                    <span className="text-sm text-[#2563EB]">実行中</span>
                  )}
                  {step.status === 'completed' && (
                    <div className="text-sm">
                      <div className="text-[#10B981]">完了</div>
                      <div className="text-xs text-gray-500">
                        {formatDuration(step.startTime, step.endTime)}
                      </div>
                    </div>
                  )}
                  {step.status === 'error' && (
                    <span className="text-sm text-[#EF4444]">エラー</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-2">処理済みレコード</div>
          <div className="text-2xl text-gray-900">
            {steps.reduce((sum, s) => sum + s.processedCount, 0).toLocaleString()}
          </div>
          <div className="text-sm text-gray-500 mt-1">
            / {steps.reduce((sum, s) => sum + s.totalCount, 0).toLocaleString()} 件
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-2">マッチング成功率</div>
          <div className="text-2xl text-[#10B981]">96.8%</div>
          <div className="text-sm text-gray-500 mt-1">予測値</div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="text-sm text-gray-600 mb-2">経過時間</div>
          <div className="text-2xl text-gray-900">
            {isRunning || completedSteps > 0 ? `${Math.floor(overallProgress / 10)}分` : '-'}
          </div>
          <div className="text-sm text-gray-500 mt-1">推定残り時間: {isRunning ? `${Math.floor((100 - overallProgress) / 10)}分` : '-'}</div>
        </div>
      </div>

      {/* Match Type Distribution */}
      {isRunning && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">マッチングタイプ分布</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">完全一致</span>
                <span className="text-sm text-gray-900">85,230件 (70.8%)</span>
              </div>
              <Progress value={70.8} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">あいまい一致</span>
                <span className="text-sm text-gray-900">31,320件 (26.0%)</span>
              </div>
              <Progress value={26.0} className="h-2 bg-gray-200" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-gray-700">マッチ失敗</span>
                <span className="text-sm text-gray-900">3,900件 (3.2%)</span>
              </div>
              <Progress value={3.2} className="h-2 bg-gray-200" />
            </div>
          </div>
        </div>
      )}

      {/* Log Messages */}
      {isRunning && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg text-gray-900 mb-4">実行ログ</h3>
          <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-green-400 h-48 overflow-y-auto">
            {steps.map((step) => (
              <div key={step.id}>
                {step.status !== 'waiting' && (
                  <>
                    <div>[{new Date().toLocaleTimeString()}] {step.name}を開始しました</div>
                    {step.status === 'completed' && (
                      <div className="text-green-300">
                        [{new Date().toLocaleTimeString()}] {step.name}が完了しました ({step.totalCount.toLocaleString()}件処理)
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
