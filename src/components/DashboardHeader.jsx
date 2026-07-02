import React from 'react';
import { BarChart3, TrendingUp, Info } from 'lucide-react';

export default function DashboardHeader() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-500/10 p-2.5 text-indigo-400 border border-indigo-500/20">
              <BarChart3 className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                여론조사 정치 성향 표집 편향 & 지지도 연계 분석
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                2026년 상반기 정기 여론조사 데이터를 기반으로 한 가설 검증 및 시각화 대시보드
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-indigo-500/5 border border-indigo-500/10 rounded-full px-4 py-1.5 text-xs text-indigo-300">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>상관분석 & 시계열 동기화 데이터 시각화</span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
              <Info className="h-5 w-5 text-indigo-400" />
              핵심 연구 가설
            </h2>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              "여론조사가 성별, 연령별, 지역별 인구비례 할당으로 정교하게 샘플링되더라도, <strong className="text-indigo-300 font-medium">조사 시점의 사회적 이슈와 정치적 분위기</strong>에 따라 특정 성향의 응답자(보수 혹은 진보)가 과대 혹은 과소 표집될 수 있습니다."
            </p>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">
              본 대시보드는 표집된 정치 성향(보수/중도/진보 응답 수)이 대통령 국정 평가 및 정당 지지도와 동기화되는 현상을 정량적으로 증명하여, 정치 성향 분포가 지지도 조사 결과에 직접적인 영향을 미치는 <span className="text-indigo-300 underline underline-offset-4 decoration-indigo-500/50">숨은 독립 변수</span>임을 보여줍니다.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">데이터셋 개요</h3>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">대상 기간</span>
                  <span className="text-slate-200 font-medium">2026년 1월 2주 ~ 6월 4주</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">조사 횟수</span>
                  <span className="text-slate-200 font-medium">총 20개 회차</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">평균 표본수</span>
                  <span className="text-slate-200 font-medium">회차당 약 1,000명</span>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-800/60 text-[11px] text-slate-500">
              * 데이터 출처: 구글 스프레드시트 연동 정적 데이터셋 (한국갤럽 추정 여론조사)
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
