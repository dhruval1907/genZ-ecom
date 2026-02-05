import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Home2 from './pages/Home2'

const App = () => {
  return (
    <div className='h-screen w-full text-black'>
      <Navbar />
      <Home />
      <Home2/>
    </div>
  )
}

export default App