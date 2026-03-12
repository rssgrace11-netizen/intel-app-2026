import React from "react";
import { FaGithub, FaEnvelope } from "react-icons/fa";
import { HiOutlineCode } from "react-icons/hi";

function TeamMember({ member }) {
  return (
    <div className="group relative bg-white rounded-[2.5rem] p-6 pt-9 border border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col items-center text-center overflow-hidden animate-fade-in hover:border-emerald-100 hover:shadow-md">
      {/* 반짝이는 상단 보더 효과 */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* 이미지 */}
      <div className="w-24 h-24 rounded-full bg-stone-50 border-4 border-stone-100 shadow-sm overflow-hidden mb-5 group-hover:scale-110 transition-transform duration-300 group-hover:border-emerald-100">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* 역할 & 부서 */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-caption font-semibold text-white bg-emerald-400 px-3 py-1 rounded-full shadow-sm tracking-wide">
            {member.role}
        </span>
        <span className="text-caption font-medium text-stone-500 bg-stone-50 px-3 py-1 rounded-full border border-stone-200 tracking-wide">
          {member.department}
        </span>
      </div>

      <h3 className="text-2xl font-[500] text-stone-700 mb-2 tracking-wide group-hover:text-emerald-500 transition-colors">
        {member.name}
      </h3>
      <p className="text-sm text-stone-500 font-medium leading-relaxed mb-6">
        {member.description}
      </p>

      {/* 스킬 (배열 데이터를 map으로 반복) */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {member.skills.map((skill, index) => (
          <span
            key={index}
            className="flex items-center gap-1.5 text-xs font-medium text-stone-600 bg-stone-50 px-3 py-1.5 rounded-md border border-stone-100 shadow-sm transition-colors group-hover:border-emerald-100 group-hover:bg-emerald-50/50"
          >
            <HiOutlineCode className="text-emerald-500" />
            {skill}
          </span>
        ))}
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent mb-5" />

      {/* 링크들 */}
      <div className="flex gap-4 w-full justify-center">
        <a
          href={member.github}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-stone-50 text-stone-400 border border-transparent hover:border-stone-200 hover:bg-white hover:text-stone-700 transition-all duration-300 shadow-sm"
          title="GitHub Profile"
        >
          <FaGithub className="text-lg" />
        </a>
        <a
          href={`mailto:${member.email}`}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-stone-50 border border-transparent text-stone-400 hover:bg-emerald-400 hover:text-white hover:border-emerald-400 transition-all duration-300 shadow-sm"
          title="Send Email"
        >
          <FaEnvelope className="text-lg" />
        </a>
      </div>
    </div>
  );
}

export default TeamMember;