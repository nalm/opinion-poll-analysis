import React from 'react';
import { Calendar, Users } from 'lucide-react';

export default function DataTable({ data }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-100">여론조사 주별 상세 원본 데이터</h3>
          <p className="text-xs text-slate-400 mt-1">
            2026년 상반기 20개 회차 조사결과의 전처리 완료 데이터셋입니다.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto -mx-6">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-y border-slate-800 bg-slate-950/40 text-[10px] uppercase font-semibold tracking-wider text-slate-400">
              <th className="py-3 px-6">조사 주차 (기간)</th>
              <th className="py-3 px-4 flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> 사례수</th>
              <th className="py-3 px-4 text-red-400">보수 (%)</th>
              <th className="py-3 px-4 text-slate-400">중도 (%)</th>
              <th className="py-3 px-4 text-blue-400">진보 (%)</th>
              <th className="py-3 px-4 text-amber-400">대통령 긍정 (%)</th>
              <th className="py-3 px-4 text-slate-400">대통령 부정 (%)</th>
              <th className="py-3 px-4 text-blue-500">민주 지지 (%)</th>
              <th className="py-3 px-4 text-red-500">국힘 지지 (%)</th>
              <th className="py-3 px-4 text-purple-400">조국 지지 (%)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300">
            {data.map((row) => (
              <tr key={row.date} className="hover:bg-slate-800/30 transition-colors">
                <td className="py-3.5 px-6 font-medium text-slate-200">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    <span>{row.fullPeriod.replace("2026년 ", "")}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 font-mono text-slate-400">
                  {row.sampleSize.toLocaleString()}명
                </td>
                <td className="py-3.5 px-4 font-semibold text-red-400/90">{row.conservative.toFixed(1)}%</td>
                <td className="py-3.5 px-4 text-slate-400">{row.moderate.toFixed(1)}%</td>
                <td className="py-3.5 px-4 font-semibold text-blue-400/90">{row.liberal.toFixed(1)}%</td>
                <td className="py-3.5 px-4 font-bold text-amber-400">{row.presidentPositive.toFixed(0)}%</td>
                <td className="py-3.5 px-4 text-slate-400">{row.presidentNegative.toFixed(0)}%</td>
                <td className="py-3.5 px-4 text-blue-400">{row.minjoo.toFixed(0)}%</td>
                <td className="py-3.5 px-4 text-red-400">{row.kukmin.toFixed(0)}%</td>
                <td className="py-3.5 px-4 text-purple-400">{row.jokuk.toFixed(0)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
