'use client'

import { useState, type Dispatch, type SetStateAction } from 'react';
import { PopulationPrediction } from './PopulationPrediction';
import { PopulationIntegration } from './PopulationIntegration';

type PredictionTab = 'prediction-execution' | 'population-integration';

export function PredictionExecution() {
  const [activeTab, setActiveTab] = useState<PredictionTab>('prediction-execution');

  const renderContent = () => {
    switch (activeTab) {
      case 'prediction-execution':
        return <PopulationPrediction onTabChange={setActiveTab as Dispatch<SetStateAction<string>>} />;
      case 'population-integration':
        return <PopulationIntegration onTabChange={setActiveTab as Dispatch<SetStateAction<string>>} />;
      default:
        return <PopulationPrediction onTabChange={setActiveTab as Dispatch<SetStateAction<string>>} />;
    }
  };

  return <>{renderContent()}</>;
}
