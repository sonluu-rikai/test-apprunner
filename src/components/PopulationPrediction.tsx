'use client'

import { useState } from 'react';
import { Play, Skull, LogOut, LogIn, Home, Baby } from 'lucide-react';
import { Button } from './ui/button';
import { SubNavigation } from './SubNavigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { PredictionModuleCard } from './PredictionModuleCard';
import { PredictionSettingsModal } from './PredictionSettingsModal';
import { PredictionFlowTimeline } from './PredictionFlowTimeline';
import { ExecutionLog } from './ExecutionLog';
import { PredictionResultsSummary } from './PredictionResultsSummary';
import { PredictionParametersPanel } from './PredictionParametersPanel';

interface PopulationPredictionProps {
  onTabChange?: (tab: string) => void;
}

const predictionModules = [
  {
    id: 'death',
    icon: Skull,
    title: '死亡予測',
    description: 'マクロ・ミクロ調整により個人単位の死亡確率を予測',
    color: '#EF4444',
  },
  {
    id: 'moveout',
    icon: LogOut,
    title: '転出予測',
    description: '世帯全員転出と一部転出を区別して予測',
    color: '#F59E0B',
  },
  {
    id: 'movein',
    icon: LogIn,
    title: '転入予測',
    description: '空き家への転入と既存世帯への転入を予測',
    color: '#10B981',
  },
  {
    id: 'relocation',
    icon: Home,
    title: '転居予測',
    description: '市内での住居移動をパターン別に予測',
    color: '#2563EB',
  },
  {
    id: 'birth',
    icon: Baby,
    title: '出生予測',
    description: '結婚予測を含む世帯単位の出生を予測',
    color: '#8B5CF6',
  },
];

export function PopulationPrediction({ onTabChange }: PopulationPredictionProps) {
  const [startYear, setStartYear] = useState('2025');
  const [endYear, setEndYear] = useState('2050');
  const [enabledModules, setEnabledModules] = useState<Record<string, boolean>>({
    death: true,
    moveout: true,
    movein: true,
    relocation: true,
    birth: true,
  });
  const [settingsModal, setSettingsModal] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const toggleModule = (moduleId: string) => {
    setEnabledModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const openSettings = (moduleId: string) => {
    const module = predictionModules.find((m) => m.id === moduleId);
    if (module) {
      setSettingsModal(module.title);
    }
  };

  const handleRunPrediction = () => {
    setIsRunning(true);
    // Simulate prediction completion after delay
    setTimeout(() => {
      setIsRunning(false);
      setIsCompleted(true);
    }, 5000);
  };

  const timelineSteps = [
    {
      id: 'death',
      label: '死亡予測',
      status: isRunning ? 'running' : 'waiting',
      progress: isRunning ? 45 : undefined,
      time: isRunning ? '実行中' : undefined,
      color: '#EF4444',
    },
    {
      id: 'moveout',
      label: '転出予測',
      status: 'waiting',
      color: '#F59E0B',
    },
    {
      id: 'movein',
      label: '転入予測',
      status: 'waiting',
      color: '#10B981',
    },
    {
      id: 'relocation',
      label: '転居予測',
      status: 'waiting',
      color: '#2563EB',
    },
    {
      id: 'birth',
      label: '出生予測',
      status: 'waiting',
      color: '#8B5CF6',
    },
  ] as any;

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="h-16 px-8 pr-[360px] flex items-center justify-between">
          <h1 className="text-gray-900">将来人口予測</h1>
          <div className="flex items-center gap-3">
            {/* Period Selection */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">予測期間:</span>
              <Select value={startYear} onValueChange={setStartYear}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2025">2025年</SelectItem>
                  <SelectItem value="2026">2026年</SelectItem>
                  <SelectItem value="2027">2027年</SelectItem>
                </SelectContent>
              </Select>
              <span className="text-gray-600">-</span>
              <Select value={endYear} onValueChange={setEndYear}>
                <SelectTrigger className="w-24">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2045">2045年</SelectItem>
                  <SelectItem value="2050">2050年</SelectItem>
                  <SelectItem value="2055">2055年</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Run Button */}
            {!isCompleted && (
              <Button
                onClick={handleRunPrediction}
                disabled={isRunning}
                className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white"
              >
                <Play className="w-4 h-4 mr-2" />
                予測実行
              </Button>
            )}
          </div>
        </div>
        <SubNavigation 
          activeTab="prediction-execution" 
          onTabChange={onTabChange}
          type="prediction"
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8 pr-[360px]">
          {!isRunning && !isCompleted && (
            <>
              {/* Module Selection */}
              <div className="mb-8">
                <h2 className="text-xl text-gray-900 mb-4">予測モジュール選択</h2>
                <div className="grid grid-cols-3 gap-6">
                  {predictionModules.map((module) => (
                    <PredictionModuleCard
                      key={module.id}
                      icon={module.icon}
                      title={module.title}
                      description={module.description}
                      color={module.color}
                      isEnabled={enabledModules[module.id]}
                      onToggle={() => toggleModule(module.id)}
                      onSettings={() => openSettings(module.id)}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {isRunning && (
            <>
              {/* Execution Flow */}
              <div className="mb-8">
                <PredictionFlowTimeline currentYear={2025} steps={timelineSteps} />
              </div>

              {/* Execution Log */}
              <ExecutionLog />
            </>
          )}

          {isCompleted && <PredictionResultsSummary />}
        </div>
      </div>

      {/* Settings Modal */}
      {settingsModal && (
        <PredictionSettingsModal
          isOpen={!!settingsModal}
          onClose={() => setSettingsModal(null)}
          moduleTitle={settingsModal}
        />
      )}

      {/* Parameters Panel */}
      <PredictionParametersPanel />
    </div>
  );
}
