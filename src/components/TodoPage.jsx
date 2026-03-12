import React from "react";
import { Trash2 } from "lucide-react";
import { useState } from "react";

function TodoList() {
  // ==========================================
  // 1. 상태 (State) 선언부
  // ==========================================
  
  // 투두 리스트 배열 상태 (id, text, completed 포함 객체)
  const [todos, setTodos] = useState([
    { id: 1, text: "첫번째 할일", completed: false },
    { id: 2, text: "두번째 할일", completed: true },
    { id: 3, text: "세번째 할일", completed: false },
  ]);

  // 사용자가 입력창에 치는 글씨 상태
  const [inputText, setInputText] = useState("");

  // 커스텀 모달(확인창)을 띄우고 지울 Todo의 id를 기억하기 위한 상태
  const [deletingId, setDeletingId] = useState(null);

  // 모달(확인창) 안에서 "다시 묻지 않기 체크박스" 상태
  const [doNotAskAgain, setDoNotAskAgain] = useState(false);

  // 전체 삭제 모달을 띄우고 지울 Todo의 id를 기억하기 위한 상태
  const [deleteAllModal, setDeleteAllModal] = useState(false);


  // ==========================================
  // 2. 함수 (Handler) 선언부
  // ==========================================

  // --- 2-1. 추가 및 수정 관련 기능 ---

  // 할 일 추가 함수
  const handleAddTodo = () => {
    if (inputText.trim() === "") return; // 빈칸 방지
    
    const newTodo = {
      id: Date.now(), // 고유한 아이디용으로 현재 시간 사용
      text: inputText,
      completed: false,
    };
    
    setTodos([...todos, newTodo]); // 기존 배열에 새 할일 덧붙이기
    setInputText(""); // 입력창 비우기
  };

  // 할 일 완료여부 체크박스 토글 함수
  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // --- 2-2. 삭제 관련 기능 ---

  // 할 일 삭제 (휴지통) 버튼을 눌렀을 때: 바로 지우지 않거나 확인창을 띄웁니다.
  const handleDeleteButtonClick = (id) => {
    if (doNotAskAgain) {
      setTodos(todos.filter(todo => todo.id !== id)); // 바로 삭제
    } else {
      setDeletingId(id); // "이 번호(id)의 할 일을 지울래" 라고 기억시킴
    }
  };

  // 모달(확인창) 안에서 '확인'을 눌렀을 때 실제 삭제를 진행하는 함수
  const confirmDelete = () => {
    if (deletingId !== null) {
      setTodos(todos.filter(todo => todo.id !== deletingId)); // 기억해둔 id를 지움
      setDeletingId(null); // 삭제가 끝났으니 모달 닫기
    }
  };

  // 모달(확인창) 안에서 '취소'를 눌렀을 때
  const cancelDelete = () => {
    setDeletingId(null); // 기억해둔 id를 비우면 화면에서 모달이 사라짐
  };

  // 전체 삭제 함수
  const handleDeleteAll = () => {
    setTodos([]);
  };

  return (
    <div className="min-h-screen bg-[#f7f9f6] flex justify-center w-full py-12 px-4 transition-colors duration-500">
      <div className="bg-white w-full max-w-lg p-10 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-green-50/50">
        {/* 헤더 */}
        <h1 className="text-3xl font-[500] text-center mb-8 text-stone-700 tracking-tight">
          오늘의 할 일 🌿
        </h1>

        {/* 입력창 & 버튼 */}
        <div className="flex flex-col gap-3 mb-8">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddTodo();
            }}
            placeholder="마음을 편안하게 해주는 일 한 가지"
            className="w-full bg-stone-50 border-transparent rounded-2xl px-5 py-4 outline-none focus:bg-white focus:border-emerald-200 focus:ring-4 focus:ring-emerald-50 transition-all text-stone-600 font-medium placeholder-stone-400"
          />
          <div className="flex gap-3">
            <button 
              onClick={handleAddTodo}
              className="flex-[2] bg-emerald-400/90 hover:bg-emerald-500 transition-all text-white font-medium px-4 py-3.5 rounded-2xl shadow-sm hover:shadow active:scale-[0.98]"
            >
              추가하기
            </button>
            <button
              onClick={handleDeleteAll}
              className="flex-[1] bg-stone-200 hover:bg-stone-300 transition-all text-stone-600 font-medium px-4 py-3.5 rounded-2xl active:scale-[0.98] whitespace-nowrap"
            >
              모두 비우기
            </button>
          </div>
        </div>

        {/* 할 일 목록 */}
        <ul className="max-h-[400px] overflow-y-auto pr-2 space-y-3 pb-4 scrollbar-hide">
          {todos.length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center justify-center opacity-70">
              <span className="text-5xl mb-4 grayscale opacity-60">☁️</span>
              <p className="text-stone-500 font-medium">여유로운 하루입니다.</p>
            </div>
          ) : (
            todos.map((todo) => (
              <li key={todo.id} className="group flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-stone-100 hover:border-emerald-100/50 hover:shadow-md transition-all duration-300">
                <label className="flex items-center gap-4 cursor-pointer flex-1">
                  <div className="relative flex items-center justify-center">
                    <input 
                      type="checkbox" 
                      checked={todo.completed}
                      onChange={() => handleToggleTodo(todo.id)}
                      className="w-6 h-6 appearance-none border-2 border-stone-200 rounded-full checked:bg-emerald-400 checked:border-emerald-400 transition-colors cursor-pointer" 
                    />
                    {todo.completed && (
                      <svg className="absolute w-4 h-4 text-white pointer-events-none" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-[1.05rem] transition-all duration-500 ${todo.completed ? 'text-stone-300 line-through' : 'text-stone-600'}`}>
                    {todo.text}
                  </span>
                </label>
                <button 
                  onClick={() => handleDeleteButtonClick(todo.id)}
                  className="text-stone-300 hover:text-rose-400 p-2 rounded-xl transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </li>
            ))
          )}
        </ul>
      </div>

      {/* 
        모달(확인창) 추가 구역 
        deletingId에 어떤 숫자(id)가 들어가 있으면 이 모달이 화면에 나타납니다.
      */}
      {deletingId !== null && (
        <div className="fixed inset-0 bg-stone-900/20 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 transition-all duration-300">
          <div className="bg-white p-8 rounded-[2rem] shadow-xl max-w-sm w-full mx-4 animate-in zoom-in-95 duration-300">
            <h3 className="text-xl font-medium mb-3 text-center text-stone-700">비우기</h3>
            <p className="text-stone-500 mb-8 text-center text-sm leading-relaxed">이 할 일을 목록에서<br/>지우시겠어요?</p>
            
            <label className="flex items-center justify-center gap-2 mb-8 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={doNotAskAgain} 
                onChange={(e) => setDoNotAskAgain(e.target.checked)}
                className="w-4 h-4 appearance-none border border-stone-300 rounded checked:bg-stone-500 checked:border-stone-500 transition-colors cursor-pointer"
              />
              <span className="text-stone-500 font-medium text-sm group-hover:text-stone-700 transition-colors">다시 묻지 않기</span>
            </label>

            <div className="flex flex-col gap-2">
              <button 
                onClick={confirmDelete}
                className="w-full py-3.5 text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-2xl transition-all font-medium"
              >
                네, 지울게요
              </button>
              <button 
                onClick={cancelDelete}
                className="w-full py-3.5 text-stone-500 bg-transparent hover:bg-stone-50 rounded-2xl transition-all font-medium"
              >
                조금 더 둘게요
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default TodoList;