'use client'

import { useState } from 'react';
import { Users, Home, MapPin, HomeIcon, FileText, Settings as SettingsIcon } from 'lucide-react';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { KPICard } from './KPICard';
import { PopulationMap } from './PopulationMap';
import { PopulationTrendChart } from './PopulationTrendChart';
import { AgeStructurePyramid } from './AgeStructurePyramid';
import { EventStatistics } from './EventStatistics';
import { DistrictComparison } from './DistrictComparison';

// Year range to single year mapping
const yearRangeMap: Record<string, string> = {
  '2025-2030': '2025',
  '2030-2035': '2030',
  '2035-2040': '2035',
  '2040-2045': '2040',
  '2045-2050': '2045',
};

// KPI data by year
const kpiData: Record<string, any> = {
  '2025': {
    population: '127,450人',
    populationTrend: 2.3,
    households: '52,180世帯',
    householdsTrend: -1.2,
    emptyHouses: '3,420件',
    emptyHousesTrend: 5.8,
  },
  '2030': {
    population: '119,200人',
    populationTrend: -1.5,
    households: '49,800世帯',
    householdsTrend: -2.1,
    emptyHouses: '4,120件',
    emptyHousesTrend: 7.2,
  },
  '2035': {
    population: '112,800人',
    populationTrend: -2.1,
    households: '47,500世帯',
    householdsTrend: -2.5,
    emptyHouses: '4,890件',
    emptyHousesTrend: 8.5,
  },
  '2040': {
    population: '105,900人',
    populationTrend: -2.8,
    households: '45,100世帯',
    householdsTrend: -2.8,
    emptyHouses: '5,720件',
    emptyHousesTrend: 9.8,
  },
  '2045': {
    population: '98,500人',
    populationTrend: -3.2,
    households: '42,300世帯',
    householdsTrend: -3.1,
    emptyHouses: '6,680件',
    emptyHousesTrend: 11.2,
  },
};

export function Dashboard() {
  const [selectedYearRange, setSelectedYearRange] = useState('2025-2030');
  const selectedYear = yearRangeMap[selectedYearRange];
  const currentKPI = kpiData[selectedYear];

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F9FAFB]">
      {/* Header */}
      <div className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
        <h2 className="text-gray-900">ダッシュボード</h2>
        <div className="flex items-center gap-3">
          <Select value={selectedYearRange} onValueChange={setSelectedYearRange}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2025-2030">2025-2030</SelectItem>
              <SelectItem value="2030-2035">2030-2035</SelectItem>
              <SelectItem value="2035-2040">2035-2040</SelectItem>
              <SelectItem value="2040-2045">2040-2045</SelectItem>
              <SelectItem value="2045-2050">2045-2050</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="text-gray-700 border-gray-300">
            <FileText className="w-4 h-4 mr-2" />
            レポート出力
          </Button>
          <Button variant="outline" size="icon" className="border-gray-300">
            <SettingsIcon className="w-4 h-4 text-gray-600" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto p-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <KPICard
            icon={Users}
            value={currentKPI.population}
            label="総人口"
            trend={currentKPI.populationTrend}
            iconBgColor="bg-blue-100"
          />
          <KPICard
            icon={Home}
            value={currentKPI.households}
            label="世帯数"
            trend={currentKPI.householdsTrend}
            iconBgColor="bg-green-100"
          />
          <KPICard
            icon={MapPin}
            value="8区域"
            label="配水区域"
            trend={0}
            iconBgColor="bg-purple-100"
          />
          <KPICard
            icon={HomeIcon}
            value={currentKPI.emptyHouses}
            label="空き家"
            trend={currentKPI.emptyHousesTrend}
            iconBgColor="bg-orange-100"
          />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-5 gap-6">
          {/* Left Column - 60% */}
          <div className="col-span-3 space-y-6">
            <PopulationMap selectedYear={selectedYear} />
            <PopulationTrendChart selectedYear={selectedYear} />
          </div>

          {/* Right Column - 40% */}
          <div className="col-span-2 space-y-6">
            <AgeStructurePyramid selectedYear={selectedYear} />
            <EventStatistics selectedYear={selectedYear} />
            <DistrictComparison selectedYear={selectedYear} />
          </div>
        </div>
      </div>
    </div>
  );
}
