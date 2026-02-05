import React from 'react'
import img from "../assets/home2_1.png";
import { BsBox } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { BiSupport } from "react-icons/bi";

const Home2 = () => {
    return (
        <div className='h-[90%] w-full ' style={{ padding: "2rem 6rem" }}>
            <div className="cards flex gap-10 h-20">
                <div className="card w-1/3  gap-5  h-full flex items-start" style={{ padding: "0.5rem" }}>
                    <BsBox className='h-10 w-10' />
                    <div className='text-xl'>
                        <h4>Free shipping</h4>
                        <h4>Free shipping for order above $180</h4>
                    </div>
                </div>
                <div className="card w-1/3 gap-5  h-full flex items-start" style={{ padding: "0.5rem" }}>
                    <MdOutlinePayment className='h-10 w-10' />
                    <div className='text-xl'>
                        <h4>Flexible Payment</h4>
                        <h4>Multiple seecure payment option</h4>
                    </div>
                </div><div className="card w-1/3  gap-5  h-full flex items-start" style={{ padding: "0.5rem" }}>
                    <BiSupport className='h-10 w-10' />
                    <div className='text-xl'>
                        <h4>24×7 Service</h4>
                        <h4>We support online all days</h4>
                    </div>
                </div>
            </div>
            {/* products cardssss */}
            <div className='product-card flex justify-around  w-full h-[80%]  ' style={{ marginTop: '3rem' }}>
                <div className='left-div w-[30%] bg-[#F6F6F6] rounded-2xl' style={{ padding: "1rem" }}>
                    <h1>👟 Sneakers</h1>
                    <p>
                        Running Sneakers <br />
                        Casual Sneakers <br />
                        High-Top Sneakers <br />
                        Low-Top Sneakers <br />
                        Sports Sneakers <br />
                        Chunky Sneakers <br />
                        Slip-On Sneakers <br />
                        Street Style Sneakers <br />
                    </p>
                    <div className=''>
                        <img src={img} alt="" />
                    </div>
                </div>
                <div className='right-div w-[30%] flex flex-col justify-between '>
                    <div className='w-full h-[45%] bg-[#F6F6F6]  rounded-2xl'>
                    </div>
                    <div className='w-full h-[45%] bg-[#F6F6F6]  rounded-2xl'></div>
                </div>
            </div>
        </div>
    )
}

export default Home2