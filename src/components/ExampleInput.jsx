import React, { useState } from 'react';
import {Eye, EyeOff} from 'lucide-react';

function InputControl() {
  const [userid, setUserid] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState('password');

//비밀번호 유효성 검사
// 8자리 이상 12자리 이하
// 대문자, 소문자, 숫자, 특수문자 각각 1개씩 포함해야함
  const vaildatePassword = (password) => {
    if (password.length < 8 || password.length > 12) {
      return false;
    }
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/;
    return regex.test(password);
  }

  return (
    <div className="p-10 text-[30px]">
      <h3>Input Control</h3>
      <div>
        <label htmlFor="userid">아이디:</label>
        <input
          name="userid"
          id="userid"
          value={userid}
          // 아이디가 8자리로 제한하기
          onChange={(e) => {
            if (e.target.value.length <= 8) {
              setUserid(e.target.value.toUpperCase());
            }
          }}
          // 초기화 버튼을 만들어서 아이디를 초기화하기
        />{" "}
        <button className="bg-gray-300" onClick={() => setUserid('')}>초기화</button>
      </div>
      <div>  
        {userid}({userid.length})
      </div>
      <div className="flex items-center space-x-2">
        <label htmlFor="password">비밀번호:</label>
        <input
          type={type}
          name="password"
          id="password"
          value={password}
          className="border border-gray-300 rounded px-2 py-1"
          onChange={(e) => {
            if (e.target.value.length <= 12) {
              setPassword(e.target.value);
            }
          }} 
          // 눈표시 버튼 비밀번호 우측에 위치시키기
        />
        <div className="cursor-pointer text-gray-500 hover:text-gray-700">
          {type === 'password' ? <Eye size={20} onClick={() => setType('text')}/> : <EyeOff size={20} onClick={() => setType('password')}/>}
        </div>
      </div>
      <div className="text-sm mt-2">
        {/* 비밀번호 유효성 검사 메시지 */}
        {password.length === 0 ? null : password.length >= 8 ? (
          <span className="text-green-600">유효한 비밀번호</span>
        ) : (
          <span className="text-red-500">유효하지 않은 비밀번호: 8자리(대,소문자 및 특수기호 각 1개 포함) 이상이어야 합니다.</span>
        )}
      </div>
    </div>
  );
}

export default InputControl;
