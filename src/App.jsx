import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Home2 from './pages/Home2'
import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

const App = () => {


  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      smoothTouch: false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

return (
  <div className='h-screen w-full text-black'>
    <Navbar />
    <Home />
    <Home2 />
  </div>
)
}

export default App