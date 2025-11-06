'use client'

import { useState } from 'react';
import { Upload, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Button } from './ui/button';

interface UploadModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UploadModal({ open, onOpenChange }: UploadModalProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dataType, setDataType] = useState('');
  const [encoding, setEncoding] = useState('utf-8');

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    // Upload logic here
    console.log('Uploading:', { selectedFile, dataType, encoding });
    onOpenChange(false);
    setSelectedFile(null);
    setDataType('');
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>データアップロード</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Drag & Drop Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              border-2 border-dashed rounded-lg p-12 text-center transition-colors
              ${isDragging 
                ? 'border-[#2563EB] bg-blue-50' 
                : 'border-gray-300 bg-gray-50'
              }
            `}
          >
            <Upload className={`w-12 h-12 mx-auto mb-4 ${
              isDragging ? 'text-[#2563EB]' : 'text-gray-400'
            }`} />
            
            {selectedFile ? (
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-900">{selectedFile.name}</span>
                  <button
                    onClick={() => setSelectedFile(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="text-gray-500">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </div>
              </div>
            ) : (
              <>
                <div className="text-gray-700 mb-2">
                  ファイルを選択またはドラッグ&ドロップ
                </div>
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  onChange={handleFileSelect}
                  accept=".csv,.shp,.gpkg,.gml"
                />
                <label
                  htmlFor="file-upload"
                  className="inline-block px-4 py-2 bg-white border border-gray-300 rounded text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  ファイルを選択
                </label>
              </>
            )}
          </div>

          {/* File Info */}
          <div className="text-xs text-gray-500 space-y-1">
            <div>対応形式：CSV, Shapefile, GeoPackage, GML</div>
            <div>最大ファイルサイズ：500MB</div>
          </div>

          {/* Data Type Selection */}
          <div className="space-y-2">
            <label className="text-gray-700">データ種別</label>
            <Select value={dataType} onValueChange={setDataType}>
              <SelectTrigger>
                <SelectValue placeholder="データ種別を選択してください" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="resident">住民基本台帳</SelectItem>
                <SelectItem value="water-usage">水道使用量</SelectItem>
                <SelectItem value="water-meter">水道メータ</SelectItem>
                <SelectItem value="water-valve">水道栓</SelectItem>
                <SelectItem value="gis">GISデータ</SelectItem>
                <SelectItem value="plateau">PLATEAUデータ</SelectItem>  
              </SelectContent>
            </Select>
          </div>

          {/* Encoding Selection */}
          <div className="space-y-2">
            <label className="text-gray-700">文字エンコーディング</label>
            <Select value={encoding} onValueChange={setEncoding}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utf-8">UTF-8</SelectItem>
                <SelectItem value="shift-jis">Shift-JIS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              キャンセル
            </Button>
            <Button
              onClick={handleUpload}
              disabled={!selectedFile || !dataType}
              className="bg-[#2563EB] hover:bg-[#1d4ed8]"
            >
              アップロード
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
