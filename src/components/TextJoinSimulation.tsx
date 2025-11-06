'use client'

import { CheckCircle, AlertCircle, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

const matchingExamples = [
  {
    baseAddress: '愛知県豊田市若草町1-2-3',
    joinAddress: '愛知県豊田市若草町1-2-3',
    method: '完全一致',
    score: 1.0,
    status: 'perfect',
  },
  {
    baseAddress: '愛知県豊田市緑ヶ丘2-4-5',
    joinAddress: '愛知県豊田市緑ヶ丘２－４－５',
    method: '完全一致',
    score: 1.0,
    status: 'perfect',
  },
  {
    baseAddress: '愛知県豊田市栄町3-6-7',
    joinAddress: '愛知県豊田市栄町三丁目6-7',
    method: '部分一致',
    score: 0.87,
    status: 'partial',
  },
  {
    baseAddress: '愛知県豊田市本町4-8-9',
    joinAddress: '愛知県豊田市本町4-8',
    method: '部分一致',
    score: 0.82,
    status: 'partial',
  },
  {
    baseAddress: '愛知県豊田市花園5-10-11',
    joinAddress: '愛知県豊田市花園5-10-11',
    method: '建物ID',
    score: 1.0,
    status: 'perfect',
  },
  {
    baseAddress: '愛知県豊田市中央6-12-13',
    joinAddress: '愛知県豊田市中央6丁目12番13号',
    method: '部分一致',
    score: 0.91,
    status: 'partial',
  },
  {
    baseAddress: '愛知県豊田市東町7-14-15',
    joinAddress: '愛知県豊田市東町7-14-15',
    method: '完全一致',
    score: 1.0,
    status: 'perfect',
  },
  {
    baseAddress: '愛知県豊田市西町8-16-17',
    joinAddress: '-',
    method: '-',
    score: 0.0,
    status: 'failed',
  },
  {
    baseAddress: '愛知県豊田市南町9-18-19',
    joinAddress: '愛知県豊田市南町9-18-19',
    method: '完全一致',
    score: 1.0,
    status: 'perfect',
  },
  {
    baseAddress: '愛知県豊田市北町10-20-21',
    joinAddress: '愛知県豊田市北町十丁目20-21',
    method: '部分一致',
    score: 0.88,
    status: 'partial',
  },
];

export function TextJoinSimulation() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'perfect':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'partial':
        return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getRowClass = (status: string) => {
    switch (status) {
      case 'perfect':
        return 'bg-green-50 hover:bg-green-100';
      case 'partial':
        return 'bg-yellow-50 hover:bg-yellow-100';
      case 'failed':
        return 'bg-red-50 hover:bg-red-100';
      default:
        return 'hover:bg-gray-50';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg text-gray-900">マッチング例プレビュー</h3>
        <p className="text-sm text-gray-600 mt-1">
          設定したパラメータでのマッチング結果をプレビューします（サンプル10件）
        </p>
      </div>

      {/* Legend */}
      <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-200 rounded"></div>
            <span className="text-gray-700">完全一致</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-200 rounded"></div>
            <span className="text-gray-700">部分一致</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-200 rounded"></div>
            <span className="text-gray-700">未一致</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs text-gray-500">基準データ住所</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">結合データ住所</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">マッチング方法</th>
              <th className="px-4 py-3 text-right text-xs text-gray-500">類似度スコア</th>
              <th className="px-4 py-3 text-center text-xs text-gray-500">判定</th>
            </tr>
          </thead>
          <tbody>
            {matchingExamples.map((example, index) => (
              <tr
                key={index}
                className={`border-b border-gray-100 transition-colors ${getRowClass(example.status)}`}
              >
                <td className="px-4 py-3 text-gray-900">{example.baseAddress}</td>
                <td className="px-4 py-3 text-gray-700">{example.joinAddress}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex px-2 py-1 rounded text-xs ${
                      example.status === 'perfect'
                        ? 'bg-green-100 text-green-700'
                        : example.status === 'partial'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {example.method}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span
                    className={
                      example.score >= 0.9
                        ? 'text-green-600'
                        : example.score >= 0.8
                        ? 'text-yellow-600'
                        : 'text-red-600'
                    }
                  >
                    {example.score > 0 ? example.score.toFixed(2) : '-'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">{getStatusIcon(example.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
        <div className="text-sm text-gray-600">10件中 1-10件を表示</div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" disabled>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="outline" className="bg-[#2563EB] text-white border-[#2563EB]">
            1
          </Button>
          <Button size="sm" variant="outline" disabled>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
