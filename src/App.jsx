import React, { useState } from 'react';
import DashboardHeader from './components/DashboardHeader';
import ComparisonChart from './components/ComparisonChart';
import CorrelationAnalysis from './components/CorrelationAnalysis';
import DataTable from './components/DataTable';
import opinionData from './data/opinionData.json';
import { LayoutDashboard, Database, AlertCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header containing hypothesis information */}
      <DashboardHeader />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            분석 대시보드
          </button>
          
          <button
            onClick={() => setActiveTab('data')}
            className={`flex items-center gap-2 px-6 py-3 border-b-2 text-sm font-semibold transition-all ${
              activeTab === 'data'
                ? 'border-indigo-500 text-indigo-400 bg-indigo-500/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Database className="h-4 w-4" />
            상세 데이터 테이블
          </button>
        </div>

        {/* Dynamic Tab Content */}
        {activeTab === 'dashboard' ? (
          <div className="space-y-6">
            
            {/* Visual warning/context about hypothesis */}
            <div className="bg-amber-950/20 border border-amber-900/30 rounded-xl p-4 flex gap-3 text-amber-300">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <span className="font-bold">가설 검증 요약:</span> 정치 성향 표집의 보수/진보 비율이 급변할 때, 대통령 국정 지지도와 주요 정당 지지도가 거의 동시에 급격한 동기화 반응을 보입니다. 이는 조사에 참여한 특정 지지층의 '적극적 응답' 또는 '과대 표본'이 지지율 전체 변동의 실체일 수 있음을 시사합니다.
              </div>
            </div>

            {/* Time-series mixed chart */}
            <ComparisonChart data={opinionData} />

            {/* Pearson statistics and scatter plot */}
            <CorrelationAnalysis data={opinionData} />

          </div>
        ) : (
          <div>
            {/* Raw Data Table */}
            <DataTable data={opinionData} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 text-center text-xs text-slate-500 mt-auto">
        &copy; {new Date().getFullYear()} 여론조사 독립변수 편향 연계 분석기. Pair Programming with Antigravity.
      </footer>
    </div>
  );
}
