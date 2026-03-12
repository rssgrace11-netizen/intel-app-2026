import { useState } from "react";
import { ThumbsUp } from "lucide-react";

function Like() {
  const [isLike, setIsLike] = useState(false);
  const [likeCnt, setLikeCnt] = useState(0);

  const handleLikeToggle = () => {
    setLikeCnt(isLike ? likeCnt - 1 : likeCnt + 1);
    setIsLike(!isLike);
  };

  return (
    <div className="flex bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 rounded-[2.5rem] p-12 justify-center flex-col items-center transition-all duration-300">
      <div className={`cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 ${isLike ? "text-rose-400" : "text-stone-300 hover:text-rose-300"}`}>
        <ThumbsUp
          size={80}
          onClick={handleLikeToggle}
          color="currentColor"
          fill={isLike ? "currentColor" : "none"}
        />
      </div>
      <div className="text-[48px] font-medium mt-6 text-stone-600">{likeCnt}</div>
    </div>
  );
}

export default Like;