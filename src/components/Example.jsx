import React from 'react';
import { useState } from 'react';

function Example() {
  const [count2, setCount2] = useState(0);

  const handleRedClick2 = (name) => {
    alert(`${name} 님 안녕하세요.`);
  };
  const handleClick = () => {
    setCount2(count2 + 1);
    alert(`초록색 버튼이 ${count2 + 1}번 클릭되었습니다.`);
  };
    return (
        <div>
            <button className='bg-blue-300'
            onClick={()=> {
             alert("클릭되었습니다.");
            }}>
              Click me
            </button>
            {/* 함수를 인라인으로 정의하여 onClick 이벤트 핸들러를 사용하여 초록색 버튼 클릭 시 handleClick 함수를 호출 */}
            <button className='bg-green-300' onClick={handleClick}>Click me</button>
            <span>{count2}</span>
            {/* 빨간색 버튼 클릭 시 handleRedClick2 함수를 호출 */}
            <button className='bg-red-300' onClick={() => {handleRedClick2("홍길동")}}>Click me</button>
        </div>
    );
}

export default Example;
