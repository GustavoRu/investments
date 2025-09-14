import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 text-center mb-6">
          🚀 Learning Stack
        </h1>
        
        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">⚡</span>
            <span className="text-gray-700">Vite</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">📘</span>
            <span className="text-gray-700">TypeScript</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🐻</span>
            <span className="text-gray-700">Zustand</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🎨</span>
            <span className="text-gray-700">Tailwind CSS</span>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={() => {setCount(count + 1); console.log("Holis")}}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            Contador: {count}
          </button>
          
          <p className="text-gray-600 text-sm mt-4">
            ¡Tailwind CSS está funcionando! 🎉
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
