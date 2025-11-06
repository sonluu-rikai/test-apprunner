'use client'

import { useState } from 'react';
import { ChevronDown, ChevronUp, Filter } from 'lucide-react';
import { Badge } from './ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

const logEntries = [
  { time: '2025-10-31 11:45:23', level: 'INFO', message: '死亡予測：マクロモデル実行開始' },
  { time: '2025-10-31 11:45:25', level: 'INFO', message: '市区町村単位予測完了: 250人' },
  { time: '2025-10-31 11:45:28', level: 'INFO', message: 'ミクロモデル実行中... 35,420/125,430件' },
  { time: '2025-10-31 11:45:32', level: 'WARNING', message: '一部データで欠損値を検出。補完処理を実行' },
  { time: '2025-10-31 11:45:35', level: 'INFO', message: 'ミクロモデル実行中... 68,850/125,430件' },
  { time: '2025-10-31 11:45:38', level: 'INFO', message: 'ミクロモデル実行中... 95,120/125,430件' },
  { time: '2025-10-31 11:45:41', level: 'INFO', message: 'ミクロモデル完了: 12,389件の死亡を予測' },
  { time: '2025-10-31 11:45:42', level: 'INFO', message: 'マクロ・ミクロ整合性チェック実行中...' },
  { time: '2025-10-31 11:45:43', level: 'INFO', message: '整合性チェック完了: 誤差 -0.5%（許容範囲内）' },
  { time: '2025-10-31 11:45:44', level: 'INFO', message: '死亡予測完了' },
];

export function ExecutionLog() {
  const [isExpanded, setIsExpanded] = useState(true);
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
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <h3 className="text-lg text-gray-900">実行ログ</h3>
          <Badge variant="secondary">{filteredLogs.length}件</Badge>
        </div>
        {isExpanded ? (
          <ChevronUp className="w-5 h-5 text-gray-400" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-400" />
        )}
      </button>

      {isExpanded && (
        <div className="border-t border-gray-200">
          {/* Filter */}
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">ログレベル:</span>
              <Select value={logLevel} onValueChange={setLogLevel}>
                <SelectTrigger className="w-32 h-8">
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
          </div>

          {/* Log Entries */}
          <div className="max-h-80 overflow-auto">
            <div className="p-4 space-y-2 font-mono text-xs">
              {filteredLogs.map((entry, index) => (
                <div key={index} className="flex gap-3">
                  <span className="text-gray-500 flex-shrink-0">{entry.time}</span>
                  <Badge className={`${getLevelColor(entry.level)} flex-shrink-0`}>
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
