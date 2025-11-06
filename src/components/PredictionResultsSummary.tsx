'use client'

import { CheckCircle, Download, FileText, ArrowRight, AlertTriangle, Skull, LogOut, LogIn, Home, Baby } from 'lucide-react';
import { Button } from './ui/button';

const eventResults = [
  { event: '死亡', count: 12450, color: '#EF4444', icon: Skull },
  { event: '転出', count: 21300, color: '#F59E0B', icon: LogOut },
  { event: '転入', count: 18900, color: '#10B981', icon: LogIn },
  { event: '転居', count: 4500, color: '#2563EB', icon: Home },
  { event: '出生', count: 6800, color: '#8B5CF6', icon: Baby },
];

const consistencyReport = [
  { event: '死亡', macro: 12450, micro: 12389, error: -0.5, status: 'ok' },
  { event: '転出', macro: 21300, micro: 21456, error: 0.7, status: 'ok' },
  { event: '転入', macro: 18900, micro: 18812, error: -0.5, status: 'ok' },
  { event: '転居', macro: 4500, micro: 4523, error: 0.5, status: 'ok' },
  { event: '出生', macro: 6800, micro: 6734, error: -1.0, status: 'ok' },
];

export function PredictionResultsSummary() {
  return (
    <div className="space-y-6">
      {/* Success Message */}
      <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200 p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
        </div>
        <h2 className="text-2xl text-gray-900 mb-2">予測完了</h2>
        <p className="text-gray-600">
          2025年の全イベント予測が正常に完了しました
        </p>
      </div>

      {/* Result KPI Cards */}
      <div>
        <h3 className="text-lg text-gray-900 mb-4">予測結果サマリー</h3>
        <div className="grid grid-cols-5 gap-4">
          {eventResults.map((result) => {
            const IconComponent = result.icon;
            return (
              <div
                key={result.event}
                className="bg-white rounded-lg border-2 p-6 text-center hover:shadow-lg transition-shadow"
                style={{ borderColor: result.color }}
              >
                <div className="flex justify-center mb-3">
                  <IconComponent className="w-10 h-10" style={{ color: result.color }} />
                </div>
                <div className="text-sm text-gray-600 mb-2">{result.event}</div>
                <div className="text-2xl text-gray-900">{result.count.toLocaleString()}件</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Consistency Report */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg text-gray-900 mb-4">マクロ・ミクロ整合性レポート</h3>
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs text-gray-500">イベント</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">マクロ予測</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">ミクロ合計</th>
                <th className="px-4 py-3 text-right text-xs text-gray-500">誤差</th>
                <th className="px-4 py-3 text-center text-xs text-gray-500">判定</th>
              </tr>
            </thead>
            <tbody>
              {consistencyReport.map((row) => (
                <tr key={row.event} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-900">{row.event}</td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {row.macro.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-700">
                    {row.micro.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`${
                        Math.abs(row.error) <= 5 ? 'text-green-600' : 'text-yellow-600'
                      }`}
                    >
                      {row.error > 0 ? '+' : ''}
                      {row.error.toFixed(1)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    {row.status === 'ok' ? (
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

        <div className="mt-4 p-4 bg-green-50 rounded-lg flex items-start gap-2">
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-gray-700">
            すべてのイベントで誤差が±5%以内に収まっています。整合性検証に合格しました。
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-3 gap-3">
          <Button className="bg-[#2563EB] hover:bg-[#1d4ed8] text-white">
            <ArrowRight className="w-4 h-4 mr-2" />
            詳細結果を表示
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            予測結果をダウンロード
          </Button>
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            レポートを生成
          </Button>
        </div>
      </div>
    </div>
  );
}
