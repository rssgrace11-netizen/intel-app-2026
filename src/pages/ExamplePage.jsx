import React from 'react'
import Like from '../components/Like'
import Counter from '../components/Counter'
import UserCard from '../components/UserCard'
import NameCard from '../components/NameCard'

function ExamplePage() {
  return (
    <div className="flex flex-col items-center gap-12 py-12 px-4 w-full">
        <h1 className="text-3xl font-[500] text-stone-700 tracking-tight">다양한 예제 모음 🌿</h1>
        <div className="flex flex-wrap justify-center items-start gap-8 w-full max-w-6xl">
            <Like />
            <Counter />
            <UserCard />
            <NameCard />
        </div>
    </div>
  )
}

export default ExamplePage