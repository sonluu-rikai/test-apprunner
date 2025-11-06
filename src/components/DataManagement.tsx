'use client'

import { useState } from "react";
import {
  Upload,
  Download,
  Trash2,
  Edit,
  Eye,
  Database,
  FileText,
  Calendar,
  HardDrive,
  Search,
  Filter,
  MoreVertical,
  Plus,
  FolderOpen,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { SelectableButton } from "./ui/selectableButton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { UploadModal } from "./UploadModal";

interface Dataset {
  id: string;
  name: string;
  type: "population" | "water" | "gis" | "plateau";
  format: string;
  size: string;
  records: number;
  uploadDate: string;
  lastModified: string;
  status: "normal" | "validating" | "error";
  description: string;
}

const mockDatasets: Dataset[] = [
  {
    id: "DS001",
    name: "住民基本台帳_2025年版",
    type: "population",
    format: "CSV",
    size: "45.2 MB",
    records: 125840,
    uploadDate: "2025-01-15",
    lastModified: "2025-01-15",
    status: "normal",
    description: "令和7年1月1日時点の住民基本台帳データ",
  },
  {
    id: "DS002",
    name: "水道使用量_2024年度",
    type: "water",
    format: "CSV",
    size: "28.6 MB",
    records: 89420,
    uploadDate: "2025-01-10",
    lastModified: "2025-01-12",
    status: "normal",
    description: "2024年度の月次水道使用量データ",
  },
  {
    id: "DS003",
    name: "配水区域ポリゴンデータ",
    type: "gis",
    format: "GeoJSON",
    size: "12.8 MB",
    records: 45,
    uploadDate: "2024-12-20",
    lastModified: "2025-01-05",
    status: "normal",
    description: "配水区域の境界ポリゴンデータ（EPSG:4326）",
  },
  {
    id: "DS004",
    name: "PLATEAU_3D建物モデル",
    type: "plateau",
    format: "CityGML",
    size: "156.4 MB",
    records: 8920,
    uploadDate: "2024-11-30",
    lastModified: "2024-11-30",
    status: "normal",
    description: "PLATEAU都市3Dモデル（LOD2）",
  },
  {
    id: "DS005",
    name: "人口統計_2020年国勢調査",
    type: "population",
    format: "CSV",
    size: "18.3 MB",
    records: 52340,
    uploadDate: "2024-10-15",
    lastModified: "2024-10-15",
    status: "error",
    description: "2020年国勢調査による人口統計データ",
  },
  {
    id: "DS006",
    name: "配水管網データ",
    type: "gis",
    format: "Shapefile",
    size: "34.7 MB",
    records: 1250,
    uploadDate: "2024-12-01",
    lastModified: "2024-12-15",
    status: "normal",
    description: "本管・枝管を含む配水管網の空間データ",
  },
  {
    id: "DS007",
    name: "将来人口推計_処理中",
    type: "population",
    format: "CSV",
    size: "0 MB",
    records: 0,
    uploadDate: "2025-01-20",
    lastModified: "2025-01-20",
    status: "validating",
    description: "2025-2050年の将来人口推計（処理中）",
  },
];

const dataTypeConfig = {
  population: {
    label: "住民基本台帳",
    color: "bg-blue-100 text-blue-700",
    icon: Database,
  },
  water: {
    label: "水道使用量",
    color: "bg-cyan-100 text-cyan-700",
    icon: Database,
  },
  gis: {
    label: "GISデータ",
    color: "bg-green-100 text-green-700",
    icon: FolderOpen,
  },
  plateau: {
    label: "PLATEAUデータ",
    color: "bg-purple-100 text-purple-700",
    icon: Database,
  },
};

const statusConfig = {
  normal: { label: "正常", color: "text-green-600", icon: CheckCircle },
  validating: {
    label: "検証中",
    color: "text-yellow-600",
    icon: AlertTriangle,
  },
  error: { label: "エラーあり", color: "text-red-600", icon: AlertCircle },
};

export function DataManagement() {
  const [datasets] = useState<Dataset[]>(mockDatasets);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const filteredDatasets = datasets.filter((dataset) => {
    const matchesSearch =
      dataset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dataset.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || dataset.type === filterType;
    const matchesStatus =
      filterStatus === "all" || dataset.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const stats = {
    total: datasets.length,
    active: datasets.filter((d) => d.status === "normal").length,
    totalSize: datasets
      .reduce((sum, d) => sum + parseFloat(d.size), 0)
      .toFixed(1),
    totalRecords: datasets.reduce((sum, d) => sum + d.records, 0),
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F9FAFB]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl text-gray-900 mb-1">データ管理</h3>
            <p className="text-sm text-gray-600">
              データセットの登録、管理、メタデータ編集を行います
            </p>
          </div>
          <SelectableButton
            active
            onClick={() => setIsUploadModalOpen(true)}
            icon={<Plus className="w-4 h-4" />}
            className="!w-[233px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium shadow-sm border border-gray-300 hover:bg-gray-100"
            activeBgColor="#2563EB"
            activeTextColor="#fff"
            inactiveBgColor="#2563EB"
            inactiveTextColor="#fff"
          >
            新規データセット登録
          </SelectableButton>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-blue-600 mb-1">
                  総データセット数
                </div>
                <div className="text-2xl text-blue-900">{stats.total}</div>
              </div>
              <Database className="w-8 h-8 text-blue-600 opacity-50" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-green-600 mb-1">アクティブ</div>
                <div className="text-2xl text-green-900">{stats.active}</div>
              </div>
              <FileText className="w-8 h-8 text-green-600 opacity-50" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-purple-600 mb-1">総容量</div>
                <div className="text-2xl text-purple-900">
                  {stats.totalSize} MB
                </div>
              </div>
              <HardDrive className="w-8 h-8 text-purple-600 opacity-50" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-orange-600 mb-1">総レコード数</div>
                <div className="text-2xl text-orange-900">
                  {stats.totalRecords.toLocaleString()}
                </div>
              </div>
              <FileText className="w-8 h-8 text-orange-600 opacity-50" />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="データセット名、説明で検索..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="データ種別" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">すべての種別</SelectItem>
                <SelectItem value="population">住民基本台帳</SelectItem>
                <SelectItem value="water">水道使用量</SelectItem>
                <SelectItem value="gis">GISデータ</SelectItem>
                <SelectItem value="plateau">PLATEAUデータ</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="ステータス" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">すべてのステータス</SelectItem>
                <SelectItem value="normal">正常</SelectItem>
                <SelectItem value="validating">検証中</SelectItem>
                <SelectItem value="error">エラーあり</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Dataset List */}
      <div className="flex-1 overflow-auto px-8 py-6">
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs text-gray-500">
                  データセット名
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">
                  種別
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">
                  形式
                </th>
                <th className="px-6 py-3 text-right text-xs text-gray-500">
                  レコード数
                </th>
                <th className="px-6 py-3 text-right text-xs text-gray-500">
                  容量
                </th>
                <th className="px-6 py-3 text-left text-xs text-gray-500">
                  最終更新日
                </th>
                <th className="px-6 py-3 text-center text-xs text-gray-500">
                  ステータス
                </th>
                <th className="px-6 py-3 text-center text-xs text-gray-500">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredDatasets.map((dataset) => {
                const typeConfig = dataTypeConfig[dataset.type];
                const TypeIcon = typeConfig.icon;
                return (
                  <tr key={dataset.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${typeConfig.color}`}>
                          <TypeIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-900 mb-1">
                            {dataset.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {dataset.description}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">
                            ID: {dataset.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={typeConfig.color}>
                        {typeConfig.label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700">
                        {dataset.format}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm text-gray-900">
                        {dataset.records.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm text-gray-700">
                        {dataset.size}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-3 h-3" />
                        {dataset.lastModified}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {(() => {
                          const StatusIcon = statusConfig[dataset.status].icon;
                          return (
                            <>
                              <StatusIcon
                                className={`w-4 h-4 ${
                                  statusConfig[dataset.status].color
                                }`}
                              />
                              <span
                                className={`text-sm ${
                                  statusConfig[dataset.status].color
                                }`}
                              >
                                {statusConfig[dataset.status].label}
                              </span>
                            </>
                          );
                        })()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 w-8 p-0"
                            >
                              <MoreVertical className="w-4 h-4 text-gray-600" />
                            </Button>
                          </DropdownMenuTrigger>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredDatasets.length === 0 && (
            <div className="py-12 text-center">
              <Database className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">
                条件に一致するデータセットが見つかりません
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Upload Modal */}
      <UploadModal
        open={isUploadModalOpen}
        onOpenChange={setIsUploadModalOpen}
      />
    </div>
  );
}
