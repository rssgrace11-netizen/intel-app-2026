import {useState} from "react";

function NameCard() {
  const [userInfo, setUserInfo] = useState({
    username: "",
    phone: "",
    email: "",
    birth: "",
  });

  // 구조분해할당으로 요소 추출 (편의성)
  const { username, phone, email, birth } = userInfo;

  // 하나의 함수로 여러 입력창 관리하기
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="w-full max-w-md bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 rounded-[2.5rem] p-8 sm:p-10 transition-all duration-300">
      <div>
        <h3 className="mb-6 text-stone-700 text-2xl font-[500] tracking-tight">
          프로필 입력 🌿
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block mb-2 font-medium text-stone-600 ml-1">이름</label>
            <input
              type="text"
              name="username"
              value={username}
              onChange={handleChange}
              className="w-full bg-stone-50 border border-transparent rounded-2xl px-5 py-3.5 outline-none focus:bg-white focus:border-emerald-200 focus:ring-4 focus:ring-emerald-50 transition-all text-stone-600 font-medium placeholder-stone-400"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-stone-600 ml-1">전화번호</label>
            <input
              type="tel"
              name="phone"
              value={phone}
              onChange={handleChange}
              className="w-full bg-stone-50 border border-transparent rounded-2xl px-5 py-3.5 outline-none focus:bg-white focus:border-emerald-200 focus:ring-4 focus:ring-emerald-50 transition-all text-stone-600 font-medium placeholder-stone-400"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-stone-600 ml-1">이메일</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleChange}
              className="w-full bg-stone-50 border border-transparent rounded-2xl px-5 py-3.5 outline-none focus:bg-white focus:border-emerald-200 focus:ring-4 focus:ring-emerald-50 transition-all text-stone-600 font-medium placeholder-stone-400"
            />
          </div>

          <div> 
            <label className="block mb-2 font-medium text-stone-600 ml-1">생년월일</label>
            <input
              type="date"
              name="birth"
              value={birth}
              onChange={handleChange}
              className="w-full bg-stone-50 border border-transparent rounded-2xl px-5 py-3.5 outline-none focus:bg-white focus:border-emerald-200 focus:ring-4 focus:ring-emerald-50 transition-all text-stone-600 font-medium placeholder-stone-400"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-stone-100">
        <h4 className="mb-4 text-stone-500 font-medium ml-1">미리보기</h4>
        <div className="w-full rounded-[2rem] overflow-hidden shadow-sm border border-stone-100 bg-white hover:border-emerald-100 hover:shadow-md transition-all duration-300">
          <div className="h-20 bg-emerald-400/80" />
          <div className="p-6">
            <p className="mb-4 text-2xl font-bold text-stone-700">{username || '이름'}</p>
            <div className="space-y-2">
              <p className="text-stone-500 font-medium">📞 {phone || '전화번호'}</p>
              <p className="text-stone-500 font-medium">✉️ {email || '이메일'}</p>
              <p className="text-stone-500 font-medium">🎂 {birth || '생년월일'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NameCard;