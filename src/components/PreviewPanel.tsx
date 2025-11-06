"use client";

import { useState } from "react";
import { SelectableButton } from "./ui/selectableButton";

interface BaseRow {
  id: number;
  name: string;
  address: string;
  age: string;
}

interface AfterRow extends BaseRow {
  changed: string[];
}

const beforeData: BaseRow[] = [
  { id: 1, name: "山田　太郎", address: "東京都渋谷区１−２−３", age: "35" },
  { id: 2, name: "佐藤花子", address: "東京都渋谷区1-2-3", age: "28" },
  { id: 3, name: "田中　一郎", address: "東京都渋谷区一丁目２番３号", age: "42" },
  { id: 4, name: "鈴木美咲", address: "東京都渋谷区1丁目2-3", age: "" },
  { id: 5, name: "高橋　健太", address: "東京都　渋谷区　1-2-3", age: "31" },
];

const afterData: AfterRow[] = [
  { id: 1, name: "山田太郎", address: "東京都渋谷区1丁目2番3号", age: "35", changed: ["name", "address"] },
  { id: 2, name: "佐藤花子", address: "東京都渋谷区1丁目2番3号", age: "28", changed: ["address"] },
  { id: 3, name: "田中一郎", address: "東京都渋谷区1丁目2番3号", age: "42", changed: ["name"] },
  { id: 4, name: "鈴木美咲", address: "東京都渋谷区1丁目2番3号", age: "30", changed: ["address", "age"] },
  { id: 5, name: "高橋健太", address: "東京都渋谷区1丁目2番3号", age: "31", changed: ["name", "address"] },
];

export function PreviewPanel() {
  const [activeTab, setActiveTab] = useState<"before" | "after">("before");

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-6">
      <h3 className="text-lg text-gray-900 mb-4">クレンジング前後比較</h3>
      <div className="flex gap-2 mb-4">
        <SelectableButton
          active={activeTab === "before"}
          onClick={() => setActiveTab("before")}
          activeBgColor="white"
          activeTextColor="black"
          inactiveBgColor="transparent"
          inactiveTextColor="#717182"
        >
          処理前
        </SelectableButton>
        <SelectableButton
          active={activeTab === "after"}
          onClick={() => setActiveTab("after")}
          activeBgColor="white"
          activeTextColor="black"
          inactiveBgColor="transparent"
          inactiveTextColor="#717182"
        >
          処理後
        </SelectableButton>
      </div>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto min-h-[200px]"> 
          <table className="w-full text-sm table-fixed">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-3 py-2 text-left text-xs text-gray-500">氏名</th>
                <th className="px-3 py-2 text-left text-xs text-gray-500">住所</th>
                <th className="px-3 py-2 text-left text-xs text-gray-500">年齢</th>
              </tr>
            </thead>
            <tbody>
              {beforeData.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b border-gray-100 ${activeTab === "before" ? "" : "hidden"}`}
                >
                  <td className="px-3 py-2 text-gray-900">{row.name}</td>
                  <td className="px-3 py-2 text-gray-600 text-xs">{row.address}</td>
                  <td className="px-3 py-2 text-gray-600">{row.age || "-"}</td>
                </tr>
              ))}

              {afterData.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b border-gray-100 ${activeTab === "after" ? "" : "hidden"}`}
                >
                  <td className={`px-3 py-2 text-gray-900 ${row.changed.includes("name") ? "bg-yellow-100" : ""}`}>
                    {row.name}
                  </td>
                  <td className={`px-3 py-2 text-gray-600 text-xs ${row.changed.includes("address") ? "bg-yellow-100" : ""}`}>
                    {row.address}
                  </td>
                  <td className={`px-3 py-2 text-gray-600 ${row.changed.includes("age") ? "bg-yellow-100" : ""}`}>
                    {row.age}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className={`${activeTab === "after" ? "flex" : "hidden"} mt-3 items-center gap-2 text-xs text-gray-500`}>
          <div className="w-4 h-4 bg-yellow-100 border border-yellow-200"></div>
          <span>変更箇所</span>
        </div>
      </div>
    </div>
  );
}
