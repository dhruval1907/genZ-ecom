import React from 'react'
import { BsBox } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { BiSupport } from "react-icons/bi";

const Home2 = () => {
    return (
        <div className='h-screen w-full ' style={{ padding: "2rem 6rem" }}>
            <div className="cards flex gap-10 h-20">
                <div className="card w-1/2  gap-5  h-full flex items-start" style={{ padding: "0.5rem" }}>
                    <BsBox className='h-10 w-10' />
                    <div className='text-xl'>
                        <h4>Free shipping</h4>
                        <h4>Free shipping for order above $180</h4>
                    </div>
                </div>
                <div className="card w-1/2 gap-5  h-full flex items-start" style={{ padding: "0.5rem" }}>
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
        </div>
    )
}

export default Home2