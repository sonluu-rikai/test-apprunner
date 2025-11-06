'use client'

import { Download, FileText } from 'lucide-react';
import { Button } from './ui/button';

const datasetSummary = [
  { event: '死亡', train: 8715, valid: 1869, test: 1869, total: 12453, color: '#EF4444', file: 'death_dataset.csv' },
  { event: '転出', train: 14910, valid: 3195, test: 3195, total: 21300, color: '#F59E0B', file: 'moveout_dataset.csv' },
  { event: '転入', train: 13230, valid: 2835, test: 2835, total: 18900, color: '#10B981', file: 'movein_dataset.csv' },
  { event: '転居', train: 3150, valid: 675, test: 675, total: 4500, color: '#2563EB', file: 'relocation_dataset.csv' },
  { event: '出生', train: 4760, valid: 1020, test: 1020, total: 6800, color: '#8B5CF6', file: 'birth_dataset.csv' },
];

export function GenerationResults() {
  return (
    <div className="space-y-6">
      {/* Dataset Summary Table */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">生成データセット概要</h3>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-gray-500">イベント種別</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">学習</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">検証</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">テスト</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">合計</th>
              </tr>
            </thead>
            <tbody>
              {datasetSummary.map((row) => (
                <tr key={row.event} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded"
                        style={{ backgroundColor: row.color }}
                      ></div>
                      <span className="text-gray-900">{row.event}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {row.train.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {row.valid.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {row.test.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900">
                    {row.total.toLocaleString()}
                  </td>
                </tr>
              ))}
              <tr className="bg-gray-50">
                <td className="px-4 py-3 text-gray-900">合計</td>
                <td className="px-4 py-3 text-right text-gray-900">
                  {datasetSummary.reduce((sum, row) => sum + row.train, 0).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right text-gray-900">
                  {datasetSummary.reduce((sum, row) => sum + row.valid, 0).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right text-gray-900">
                  {datasetSummary.reduce((sum, row) => sum + row.test, 0).toLocaleString()}
                </td>
                <td className="px-4 py-3 text-right text-gray-900">
                  {datasetSummary.reduce((sum, row) => sum + row.total, 0).toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Feature Definition Document */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-gray-600" />
            <div>
              <div className="text-gray-900">特徴量定義書</div>
              <div className="text-sm text-gray-500">feature_definitions.pdf</div>
            </div>
          </div>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            ダウンロード
          </Button>
        </div>
      </div>

      {/* Dataset Downloads */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">データセットダウンロード</h3>
        <div className="space-y-3 mb-4">
          {datasetSummary.map((dataset) => (
            <div
              key={dataset.event}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: dataset.color }}
                ></div>
                <div>
                  <div className="text-gray-900">{dataset.file}</div>
                  <div className="text-xs text-gray-500">
                    {dataset.total.toLocaleString()}件
                  </div>
                </div>
              </div>
              <Button size="sm" variant="outline">
                <Download className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
        <Button className="w-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white">
          <Download className="w-4 h-4 mr-2" />
          すべてまとめてダウンロード
        </Button>
      </div>
    </div>
  );
}
