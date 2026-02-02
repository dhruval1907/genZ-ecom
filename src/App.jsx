import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'

const App = () => {
  return (
    <div className='h-screen w-full text-black'>
      <Navbar />
      <Home />
    </div>
  )
}

export default App