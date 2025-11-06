'use client'

import { useState } from 'react';
import { Settings } from 'lucide-react';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Switch } from './ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export function CleansingSettings() {
  const [ageRange, setAgeRange] = useState([0, 120]);
  const [householdLimit, setHouseholdLimit] = useState([20]);
  const [similarityThreshold, setSimilarityThreshold] = useState([0.8]);
  const [addressRuleEnabled, setAddressRuleEnabled] = useState(true);
  const [anomalyAction, setAnomalyAction] = useState('detect');

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg text-gray-900 mb-4">クレンジング設定</h3>

      <Accordion type="multiple" defaultValue={['normalization', 'missing', 'anomaly', 'address']} className="space-y-2">
        {/* 文字列正規化 */}
        <AccordionItem value="normalization" className="border border-gray-200 rounded-lg px-4">
          <AccordionTrigger className="hover:no-underline">
            <span className="text-gray-900">文字列正規化</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-3 pt-2">
            <label className="flex items-center justify-between p-3 border border-gray-100 rounded hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center gap-3">
                <Checkbox defaultChecked />
                <span className="text-gray-700">住所表記の統一（全角/半角、番地表記）</span>
              </div>
              <button className="text-[#2563EB] text-sm hover:underline flex items-center gap-1">
                <Settings className="w-3 h-3" />
                詳細設定
              </button>
            </label>
            <label className="flex items-center justify-between p-3 border border-gray-100 rounded hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center gap-3">
                <Checkbox defaultChecked />
                <span className="text-gray-700">丁目表記の統一</span>
              </div>
              <button className="text-[#2563EB] text-sm hover:underline flex items-center gap-1">
                <Settings className="w-3 h-3" />
                詳細設定
              </button>
            </label>
            <label className="flex items-center justify-between p-3 border border-gray-100 rounded hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center gap-3">
                <Checkbox defaultChecked />
                <span className="text-gray-700">建物名の分離</span>
              </div>
              <button className="text-[#2563EB] text-sm hover:underline flex items-center gap-1">
                <Settings className="w-3 h-3" />
                詳細設定
              </button>
            </label>
            <label className="flex items-center justify-between p-3 border border-gray-100 rounded hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center gap-3">
                <Checkbox defaultChecked />
                <span className="text-gray-700">氏名の正規化</span>
              </div>
              <button className="text-[#2563EB] text-sm hover:underline flex items-center gap-1">
                <Settings className="w-3 h-3" />
                詳細設定
              </button>
            </label>
          </AccordionContent>
        </AccordionItem>

        {/* 欠損値補完 */}
        <AccordionItem value="missing" className="border border-gray-200 rounded-lg px-4">
          <AccordionTrigger className="hover:no-underline">
            <span className="text-gray-900">欠損値補完</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label className="text-gray-700">性別</Label>
              <Select defaultValue="relationship">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="relationship">続柄から推定</SelectItem>
                  <SelectItem value="name">氏名から推定</SelectItem>
                  <SelectItem value="skip">補完しない</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700">生年月日</Label>
              <Select defaultValue="age-group">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="age-group">年齢階級から推定</SelectItem>
                  <SelectItem value="median">中央値で補完</SelectItem>
                  <SelectItem value="skip">補完しない</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700">続柄</Label>
              <Select defaultValue="household">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="household">世帯構成から推定</SelectItem>
                  <SelectItem value="age">年齢から推定</SelectItem>
                  <SelectItem value="skip">補完しない</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* 異常値検出 */}
        <AccordionItem value="anomaly" className="border border-gray-200 rounded-lg px-4">
          <AccordionTrigger className="hover:no-underline">
            <span className="text-gray-900">異常値検出</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2">
            <div className="space-y-3">
              <Label className="text-gray-700">年齢範囲</Label>
              <Slider
                value={ageRange}
                onValueChange={setAgeRange}
                min={0}
                max={150}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>{ageRange[0]}歳</span>
                <span>{ageRange[1]}歳</span>
              </div>
            </div>
            <div className="space-y-3">
              <Label className="text-gray-700">世帯員数上限</Label>
              <Slider
                value={householdLimit}
                onValueChange={setHouseholdLimit}
                min={1}
                max={50}
                step={1}
                className="w-full"
              />
              <div className="text-sm text-gray-600">
                {householdLimit[0]}人
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-gray-700">処理方法</Label>
              <RadioGroup value={anomalyAction} onValueChange={setAnomalyAction}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="detect" id="detect" />
                  <Label htmlFor="detect" className="cursor-pointer text-gray-700">検出のみ</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="auto-fix" id="auto-fix" />
                  <Label htmlFor="auto-fix" className="cursor-pointer text-gray-700">自動修正</Label>
                </div>
              </RadioGroup>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* 住所名寄せ */}
        <AccordionItem value="address" className="border border-gray-200 rounded-lg px-4">
          <AccordionTrigger className="hover:no-underline">
            <span className="text-gray-900">住所名寄せ</span>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2">
            <div className="space-y-3">
              <Label className="text-gray-700">類似度閾値</Label>
              <Slider
                value={similarityThreshold}
                onValueChange={setSimilarityThreshold}
                min={0}
                max={1}
                step={0.05}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-gray-600">
                <span>0.0</span>
                <span className="text-gray-900">{similarityThreshold[0].toFixed(2)}</span>
                <span>1.0</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 border border-gray-100 rounded">
              <Label htmlFor="soumu-rule" className="text-gray-700 cursor-pointer">
                総務省ルール適用
              </Label>
              <Switch
                id="soumu-rule"
                checked={addressRuleEnabled}
                onCheckedChange={setAddressRuleEnabled}
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
