'use client'

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface DistrictComparisonProps {
  selectedYear?: string;
}

const dataByYearAndMetric: Record<string, Record<string, any[]>> = {
  '2025': {
    population: [
      { district: '配水区1', value: 18500 },
      { district: '配水区2', value: 16200 },
      { district: '配水区3', value: 15800 },
      { district: '配水区4', value: 14500 },
      { district: '配水区5', value: 13200 },
      { district: '配水区6', value: 12800 },
      { district: '配水区7', value: 11900 },
      { district: '配水区8', value: 10500 },
    ],
    demand: [
      { district: '配水区1', value: 8500 },
      { district: '配水区2', value: 7400 },
      { district: '配水区3', value: 7200 },
      { district: '配水区4', value: 6600 },
      { district: '配水区5', value: 6000 },
      { district: '配水区6', value: 5800 },
      { district: '配水区7', value: 5400 },
      { district: '配水区8', value: 4800 },
    ],
    supply: [
      { district: '配水区1', value: 8900 },
      { district: '配水区2', value: 7700 },
      { district: '配水区3', value: 7500 },
      { district: '配水区4', value: 6900 },
      { district: '配水区5', value: 6300 },
      { district: '配水区6', value: 6100 },
      { district: '配水区7', value: 5700 },
      { district: '配水区8', value: 5000 },
    ],
  },
  '2030': {
    population: [
      { district: '配水区1', value: 17300 },
      { district: '配水区2', value: 15100 },
      { district: '配水区3', value: 14700 },
      { district: '配水区4', value: 13500 },
      { district: '配水区5', value: 12300 },
      { district: '配水区6', value: 11900 },
      { district: '配水区7', value: 11100 },
      { district: '配水区8', value: 9800 },
    ],
    demand: [
      { district: '配水区1', value: 7900 },
      { district: '配水区2', value: 6900 },
      { district: '配水区3', value: 6700 },
      { district: '配水区4', value: 6200 },
      { district: '配水区5', value: 5600 },
      { district: '配水区6', value: 5400 },
      { district: '配水区7', value: 5000 },
      { district: '配水区8', value: 4500 },
    ],
    supply: [
      { district: '配水区1', value: 8300 },
      { district: '配水区2', value: 7200 },
      { district: '配水区3', value: 7000 },
      { district: '配水区4', value: 6500 },
      { district: '配水区5', value: 5900 },
      { district: '配水区6', value: 5700 },
      { district: '配水区7', value: 5300 },
      { district: '配水区8', value: 4700 },
    ],
  },
  '2035': {
    population: [
      { district: '配水区1', value: 16300 },
      { district: '配水区2', value: 14200 },
      { district: '配水区3', value: 13900 },
      { district: '配水区4', value: 12700 },
      { district: '配水区5', value: 11600 },
      { district: '配水区6', value: 11200 },
      { district: '配水区7', value: 10500 },
      { district: '配水区8', value: 9200 },
    ],
    demand: [
      { district: '配水区1', value: 7400 },
      { district: '配水区2', value: 6500 },
      { district: '配水区3', value: 6300 },
      { district: '配水区4', value: 5800 },
      { district: '配水区5', value: 5300 },
      { district: '配水区6', value: 5100 },
      { district: '配水区7', value: 4800 },
      { district: '配水区8', value: 4200 },
    ],
    supply: [
      { district: '配水区1', value: 7800 },
      { district: '配水区2', value: 6800 },
      { district: '配水区3', value: 6600 },
      { district: '配水区4', value: 6100 },
      { district: '配水区5', value: 5600 },
      { district: '配水区6', value: 5400 },
      { district: '配水区7', value: 5100 },
      { district: '配水区8', value: 4400 },
    ],
  },
  '2040': {
    population: [
      { district: '配水区1', value: 15300 },
      { district: '配水区2', value: 13400 },
      { district: '配水区3', value: 13100 },
      { district: '配水区4', value: 11900 },
      { district: '配水区5', value: 10900 },
      { district: '配水区6', value: 10500 },
      { district: '配水区7', value: 9800 },
      { district: '配水区8', value: 8600 },
    ],
    demand: [
      { district: '配水区1', value: 6900 },
      { district: '配水区2', value: 6100 },
      { district: '配水区3', value: 5900 },
      { district: '配水区4', value: 5400 },
      { district: '配水区5', value: 4900 },
      { district: '配水区6', value: 4700 },
      { district: '配水区7', value: 4400 },
      { district: '配水区8', value: 3900 },
    ],
    supply: [
      { district: '配水区1', value: 7300 },
      { district: '配水区2', value: 6400 },
      { district: '配水区3', value: 6200 },
      { district: '配水区4', value: 5700 },
      { district: '配水区5', value: 5200 },
      { district: '配水区6', value: 5000 },
      { district: '配水区7', value: 4700 },
      { district: '配水区8', value: 4100 },
    ],
  },
  '2045': {
    population: [
      { district: '配水区1', value: 14400 },
      { district: '配水区2', value: 12600 },
      { district: '配水区3', value: 12300 },
      { district: '配水区4', value: 11200 },
      { district: '配水区5', value: 10200 },
      { district: '配水区6', value: 9900 },
      { district: '配水区7', value: 9200 },
      { district: '配水区8', value: 8100 },
    ],
    demand: [
      { district: '配水区1', value: 6500 },
      { district: '配水区2', value: 5700 },
      { district: '配水区3', value: 5600 },
      { district: '配水区4', value: 5100 },
      { district: '配水区5', value: 4600 },
      { district: '配水区6', value: 4500 },
      { district: '配水区7', value: 4200 },
      { district: '配水区8', value: 3700 },
    ],
    supply: [
      { district: '配水区1', value: 6900 },
      { district: '配水区2', value: 6000 },
      { district: '配水区3', value: 5900 },
      { district: '配水区4', value: 5400 },
      { district: '配水区5', value: 4900 },
      { district: '配水区6', value: 4800 },
      { district: '配水区7', value: 4500 },
      { district: '配水区8', value: 3900 },
    ],
  },
};

export function DistrictComparison({ selectedYear = '2025' }: DistrictComparisonProps) {
  const [metric, setMetric] = useState('population');
  const dataMap = dataByYearAndMetric[selectedYear] || dataByYearAndMetric['2025'];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg text-gray-900">配水区域別比較</h3>
      </div>

      <div className="mb-4">
        <Select value={metric} onValueChange={setMetric}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="population">人口</SelectItem>
            <SelectItem value="demand">需要量</SelectItem>
            <SelectItem value="supply">配水量</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart 
          data={dataMap[metric]}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            type="number" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            type="category" 
            dataKey="district" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            width={60}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
            formatter={(value: any) => value.toLocaleString()}
          />
          <Bar 
            dataKey="value" 
            fill="#2563EB" 
            radius={[0, 4, 4, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
