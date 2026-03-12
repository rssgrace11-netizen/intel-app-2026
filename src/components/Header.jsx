import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
    return (
      <header className="sticky top-0 z-50 border-b border-stone-100 backdrop-blur-md bg-white/80">
        <div className="max-w-6xl mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
          {/* 로고 */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-emerald-400 rounded-lg flex items-center justify-center text-white font-extrabold text-sm shadow-sm group-hover:bg-emerald-500 transition-colors">
              T
            </div>
            <span className="font-[600] text-xl text-stone-700 tracking-tight group-hover:text-emerald-500 transition-colors">
              TeamFlow
            </span>
          </Link>

          {/* 네비게이션 */}
          <nav className="flex items-center gap-6 text-stone-500 font-medium text-[0.95rem]">
            <Link to="/" className="hover:text-emerald-500 transition-colors">
              팀 소개
            </Link>
            <Link to="/todo" className="hover:text-emerald-500 transition-colors">
              투두리스트
            </Link>
            <Link to="/counter" className="hover:text-emerald-500 transition-colors">
              카운터
            </Link>
            <Link to="/example" className="hover:text-emerald-500 transition-colors">
              예제 모음
            </Link>
          </nav>
        </div>
      </header>
    )
}

export default Header;