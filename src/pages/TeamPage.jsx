import React, { useRef } from "react";
import TeamInfo from "../components/TeamInfo";
import TeamMember from "../components/TeamMember";
import { teamMembers } from "../data/teamMember";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function TeamPage() {
  const scrollRef = useRef(null);
  const scrollInterval = useRef(null);

  const startScrolling = (direction) => {
    if (scrollInterval.current) clearInterval(scrollInterval.current);
    scrollInterval.current = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollLeft += direction === "left" ? -5 : 5;
      }
    }, 16); // 부드러운 스크롤 (약 60fps)
  };

  const stopScrolling = () => {
    if (scrollInterval.current) clearInterval(scrollInterval.current);
  };
  return (
    <div className="min-h-screen bg-transparent font-sans relative overflow-hidden text-stone-700 py-10">
      {/* 장식용 배경 도형 (Blob) - Light Mode */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 -left-20 w-72 h-72 bg-stone-200/50 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-rose-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* ===================== 헤더 ===================== */}
      {/* 참고: 여기에 있던 기존 Header 코드는 src/components/Header.jsx 컴포넌트로 분리되어, 현재 App.jsx에서 전역으로 사용되고 있습니다. */}

      <TeamInfo />

      {/* ===================== 팀원 카드 슬라이드 ===================== */}
      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-4 pb-16 relative">
        
        {/* 왼쪽 스크롤 호버 영역 (버튼) */}
        <div 
          className="absolute left-0 lg:-left-4 top-0 bottom-8 w-16 md:w-24 z-10 flex items-center justify-start pl-2 md:pl-4 bg-gradient-to-r from-[#f7f9f6] to-transparent cursor-pointer opacity-0 hover:opacity-100 transition-opacity duration-300"
          onMouseEnter={() => startScrolling("left")}
          onMouseLeave={stopScrolling}
        >
          <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-stone-200 flex items-center justify-center text-stone-500 shadow-sm transition-transform hover:scale-110">
            <FaChevronLeft />
          </div>
        </div>

        {/* 가로 스크롤 컨테이너 (넘치면 가로로 슬라이드 가능, 스크롤바 숨김) */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scroll px-2 scroll-smooth"
        >
          {teamMembers.map((member) => (
            <div
              key={member.id}
              // flex-none로 크기를 고정하고, 한 화면에 카드가 알맞게 보이도록 w-full(모바일) 또는 w-[300px](PC) 너비 지정
              className="flex-none w-full sm:w-80 lg:w-[300px] snap-center shrink-0"
              style={{ animationDelay: member.animationDelay }}
            >
              <TeamMember member={member} />
            </div>
          ))}
        </div>

        {/* 오른쪽 스크롤 호버 영역 (버튼) */}
        <div 
          className="absolute right-0 lg:-right-4 top-0 bottom-8 w-16 md:w-24 z-10 flex items-center justify-end pr-2 md:pr-4 bg-gradient-to-l from-[#f7f9f6] to-transparent cursor-pointer opacity-0 hover:opacity-100 transition-opacity duration-300"
          onMouseEnter={() => startScrolling("right")}
          onMouseLeave={stopScrolling}
        >
           <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur border border-stone-200 flex items-center justify-center text-stone-500 shadow-sm transition-transform hover:scale-110">
            <FaChevronRight />
          </div>
        </div>
      </section>

      {/* ===================== 푸터 ===================== */}
      {/* 참고: 여기에 있던 기존 Footer 코드는 src/components/Footer.jsx 컴포넌트로 분리되어, 현재 App.jsx에서 전역으로 사용되고 있습니다. */}
    </div>
  );
}
