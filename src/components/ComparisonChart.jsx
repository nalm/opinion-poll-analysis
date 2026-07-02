import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { Check, Info } from 'lucide-react';

const METRICS = {
  // 정치 성향 (%)
  conservative: { label: '보수 성향 표집', color: '#ef4444', type: 'orientation' },
  moderate: { label: '중도 성향 표집', color: '#94a3b8', type: 'orientation' },
  liberal: { label: '진보 성향 표집', color: '#3b82f6', type: 'orientation' },
  unanswered: { label: '성향 무응답', color: '#64748b', type: 'orientation' },
  
  // 대통령 지지율 (%)
  presidentPositive: { label: '대통령 긍정 평가', color: '#f59e0b', type: 'approval' },
  presidentNegative: { label: '대통령 부정 평가', color: '#6b7280', type: 'approval' },
  
  // 정당 지지도 (%)
  minjoo: { label: '더불어민주당 지지', color: '#2563eb', type: 'party' },
  kukmin: { label: '국민의힘 지지', color: '#dc2626', type: 'party' },
  jokuk: { label: '조국혁신당 지지', color: '#8b5cf6', type: 'party' },
  reform: { label: '개혁신당 지지', color: '#ec4899', type: 'party' },
  noParty: { label: '무당층(지지정당 없음)', color: '#475569', type: 'party' }
};

export default function ComparisonChart({ data }) {
  // Default selected metrics to compare (e.g. Conservative sampling vs President approval)
  const [selectedMetrics, setSelectedMetrics] = useState([
    'conservative',
    'presidentPositive'
  ]);

  const toggleMetric = (key) => {
    if (selectedMetrics.includes(key)) {
      if (selectedMetrics.length > 1) {
        setSelectedMetrics(selectedMetrics.filter(m => m !== key));
      }
    } else {
      setSelectedMetrics([...selectedMetrics, key]);
    }
  };

  // Custom Tooltip component
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      // Find full period text from original data
      const originItem = data.find(d => d.date === label);
      return (
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg shadow-xl backdrop-blur-md">
          <p className="text-xs font-semibold text-slate-400 mb-1">
            {originItem ? originItem.fullPeriod : label}
          </p>
          <div className="space-y-1.5 mt-2">
            {payload.map((p) => (
              <div key={p.name} className="flex items-center justify-between gap-6 text-sm">
                <span className="flex items-center gap-1.5" style={{ color: p.color }}>
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: p.color }} />
                  {METRICS[p.dataKey]?.label || p.name}
                </span>
                <span className="font-semibold text-slate-100">{p.value.toFixed(1)}%</span>
              </div>
            ))}
          </div>
          {originItem && (
            <p className="text-[10px] text-slate-500 mt-3 pt-2 border-t border-slate-800">
              조사 사례수: {originItem.sampleSize.toLocaleString()}명
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            지표별 시계열 연계 그래프
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            비교하고자 하는 정치 성향, 대통령 직무 평가 및 정당 지지도를 클릭하여 차트에 추가하세요.
          </p>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
          <Info className="h-3.5 w-3.5 text-indigo-400" />
          <span>모든 지표는 백분율(%) 기준 단일 Y축으로 정렬됩니다.</span>
        </div>
      </div>

      {/* Select panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 pb-6 border-b border-slate-800/60">
        <div>
          <span className="text-xs font-semibold text-slate-500 block mb-2">1. 정치 성향 표집 (%)</span>
          <div className="flex flex-wrap gap-2">
            {Object.entries(METRICS)
              .filter(([_, info]) => info.type === 'orientation')
              .map(([key, info]) => {
                const isSelected = selectedMetrics.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleMetric(key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-indigo-500/50 text-indigo-300'
                        : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: info.color }}
                    />
                    {info.label}
                    {isSelected && <Check className="h-3 w-3 ml-0.5" />}
                  </button>
                );
              })}
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-slate-500 block mb-2">2. 대통령 국정 수행 (%)</span>
          <div className="flex flex-wrap gap-2">
            {Object.entries(METRICS)
              .filter(([_, info]) => info.type === 'approval')
              .map(([key, info]) => {
                const isSelected = selectedMetrics.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleMetric(key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-indigo-500/50 text-indigo-300'
                        : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: info.color }}
                    />
                    {info.label}
                    {isSelected && <Check className="h-3 w-3 ml-0.5" />}
                  </button>
                );
              })}
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-slate-500 block mb-2">3. 정당 지지도 (%)</span>
          <div className="flex flex-wrap gap-2">
            {Object.entries(METRICS)
              .filter(([_, info]) => info.type === 'party')
              .map(([key, info]) => {
                const isSelected = selectedMetrics.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleMetric(key)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-slate-800 border-indigo-500/50 text-indigo-300'
                        : 'bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: info.color }}
                    />
                    {info.label}
                    {isSelected && <Check className="h-3 w-3 ml-0.5" />}
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      {/* Chart view */}
      <div className="h-[420px] w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#64748b"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, paddingBottom: 15 }}
            />
            {selectedMetrics.map((key) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={METRICS[key].label}
                stroke={METRICS[key].color}
                strokeWidth={2.5}
                activeDot={{ r: 6, stroke: '#0f172a', strokeWidth: 2 }}
                dot={{ r: 3, strokeWidth: 1 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
