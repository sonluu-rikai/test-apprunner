'use client'

import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { SelectableButton } from "./ui/selectableButton";

const YEAR_LIST = ["2025", "2030", "2035", "2040", "2045"];

const data2025 = [
  { age: "0-14歳", male: -8500, female: 8200 },
  { age: "15-64歳", male: -42300, female: 40800 },
  { age: "65歳以上", male: -33200, female: 35100 },
];

const data2030 = [
  { age: "0-14歳", male: -7800, female: 7500 },
  { age: "15-64歳", male: -39200, female: 37900 },
  { age: "65歳以上", male: -36500, female: 38700 },
];

const data2035 = [
  { age: "0-14歳", male: -7300, female: 7000 },
  { age: "15-64歳", male: -36800, female: 35600 },
  { age: "65歳以上", male: -38200, female: 40500 },
];

const data2040 = [
  { age: "0-14歳", male: -6900, female: 6600 },
  { age: "15-64歳", male: -35100, female: 33900 },
  { age: "65歳以上", male: -39800, female: 42100 },
];

const data2045 = [
  { age: "0-14歳", male: -6500, female: 6200 },
  { age: "15-64歳", male: -33200, female: 32100 },
  { age: "65歳以上", male: -40500, female: 42800 },
];

const dataMap: Record<string, any[]> = {
  "2025": data2025,
  "2030": data2030,
  "2035": data2035,
  "2040": data2040,
  "2045": data2045,
};

interface AgeStructurePyramidProps {
  selectedYear?: string;
}

export function AgeStructurePyramid({
  selectedYear = "2025",
}: AgeStructurePyramidProps) {
  const [internalYear, setInternalYear] = useState(selectedYear);

  useEffect(() => {
    setInternalYear(selectedYear);
  }, [selectedYear]);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg text-gray-900">年齢構成</h3>
      </div>
      <div className="bg-gray-100 p-1 rounded-lg grid grid-cols-5 gap-1 mb-4">
        {YEAR_LIST.map((year) => (
          <SelectableButton
            key={year}
            active={internalYear === year}
            onClick={() => setInternalYear(year)}
            activeBgColor="white"
            activeTextColor="black"
            inactiveBgColor="transparent"
            inactiveTextColor="#717182"
          >
            {year}
          </SelectableButton>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart
          data={dataMap[internalYear]}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 30, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            stroke="#6b7280"
            style={{ fontSize: "12px" }}
            tickFormatter={(value) => Math.abs(value).toLocaleString()}
          />
          <YAxis
            type="category"
            dataKey="age"
            stroke="#6b7280"
            style={{ fontSize: "12px" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(value: any) => Math.abs(value).toLocaleString()}
          />
          <Bar dataKey="male" fill="#2563EB" name="男性" />
          <Bar dataKey="female" fill="#EC4899" name="女性" />
        </BarChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#2563EB] rounded"></div>
          <span className="text-sm text-gray-600">男性</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#EC4899] rounded"></div>
          <span className="text-sm text-gray-600">女性</span>
        </div>
      </div>
    </div>
  );
}
