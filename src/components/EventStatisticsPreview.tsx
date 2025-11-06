'use client'

import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const yearlyData = [
  { year: '2015', death: 1180, moveout: 2050, movein: 1820, relocation: 450, birth: 680 },
  { year: '2016', death: 1210, moveout: 2120, movein: 1890, relocation: 430, birth: 650 },
  { year: '2017', death: 1240, moveout: 2180, movein: 1930, relocation: 440, birth: 670 },
  { year: '2018', death: 1260, moveout: 2140, movein: 1880, relocation: 450, birth: 690 },
  { year: '2019', death: 1290, moveout: 2200, movein: 1950, relocation: 460, birth: 710 },
  { year: '2020', death: 1310, moveout: 2090, movein: 1820, relocation: 420, birth: 680 },
  { year: '2021', death: 1330, moveout: 2150, movein: 1900, relocation: 440, birth: 700 },
  { year: '2022', death: 1250, moveout: 2170, movein: 1920, relocation: 450, birth: 690 },
  { year: '2023', death: 1270, moveout: 2130, movein: 1890, relocation: 440, birth: 670 },
  { year: '2024', death: 1113, moveout: 1890, movein: 1680, relocation: 390, birth: 560 },
];

const ageGroupData = [
  { ageGroup: '0-14歳', death: 0.2, moveout: 8.5, movein: 9.2, relocation: 5.5, birth: 100 },
  { ageGroup: '15-64歳', death: 1.5, moveout: 15.3, movein: 14.8, relocation: 8.2, birth: 0 },
  { ageGroup: '65歳以上', death: 8.7, moveout: 5.2, movein: 3.8, relocation: 2.1, birth: 0 },
];

export function EventStatisticsPreview() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Yearly Trend */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">年次別イベント発生件数</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={yearlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="year" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Line type="monotone" dataKey="death" stroke="#EF4444" name="死亡" strokeWidth={2} />
            <Line type="monotone" dataKey="moveout" stroke="#F59E0B" name="転出" strokeWidth={2} />
            <Line type="monotone" dataKey="movein" stroke="#10B981" name="転入" strokeWidth={2} />
            <Line type="monotone" dataKey="relocation" stroke="#2563EB" name="転居" strokeWidth={2} />
            <Line type="monotone" dataKey="birth" stroke="#8B5CF6" name="出生" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Age Group Rate */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">年齢階級別発生率</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ageGroupData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="ageGroup" stroke="#6B7280" style={{ fontSize: '12px' }} />
            <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} label={{ value: '(%)', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="death" fill="#EF4444" name="死亡" />
            <Bar dataKey="moveout" fill="#F59E0B" name="転出" />
            <Bar dataKey="movein" fill="#10B981" name="転入" />
            <Bar dataKey="relocation" fill="#2563EB" name="転居" />
            <Bar dataKey="birth" fill="#8B5CF6" name="出生" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
