import React from 'react'
import logo from "../../public/home-.png";


const Home = () => {
    return (
        <div className='h-[87%] w-full home flex  items-start ' style={{ padding: "6rem" }}>
            <div className='h-full w-1/2 '>
                <div className='bg-[#eccccc] w-fit rounded-full' style={{ padding: "0.8rem" }}>
                    <h1 className='text-xl'>🧢 Streetwear That Speaks</h1>
                </div>
                <br /> <br />
                <p className='text-6xl' style={{ marginBottom: "0.5rem" }}>Express</p>
                <p className='text-7xl'>Who You Are</p>
                <p className='w-[80%] text-2xl' style={{ marginTop: "1.5rem" }}>Premium fits. Everyday comfort.
                    Designed for hustle, hangouts, and everything in between.</p>
                <div className='flex w-[60%] justify-between h-10' style={{ marginTop: "3.5rem" }}>
                    <button className='bg-teal-600 text-white text-xl rounded-2xl flex justify-center items-center ' style={{ padding: "2rem 3rem", whiteSpace: "nowrap" }}>Shop now</button>
                    <button className='bg-teal-600 text-white text-xl rounded-2xl flex justify-center items-center ' style={{ padding: "2rem 3rem", whiteSpace: "nowrap" }}>View all products</button>
                </div>
            </div>
            <div className='w-1/2 h-full bg-teal-400/20 rounded-2xl flex items-center justify-center'>
                <img src={logo} alt="" className='object-cover w-[60%] h-full ' />
            </div>
        </div>
    )
}

export default Home