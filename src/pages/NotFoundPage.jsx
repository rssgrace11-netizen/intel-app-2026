import React from 'react';
import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center w-full h-[80vh] px-4 transition-colors duration-500">
      <div className="text-center bg-white p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 max-w-md w-full animate-in zoom-in-95 duration-500">
        <span className="text-6xl mb-6 block grayscale opacity-60">🍃</span>
        <h1 className="text-3xl font-[500] text-stone-700 mb-4 tracking-tight">길을 잃으셨나요?</h1>
        <p className="text-stone-500 mb-8 leading-relaxed">
          요청하신 페이지를 찾을 수 없어요.<br/>
          삭제되었거나 주소가 잘못 입력된 것 같아요.
        </p>
        <Link 
          to="/" 
          className="inline-block px-8 py-3.5 bg-emerald-400/90 hover:bg-emerald-500 text-white font-medium rounded-2xl shadow-sm hover:shadow transition-all active:scale-[0.98]"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;