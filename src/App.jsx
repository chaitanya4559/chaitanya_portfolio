import React from 'react'
import HomeScreen from './screens/HomeScreen'

function App() {
  return (
    <div className="w-full min-h-screen bg-[#a93608] text-white selection:bg-[#ff5500] selection:text-white antialiased font-manrope">
      <main className="w-full h-full">
        <HomeScreen />
      </main>
    </div>
  )
}

export default App
