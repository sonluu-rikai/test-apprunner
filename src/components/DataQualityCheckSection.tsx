'use client'

import { useState } from 'react';
import { CheckCircle, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';

const qualityChecks = [
  {
    item: '人口総数の連続性',
    criterion: '増減±10%以内',
    result: '+2.3%',
    status: 'pass',
    details: '前年度比の変動が許容範囲内です',
  },
  {
    item: '世帯数の妥当性',
    criterion: '1世帯1人以上',
    result: '全て満たす',
    status: 'pass',
    details: 'すべての世帯で1人以上の構成員を確認',
  },
  {
    item: '建物IDの完全性',
    criterion: '100%付与',
    result: '99.8%',
    status: 'warning',
    details: '90件の建物IDが未付与。手動での確認が必要です',
  },
  {
    item: '空き家数の整合性',
    criterion: '転出≥空き家発生',
    result: '整合',
    status: 'pass',
    details: '転出件数と空き家発生数の関係が整合しています',
  },
];

export function DataQualityCheckSection() {
  const [isExpanded, setIsExpanded] = useState(true);

  const passCount = qualityChecks.filter((check) => check.status === 'pass').length;
  const warningCount = qualityChecks.filter((check) => check.status === 'warning').length;

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <h3 className="text-lg text-gray-900">データ品質チェック</h3>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-1 bg-green-100 rounded text-xs text-green-700">
              <CheckCircle className="w-3 h-3" />
              <span>{passCount}件合格</span>
            </div>
            {warningCount > 0 && (
              <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 rounded text-xs text-yellow-700">
                <AlertTriangle className="w-3 h-3" />
                <span>{warningCount}件警告</span>
              </div>
            )}
          </div>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-gray-200 p-6">
          <div className="overflow-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs text-gray-500">検証項目</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-500">基準</th>
                  <th className="px-4 py-3 text-left text-xs text-gray-500">結果</th>
                  <th className="px-4 py-3 text-center text-xs text-gray-500">判定</th>
                </tr>
              </thead>
              <tbody>
                {qualityChecks.map((check, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="px-4 py-3 text-gray-900">{check.item}</td>
                    <td className="px-4 py-3 text-gray-600">{check.criterion}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          check.status === 'pass' ? 'text-green-600' : 'text-yellow-600'
                        }
                      >
                        {check.result}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {check.status === 'pass' ? (
                        <CheckCircle className="w-5 h-5 text-green-600 inline" />
                      ) : (
                        <AlertTriangle className="w-5 h-5 text-yellow-600 inline" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Warning Details */}
          {warningCount > 0 && (
            <div className="mt-4 space-y-2">
              {qualityChecks
                .filter((check) => check.status === 'warning')
                .map((check, index) => (
                  <div
                    key={index}
                    className="p-4 bg-yellow-50 rounded-lg border border-yellow-200"
                  >
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-gray-900 mb-1">{check.item}</div>
                        <div className="text-xs text-gray-700">{check.details}</div>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
