import React from 'react';
import DesignSystemPage from './pages/DesignSystemPage';
import TeamPage from './pages/TeamPage';
import Header from './components/Header';
import Footer from './components/Footer';
import Example from './components/Example';
import Counter from './components/Counter';
import ExampleInput from './components/ExampleInput';
import NameCard from './components/NameCard';
import TodoPage from './components/TodoPage';
import ExamplePage from './pages/ExamplePage';
import NotFoundPage from './pages/NotFoundPage';
import { Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <div className="min-h-screen bg-[#f7f9f6] transition-colors duration-500 flex flex-col">
      {/* 🔴 네비게이션 헤더 메뉴 */}
      <Header />

      {/* 🔴 각 주소에 맞는 컴포넌트가 렌더링되는 영역 */}
      <main className="flex-1 w-full flex flex-col items-center">
        <Routes>
          <Route path="/" element={<TeamPage />} />
          <Route path="/todo" element={<TodoPage />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/example" element={<ExamplePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      {/* 🔴 푸터 */}
      <Footer />
    </div>
  )
}

export default App;