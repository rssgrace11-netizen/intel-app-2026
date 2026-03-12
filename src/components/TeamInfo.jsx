import React, { useMemo } from 'react';
import { teamMembers } from '../data/teamMember';

function TeamInfo() {
    // 동적 데이터 계산 (Dynamic Stats Calculation)
    const stats = useMemo(() => {
        const memberCount = teamMembers.length;
        const uniqueDepartments = new Set(teamMembers.map((m) => m.department)).size;
        
        // 기술 스택은 2차원 배열이므로 flat() 후 Set으로 중복 제거
        const allSkills = teamMembers.map((m) => m.skills).flat();
        const uniqueSkills = new Set(allSkills).size;

        return { memberCount, uniqueDepartments, uniqueSkills };
    }, []);

    return (
        <div>
      <section className="max-w-6xl mx-auto px-6 md:px-8 pt-20 pb-16 text-center">
        {/* 배지 */}
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-emerald-50 border border-emerald-100 rounded-full text-caption tracking-widest uppercase font-medium text-emerald-600 mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-slow"></span>
          Core Team
        </div>

        {/* 타이틀 */}
        <h1 className="text-5xl md:text-7xl font-[500] text-stone-700 mb-6 tracking-widest leading-none">
          DESIGNED FOR <br className="hidden md:block"/>
          <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-emerald-600">
            INNOVATION
          </span>
        </h1>

        {/* 설명 */}
        <p className="text-lg md:text-xl text-stone-500 font-medium tracking-wide leading-relaxed max-w-2xl mx-auto">
          프론트엔드, 백엔드, AI, 디자인 — 각 분야의 최고 전문가들이 모여
          <br className="hidden sm:block" />
          가장 극단적이고 압도적인 성과를 설계합니다.
        </p>

        {/* 통계 (동적 계산) */}
        <div className="flex justify-center gap-12 md:gap-20 mt-16 border-t border-stone-200 pt-10">
          <div className="text-center">
            <div className="text-4xl font-[500] text-stone-700 tracking-widest">
              {stats.memberCount}
            </div>
            <div className="text-xs uppercase tracking-widest text-stone-400 font-medium mt-2">
              Members
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-[500] text-stone-700 tracking-widest">
              {stats.uniqueDepartments}
            </div>
            <div className="text-xs uppercase tracking-widest text-stone-400 font-medium mt-2">
              Divisions
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-[500] text-stone-700 tracking-widest">
              {stats.uniqueSkills}+
            </div>
            <div className="text-xs uppercase tracking-widest text-stone-400 font-medium mt-2">
              Tech Stacks
            </div>
          </div>
        </div>
      </section>
        </div>
    )
}

export default TeamInfo