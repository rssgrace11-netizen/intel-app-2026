import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    if (count < 10) setCount(count + 1);
  };

  const handleDecrease = () => {
    if (count > -10) setCount(count - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  // count에 따른 텍스트 색상 결정
  const getTextColor = () => {
    if (count > 0) return "text-emerald-500";
    if (count < 0) return "text-rose-400";
    return "text-stone-400";
  };

  return (
    <div className="flex justify-center py-20 px-4">
      <div className="flex flex-col justify-center items-center p-14 sm:p-20 w-full max-w-lg bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[2.5rem] border border-stone-100 transition-all duration-300">
        <h1 className={`text-[100px] text-center font-bold tracking-tighter transition-colors duration-500 ${getTextColor()}`}>
          {count}
        </h1>
        <div className="flex justify-between w-full max-w-xs mt-10 items-center">
          <button
            onClick={handleDecrease}
            disabled={count <= -10}
            className="flex items-center justify-center bg-rose-50 w-20 h-20 text-4xl font-medium rounded-full text-rose-500 hover:bg-rose-100 hover:text-rose-600 disabled:bg-stone-50 disabled:text-stone-300 transition-all cursor-pointer disabled:cursor-not-allowed active:scale-[0.96]"
          >
            -
          </button>
          <button
            onClick={handleReset}
            className="bg-stone-100 px-6 py-3 h-fit text-lg font-medium text-stone-500 rounded-2xl hover:bg-stone-200 hover:text-stone-700 transition-all cursor-pointer active:scale-[0.96]"
          >
            초기화
          </button>
          <button
            onClick={handleIncrease}
            disabled={count >= 10}
            className="flex items-center justify-center bg-emerald-50 w-20 h-20 text-4xl font-medium rounded-full text-emerald-500 hover:bg-emerald-100 hover:text-emerald-600 disabled:bg-stone-50 disabled:text-stone-300 transition-all cursor-pointer disabled:cursor-not-allowed active:scale-[0.96]"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
