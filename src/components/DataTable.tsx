'use client'

import { useState } from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  MoreVertical,
  Eye,
  Edit2,
  Download,
  Trash2
} from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

const dataTypeColors: Record<string, string> = {
  '住民基本台帳': 'bg-blue-100 text-blue-700',
  '水道使用量': 'bg-green-100 text-green-700',
  '水道メータ': 'bg-purple-100 text-purple-700',
  'GISデータ': 'bg-orange-100 text-orange-700',
  'PLATEAUデータ': 'bg-pink-100 text-pink-700',
};

const sampleData = [
  {
    id: 1,
    fileName: '2024年度_住民基本台帳_東京都.csv',
    dataType: '住民基本台帳',
    registeredAt: '2024-10-28 14:32',
    recordCount: 156789,
    fileSize: '12.4 MB',
    status: 'normal',
  },
  {
    id: 2,
    fileName: '水道使用量_2024Q3.csv',
    dataType: '水道使用量',
    registeredAt: '2024-10-27 09:15',
    recordCount: 89234,
    fileSize: '8.2 MB',
    status: 'validating',
  },
  {
    id: 3,
    fileName: 'メータ設置位置_渋谷区.shp',
    dataType: '水道メータ',
    registeredAt: '2024-10-26 16:45',
    recordCount: 45678,
    fileSize: '23.1 MB',
    status: 'normal',
  },
  {
    id: 4,
    fileName: '道路ネットワーク_23区.gpkg',
    dataType: 'GISデータ',
    registeredAt: '2024-10-25 11:20',
    recordCount: 234567,
    fileSize: '156.8 MB',
    status: 'error',
  },
  {
    id: 5,
    fileName: 'PLATEAU_建物3D_新宿区.gml',
    dataType: 'PLATEAUデータ',
    registeredAt: '2024-10-24 13:05',
    recordCount: 67890,
    fileSize: '89.3 MB',
    status: 'normal',
  },
];

const statusConfig = {
  normal: { icon: CheckCircle2, label: '正常', color: 'text-[#10B981]' },
  validating: { icon: AlertTriangle, label: '検証中', color: 'text-[#F59E0B]' },
  error: { icon: XCircle, label: 'エラーあり', color: 'text-[#EF4444]' },
};

interface DataTableProps {
  onRowSelect?: (id: number) => void;
  selectedId?: number | null;
}

export function DataTable({ onRowSelect, selectedId }: DataTableProps) {
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  const handleRowCheckbox = (id: number) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedRows.length === sampleData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(sampleData.map(row => row.id));
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-12 px-4 py-3">
                <Checkbox 
                  checked={selectedRows.length === sampleData.length}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">ファイル名</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">データ種別</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">登録日時</th>
              <th className="px-4 py-3 text-right text-xs text-gray-500">データ件数</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">ファイルサイズ</th>
              <th className="px-4 py-3 text-left text-xs text-gray-500">ステータス</th>
              <th className="w-12 px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {sampleData.map((row) => {
              const StatusIcon = statusConfig[row.status as keyof typeof statusConfig].icon;
              return (
                <tr 
                  key={row.id}
                  className={`border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer ${
                    selectedId === row.id ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => onRowSelect?.(row.id)}
                >
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <Checkbox 
                      checked={selectedRows.includes(row.id)}
                      onChange={() => handleRowCheckbox(row.id)}
                    />
                  </td>
                  <td className="px-4 py-3 text-gray-900">{row.fileName}</td>
                  <td className="px-4 py-3">
                    <Badge className={dataTypeColors[row.dataType]}>
                      {row.dataType}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{row.registeredAt}</td>
                  <td className="px-4 py-3 text-right text-gray-900">
                    {row.recordCount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{row.fileSize}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <StatusIcon className={`w-4 h-4 ${statusConfig[row.status as keyof typeof statusConfig].color}`} />
                      <span className={statusConfig[row.status as keyof typeof statusConfig].color}>
                        {statusConfig[row.status as keyof typeof statusConfig].label}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenu>
                      <DropdownMenuTrigger className="hover:bg-gray-200 rounded p-1 transition-colors">
                        <MoreVertical className="w-4 h-4 text-gray-600" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          プレビュー
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit2 className="w-4 h-4 mr-2" />
                          ファイル名変更
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          ダウンロード
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          削除
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      <div className="px-4 py-3 border-t border-gray-200 flex items-center justify-between">
        <div className="text-gray-600">1-10 of 245件</div>
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-gray-300 rounded text-gray-600 hover:bg-gray-50 transition-colors">
            前へ
          </button>
          <button className="px-3 py-1.5 bg-[#2563EB] text-white rounded hover:bg-[#1d4ed8] transition-colors">
            次へ
          </button>
        </div>
      </div>
    </div>
  );
}
