'use client'

import { useState } from 'react';
import { ChevronDown, ChevronUp, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const logEntries = [
  { time: '2025-10-31 12:15:23', level: 'INFO', message: '2027年度統合処理開始' },
  { time: '2025-10-31 12:15:24', level: 'INFO', message: '死亡者除去: 1,245人を処理' },
  { time: '2025-10-31 12:15:26', level: 'INFO', message: '転出者除去: 2,130人を処理' },
  { time: '2025-10-31 12:15:28', level: 'INFO', message: '転入者追加: 1,890人を処理中...' },
  { time: '2025-10-31 12:15:29', level: 'WARNING', message: '建物ID未付与データ90件を検出' },
  { time: '2025-10-31 12:15:32', level: 'INFO', message: '転居者住所変更: 450件を更新' },
  { time: '2025-10-31 12:15:34', level: 'INFO', message: '出生者追加: 680人を処理' },
  { time: '2025-10-31 12:15:36', level: 'INFO', message: '建物単位集計実行中...' },
  { time: '2025-10-31 12:15:38', level: 'INFO', message: '品質チェック実行中...' },
  { time: '2025-10-31 12:15:39', level: 'INFO', message: '2027年度統合処理完了' },
];

export function IntegrationLog() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [logLevel, setLogLevel] = useState('all');

  const filteredLogs = logEntries.filter(
    (entry) => logLevel === 'all' || entry.level === logLevel
  );

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'INFO':
        return 'bg-blue-100 text-blue-700';
      case 'WARNING':
        return 'bg-yellow-100 text-yellow-700';
      case 'ERROR':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full px-6 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <h4 className="text-sm text-gray-900">処理ログ</h4>
          <Badge variant="secondary" className="text-xs">
            {filteredLogs.length}件
          </Badge>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-gray-200">
          {/* Filter and Export */}
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-600">ログレベル:</span>
              <Select value={logLevel} onValueChange={setLogLevel}>
                <SelectTrigger className="w-28 h-7 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">すべて</SelectItem>
                  <SelectItem value="INFO">INFO</SelectItem>
                  <SelectItem value="WARNING">WARNING</SelectItem>
                  <SelectItem value="ERROR">ERROR</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="sm" variant="outline">
              <Download className="w-3 h-3 mr-1" />
              エクスポート
            </Button>
          </div>

          {/* Log Entries */}
          <div className="max-h-64 overflow-auto">
            <div className="p-4 space-y-1 font-mono text-xs">
              {filteredLogs.map((entry, index) => (
                <div key={index} className="flex gap-2 py-0.5">
                  <span className="text-gray-500 flex-shrink-0">{entry.time}</span>
                  <Badge className={`${getLevelColor(entry.level)} flex-shrink-0 text-xs`}>
                    {entry.level}
                  </Badge>
                  <span className="text-gray-700">{entry.message}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
