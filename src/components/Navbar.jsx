import React from 'react'
import logo from "../../public/logo.jpg";
const Navbar = () => {
    return (
        <div className='' style={{ padding: "1rem" }}>
            <div className='flex items-center justify-around min-h-20 w-full ' style={{ paddingLeft: "1rem" }}>
                <div className='flex w-full h-full items-center justify-between'>
                    <div className='flex w-[60%] h-full justify-between'>
                        <div className='logo'>
                            <img src={logo} alt="" className='h-30 w-40' />
                        </div>
                        <div className='links flex gap-3 items-center '>
                            <a href="" >Home</a>
                            <a href="">Shop</a>
                            <a href="">Categories</a>
                            <a href="">About us</a>
                            <a href="">Contact us</a>
                            <a href="">Blog</a>
                        </div>
                    </div>
                    <div className='w-[30%] bg-red-500 h-full'>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar