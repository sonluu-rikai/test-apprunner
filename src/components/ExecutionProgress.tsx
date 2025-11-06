'use client'

import { useState, useEffect } from 'react';
import { Loader2, X } from 'lucide-react';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';

interface ExecutionProgressProps {
  onCancel?: () => void;
}

export function ExecutionProgress({ onCancel }: ExecutionProgressProps) {
  const [progress, setProgress] = useState(0);
  const [currentTask] = useState('文字列正規化中...');
  const [processed] = useState(35420);
  const total = 125430;

  const logs = [
    { time: '2025-10-31 10:23:15', message: '住所正規化開始' },
    { time: '2025-10-31 10:23:18', message: '15,230件処理完了' },
    { time: '2025-10-31 10:23:22', message: '丁目表記統一開始' },
    { time: '2025-10-31 10:23:25', message: '25,680件処理完了' },
    { time: '2025-10-31 10:23:28', message: '建物名分離処理開始' },
    { time: '2025-10-31 10:23:32', message: '35,420件処理完了' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-8">
      <div className="flex items-center justify-center mb-6">
        <Loader2 className="w-8 h-8 text-[#2563EB] animate-spin" />
      </div>

      <h3 className="text-xl text-gray-900 text-center mb-2">データ処理中</h3>
      <p className="text-gray-600 text-center mb-8">{currentTask}</p>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">進捗状況</span>
          <span className="text-sm text-gray-900">{progress}%</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Processing Status */}
      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="text-sm text-gray-600">
          {processed.toLocaleString()} / {total.toLocaleString()} 件処理済み
        </div>
      </div>

      {/* Processing Log */}
      <div className="mb-6">
        <h4 className="text-sm text-gray-700 mb-2">処理ログ</h4>
        <ScrollArea className="h-48 border border-gray-200 rounded-lg bg-gray-50">
          <div className="p-4 space-y-2">
            {logs.map((log, index) => (
              <div key={index} className="text-xs font-mono">
                <span className="text-gray-500">[{log.time}]</span>{' '}
                <span className="text-gray-700">{log.message}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Cancel Button */}
      <div className="flex justify-center">
        <Button
          variant="outline"
          onClick={onCancel}
          className="border-red-300 text-red-600 hover:bg-red-50"
        >
          <X className="w-4 h-4 mr-2" />
          キャンセル
        </Button>
      </div>
    </div>
  );
}
