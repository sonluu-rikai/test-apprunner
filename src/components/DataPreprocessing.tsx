'use client'

import { useState } from 'react';
import { DataCleansing } from './DataCleansing';
import { SpatialJoin } from './SpatialJoin';
import { TextJoin } from './TextJoin';
import { TrainingDataGeneration } from './TrainingDataGeneration';

type PreprocessingTab = 'cleansing' | 'spatial-join' | 'text-join' | 'training-data';

export function DataPreprocessing() {
  const [activeTab, setActiveTab] = useState<PreprocessingTab>('cleansing');

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as PreprocessingTab);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'cleansing':
        return <DataCleansing onTabChange={handleTabChange} />;
      case 'spatial-join':
        return <SpatialJoin onTabChange={handleTabChange} />;
      case 'text-join':
        return <TextJoin onTabChange={handleTabChange} />;
      case 'training-data':
        return <TrainingDataGeneration onTabChange={handleTabChange} />;
      default:
        return <DataCleansing onTabChange={handleTabChange} />;
    }
  };

  return <>{renderContent()}</>;
}
