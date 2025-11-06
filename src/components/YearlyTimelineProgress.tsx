'use client'

import { CheckCircle, Loader2 } from 'lucide-react';

interface YearlyTimelineProgressProps {
  startYear: number;
  endYear: number;
  currentYear: number;
}

export function YearlyTimelineProgress({
  startYear,
  endYear,
  currentYear,
}: YearlyTimelineProgressProps) {
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i
  );

  const getYearStatus = (year: number) => {
    if (year < currentYear) return 'completed';
    if (year === currentYear) return 'processing';
    return 'pending';
  };

  // Show only select years for display
  const displayYears = years.filter(
    (year) =>
      year === startYear ||
      year === endYear ||
      year === currentYear ||
      year === currentYear - 1 ||
      year === currentYear + 1 ||
      (year - startYear) % 5 === 0
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg text-gray-900 mb-4">年次ループ処理</h3>

      {/* Timeline */}
      <div className="relative mb-6">
        <div className="flex items-center justify-between">
          {displayYears.map((year, index) => {
            const status = getYearStatus(year);
            const showConnector = index < displayYears.length - 1;

            return (
              <div key={year} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  {/* Year Node */}
                  <div
                    className={`relative flex items-center justify-center rounded-full transition-all ${
                      status === 'processing'
                        ? 'w-16 h-16 bg-blue-500 text-white shadow-lg scale-110'
                        : status === 'completed'
                        ? 'w-12 h-12 bg-green-500 text-white'
                        : 'w-12 h-12 bg-gray-200 text-gray-500'
                    }`}
                  >
                    {status === 'processing' ? (
                      <Loader2 className="w-8 h-8 animate-spin" />
                    ) : status === 'completed' ? (
                      <CheckCircle className="w-6 h-6" />
                    ) : (
                      <span className="text-sm">{year}</span>
                    )}
                  </div>

                  {/* Year Label */}
                  <div
                    className={`mt-2 text-sm ${
                      status === 'processing'
                        ? 'text-blue-600'
                        : status === 'completed'
                        ? 'text-green-600'
                        : 'text-gray-500'
                    }`}
                  >
                    {year}年
                  </div>
                </div>

                {/* Connector Line */}
                {showConnector && (
                  <div className="flex-1 h-1 mx-2 relative">
                    <div
                      className={`absolute inset-0 ${
                        status === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    ></div>
                    {index < displayYears.length - 2 &&
                      displayYears[index + 1] - year > 1 && (
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs text-gray-400">
                          ...
                        </div>
                      )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Message */}
      <div className="p-4 bg-blue-50 rounded-lg">
        <div className="text-sm text-gray-900">
          {currentYear}年度処理中... 5イベント完了、統合処理実行中
        </div>
        <div className="text-xs text-gray-600 mt-1">
          処理済み: {currentYear - startYear} / {endYear - startYear} 年次
        </div>
      </div>
    </div>
  );
}
