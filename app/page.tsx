'use client'

import { useState } from "react"
import { Sidebar } from "@/components/Sidebar"
import { Dashboard } from "@/components/Dashboard"
import { DataManagement } from "@/components/DataManagement"
import { DataPreprocessing } from "@/components/DataPreprocessing"
import { PredictionExecution } from "@/components/PredictionExecution"
import { SpatialAggregation } from "@/components/SpatialAggregation"

type Page =
  | "dashboard"
  | "data"
  | "preprocessing"
  | "prediction"
  | "spatial"
  | "settings"

export default function Home() {
  const [activePage, setActivePage] = useState<Page>("dashboard")

  const handlePageChange = (page: string) => {
    setActivePage(page as Page)
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />
      case "data":
        return <DataManagement />
      case "preprocessing":
        return <DataPreprocessing />
      case "prediction":
        return <PredictionExecution />
      case "spatial":
        return <SpatialAggregation />
      case "settings":
        return (
          <div className="flex-1 flex items-center justify-center bg-[#F9FAFB]">
            <div className="text-center">
              <h2 className="text-2xl text-gray-900 mb-2">設定</h2>
              <p className="text-gray-600">このページは実装予定です</p>
            </div>
          </div>
        )
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="bg-[#F9FAFB] h-screen overflow-hidden">
      {/* Sidebar fixed */}
      <Sidebar activePage={activePage} onPageChange={handlePageChange} />

      {/* Main content chừa chỗ cho sidebar */}
      <div className="ml-60 h-full overflow-auto">{renderPage()}</div>
    </div>
  )
}

