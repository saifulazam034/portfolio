import React, { useState } from "react";
import { FaXmark } from "react-icons/fa6";
import { MdOutlineMenu } from "react-icons/md";
import { Link } from "react-router-dom";
function Navbar() {
    const[itemMenu, SetMenu]= useState(false)
  return (
    <>
      <div className="max-w-screen-2xl contianer mx-auto px-6 md:px-20 shadow h-12  fixed left-0 right-0 top-0 ">
        <div className=" flex justify-between items-center">
          <div className="flex space-x-2">
            <img src="/saif.jpg" alt="" className="w-10 h-10 rounded-full " />
            <h1 className="text-xl font-semibold">
              SAIF<span className="text-pink-500 text-2xl">UL</span>
              <p className="text-sm">Web Developer</p>
            </h1>
          </div>
            <div className="">
              <ul className="hidden md:flex space-x-8 ">
                <li className="hover:scale-105">
                  <a
                    className="font-semibold  duration-300 cursor-pointer"
                    href="#home"
                  >
                    Home
                  </a>{" "}
                </li>
                <li className="hover:scale-105">
                  <a
                    className="font-semibold   duration-300 cursor-pointer"
                    href="#about"
                  >
                    About
                  </a>{" "}
                </li>
                <li className="hover:scale-105">
                  {" "}
                  <a
                    className="font-semibold  duration-300 cursor-pointer"
                    href="#portfolio"
                  >
                    Portfolio
                  </a>
                </li>
                <li className="hover:scale-105">
                  <a
                    className="font-semibold   duration-300 cursor-pointer"
                    href="#experience"
                  >
                  Experience
                  </a>
                </li>
                <li className="hover:scale-105">
                  <a
                    className="font-semibold   duration-300 cursor-pointer"
                    href="#contact"
                  >
                    Contact
                  </a>
                </li>
              </ul>
                </div>
                 <div className="md:hidden">
                {
                    itemMenu ?<FaXmark onClick={()=>SetMenu(!itemMenu)} className="text-2xl"/>: <MdOutlineMenu onClick={()=>SetMenu(!itemMenu)} className="text-2xl"  />

                }
            </div>
            </div>
           
            <div className="bg-amber-100">
                {
                    itemMenu  &&(
                        <ul className=" gap-6 h-screen flex-col flex items-center justify-center md:hidden text-2xl"> 
                <li className="hover:scale-105">
                  <a onClick={()=>SetMenu(!itemMenu)}
                    className="font-semibold  duration-300 cursor-pointer"
                    href="#home"
                  >
                    Home
                  </a>{" "}
                </li>
                <li className="hover:scale-105">
                  <a onClick={()=>SetMenu(!itemMenu)}
                    className="font-semibold   duration-300 cursor-pointer"
                    href="#about"
                  >
                    About
                  </a>{" "}
                </li>
                <li className="hover:scale-105">
                  {" "}
                  <a onClick={()=>SetMenu(!itemMenu)}
                    className="font-semibold  duration-300 cursor-pointer"
                    href="#portfolio"
                  >
                    Portfolio
                  </a>
                </li>
                <li className="hover:scale-105">
                  <a onClick={()=>SetMenu(!itemMenu)}
                    className="font-semibold   duration-300 cursor-pointer"
                   href="#experience"
                  >
                    Experience
                  </a>
                </li>
                <li className="hover:scale-105">
                  <a onClick={()=>SetMenu(!itemMenu)}
                    className="font-semibold   duration-300 cursor-pointer"
                    href="#contact"
                  >
                    Contact
                  </a>
                </li>
              </ul>

                    )
                }
              
            </div>
      </div>
    </>
  );
}

export default Navbar;
