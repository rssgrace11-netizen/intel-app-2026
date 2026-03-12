import React from 'react'
import { FaUser, FaSchool, FaBirthdayCake, FaGamepad, FaStar, FaGithub } from "react-icons/fa";
import { LuMail } from "react-icons/lu";

function UserCard() {
  const userINfo = {
    name: "김철수",
    age: 26,
    school: "한국대학교",
    github: "https://github.com/chulsoo",
    mail: "chulsoo@naver.com",
    hobby: ["운동", "독서", "글쓰기"],
    isMember: true,
  };
  return (
    <div className="w-full max-w-md bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 rounded-[2.5rem] overflow-hidden transition-all duration-300 m-0">
      {/* Header / Profile Area */}
      <div className="bg-emerald-400/90 px-6 py-8 text-center text-white relative">
        <div className="w-20 h-20 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4 border-2 border-white/30">
          <FaUser className="text-4xl text-white drop-shadow-sm" />
        </div>
        <h2 className="text-3xl font-[600] tracking-tight mb-2 drop-shadow-sm">{userINfo.name}</h2>
        
        <p className="text-emerald-50 font-medium flex items-center justify-center gap-2 mb-3">
          <FaSchool /> 학생 &middot; {userINfo.school}
        </p>
        
        {/* 이메일 */}
        <p className="flex items-center justify-center gap-1.5 text-white font-medium mb-1 opacity-90">
          <LuMail className="text-lg" />
          <a href={`mailto:${userINfo.mail}`} className="!text-white hover:!text-stone-200 transition-colors">
            {userINfo.mail}
          </a>
        </p>

        {/* github */}
        <p className="text-white font-medium flex items-center justify-center gap-2 opacity-90">
          <FaGithub className="text-lg" /> GitHub &middot;
          <a href={userINfo.github} target="_blank" rel="noopener noreferrer" className="!text-white underline underline-offset-2 hover:!text-stone-200 transition-colors">
            {userINfo.github.replace("https://", "")}
          </a>
        </p>
      </div>

      {/* Body / Details Area */}
      <div className="px-8 py-8 space-y-5 text-stone-700">
        <div className="flex justify-between items-center border-b border-stone-100 pb-4">
          <span className="font-medium text-stone-500 text-[0.95rem] flex items-center gap-2 w-20">
            <FaBirthdayCake className="text-rose-400" /> 나이
          </span>
          <span className="text-right flex-1 font-[500] text-[1.05rem]">{userINfo.age}세</span>
        </div>
        
        <div className="flex flex-col border-b border-stone-100 pb-5 space-y-3 pt-2">
          <span className="font-medium text-stone-500 text-[0.95rem] flex items-center gap-2">
            <FaGamepad className="text-emerald-400" /> 관심사 및 취미
          </span>
          <ul className="flex flex-wrap gap-2">
            {userINfo.hobby.map((h, index) => (
              <li key={index} className="bg-stone-50 text-stone-600 px-4 py-1.5 rounded-full text-sm font-medium border border-stone-100 transition-colors hover:bg-stone-100">
                {h}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex justify-between items-center pt-2">
          <span className="font-medium text-stone-500 text-[0.95rem] flex items-center gap-2 w-28">
            <FaStar className="text-amber-400" /> 멤버십 상태
          </span>
          <span className={`px-4 py-1.5 rounded-full text-sm font-[500] transition-colors ${userINfo.isMember ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-stone-50 text-stone-500 border border-stone-200'}`}>
            {userINfo.isMember ? "정회원" : "비회원"}
          </span>
        </div>
      </div>

      {/* Footer / Action Area */}
      <div className="px-8 py-6 bg-stone-50/50 border-t border-stone-100">
        <button className="w-full bg-stone-100 hover:bg-stone-200 text-stone-600 font-medium py-3.5 px-4 rounded-2xl transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-2">
          {userINfo.isMember ? "로그아웃" : "회원가입 하기"}
        </button>
      </div>
    </div>
  );
}

export default UserCard