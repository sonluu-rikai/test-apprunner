'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { year: 2025, population: 127450, households: 52180, vacancy: 3420 },
  { year: 2030, population: 119200, households: 49800, vacancy: 4120 },
  { year: 2035, population: 112800, households: 47500, vacancy: 4890 },
  { year: 2040, population: 105900, households: 45100, vacancy: 5720 },
  { year: 2045, population: 98500, households: 42300, vacancy: 6680 },
  { year: 2050, population: 92100, households: 39800, vacancy: 7540 },
];

interface PopulationTrendChartProps {
  selectedYear?: string;
}

export function PopulationTrendChart({ selectedYear = '2025' }: PopulationTrendChartProps) {
  const highlightYear = parseInt(selectedYear);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg text-gray-900 mb-4">人口推移グラフ</h3>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="year" 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis 
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <Legend 
            wrapperStyle={{ fontSize: '14px' }}
            iconType="line"
          />
          <Line 
            type="monotone" 
            dataKey="population" 
            stroke="#2563EB" 
            strokeWidth={2}
            name="総人口"
            dot={(props: any) => {
              const isHighlight = props.payload.year === highlightYear;
              return (
                <circle
                  key={`population-${props.payload.year}`}
                  cx={props.cx}
                  cy={props.cy}
                  r={isHighlight ? 6 : 4}
                  fill="#2563EB"
                  stroke={isHighlight ? "#fff" : "none"}
                  strokeWidth={isHighlight ? 2 : 0}
                />
              );
            }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="households" 
            stroke="#10B981" 
            strokeWidth={2}
            name="世帯数"
            dot={(props: any) => {
              const isHighlight = props.payload.year === highlightYear;
              return (
                <circle
                  key={`households-${props.payload.year}`}
                  cx={props.cx}
                  cy={props.cy}
                  r={isHighlight ? 6 : 4}
                  fill="#10B981"
                  stroke={isHighlight ? "#fff" : "none"}
                  strokeWidth={isHighlight ? 2 : 0}
                />
              );
            }}
            activeDot={{ r: 6 }}
          />
          <Line 
            type="monotone" 
            dataKey="vacancy" 
            stroke="#EF4444" 
            strokeWidth={2}
            strokeDasharray="5 5"
            name="空き家"
            dot={(props: any) => {
              const isHighlight = props.payload.year === highlightYear;
              return (
                <circle
                  key={`vacancy-${props.payload.year}`}
                  cx={props.cx}
                  cy={props.cy}
                  r={isHighlight ? 6 : 4}
                  fill="#EF4444"
                  stroke={isHighlight ? "#fff" : "none"}
                  strokeWidth={isHighlight ? 2 : 0}
                />
              );
            }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
