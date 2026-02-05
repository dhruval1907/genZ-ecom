import React, { useState } from 'react'
import logo from "../../public/logo.jpg";
import { CiSearch } from "react-icons/ci";
import { FcLikePlaceholder } from "react-icons/fc";
import { MdOutlineLocalGroceryStore } from "react-icons/md";
import { CgProfile, CgMenu, CgClose } from "react-icons/cg";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (
        <div >
            <div className="flex items-center justify-around min-h-20 w-full px-4">
                <div className="flex w-full h-full items-center justify-between">

                    {/* LEFT SECTION */}
                    <div className="flex w-full md:w-[65%] lg:w-[60%] h-full justify-between items-center">

                        {/* Logo */}
                        <div className="logo">
                            <img src={logo} alt="" className="h-20 md:h-30 w-auto md:w-40 lg:w-35   " />
                        </div>

                        {/* Links (desktop same UI) */}
                        <div className="links hidden md:flex gap-7 items-center font-semibold text-lg">
                            <a href="">Home</a>
                            <a href="">Shop</a>
                            <a href="">Categories</a>
                            <a href="">About us</a>
                            <a href="">Contact us</a>
                            <a href="">Blog</a>
                        </div>
                    </div>

                    {/* RIGHT ICONS (same UI) */}
                    <div className="w-auto md:w-[30%] justify-center h-full flex items-center text-xl">
                        <div
                            className="h-full flex items-center rounded-full gap-6 md:gap-12 buttons"
                            style={{ padding: "1rem" }}
                        >
                            <CiSearch />
                            <FcLikePlaceholder />
                            <MdOutlineLocalGroceryStore />
                            <CgProfile />

                            {/* Mobile Menu Button */}
                            <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
                                {open ? <CgClose /> : <CgMenu />}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* MOBILE LINKS (same text, toggle only) */}
            {open && (
                <div className="md:hidden flex flex-col gap-4 px-6 py-4 font-semibold text-lg">
                    <a href="">Home</a>
                    <a href="">Shop</a>
                    <a href="">Categories</a>
                    <a href="">About us</a>
                    <a href="">Contact us</a>
                    <a href="">Blog</a>
                </div>
            )}
        </div>
    );
};

export default Navbar;
