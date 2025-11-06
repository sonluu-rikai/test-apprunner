'use client'

import {
  LayoutDashboard,
  Database,
  FileText,
  Play,
  MapPin,
  Settings,
  User,
} from "lucide-react";
import { SelectableButton } from "./ui/selectableButton"; 

const navItems = [
  { icon: LayoutDashboard, label: "ダッシュボード", id: "dashboard" },
  { icon: Database, label: "データ管理", id: "data" },
  { icon: FileText, label: "データ前処理", id: "preprocessing" },
  { icon: Play, label: "予測実行", id: "prediction" },
  { icon: MapPin, label: "空間集計", id: "spatial" },
  { icon: Settings, label: "設定", id: "settings" },
];

interface SidebarProps {
  activePage?: string;
  onPageChange?: (page: string) => void;
}

export function Sidebar({ activePage = "dashboard", onPageChange }: SidebarProps) {
  return (
    <div className="w-60 bg-white border-r border-gray-200 flex flex-col h-screen fixed left-0 top-0 z-30">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-gray-200">
        <div className="flex items-center gap-2 text-[#2563EB]">
          <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl tracking-tight">MiraiE</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <SelectableButton
              key={item.id}
              active={item.id === activePage}
              onClick={() => onPageChange?.(item.id)}
              icon={<Icon className="w-5 h-5" />}
            >
              {item.label}
            </SelectableButton>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-600" />
          </div>
          <div className="flex-1">
            <div className="text-gray-900 truncate">管理者</div>
            <div className="text-xs text-gray-500 truncate">admin@miraie.jp</div>
          </div>
        </div>
      </div>
    </div>
  );
}
