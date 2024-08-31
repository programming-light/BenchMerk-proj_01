import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import Menu from './Menu'
import { IoMdClose } from "react-icons/io";

import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import logo from '../../assets/BMCLlogo.svg'
import { useSelector } from 'react-redux';
import LazyImage from '../LazyLoader/LazyImage';
const Header = () => {
  const { user } = useSelector((state) => state.authSlice);
  const [open, setOpen] = useState(false)
  const [scroll, setScroll] = useState(false)
  const [ar, setAr] = useState(false)

  const path = window.location.pathname;
  useEffect(() => {
    if (path === "/") {
      setAr(false)
    } else {
      setAr(true)
    }
  }, [path === "/"])

  const onChange = () => {
    if (window.scrollY >= 90) {
      setScroll(true)
    } else {
      setScroll(false)
    }
  }
  window.addEventListener("scroll", onChange)

  return (
    <div className={` ${scroll ? " bg-slate-200 fixed  shadow pb-2 duration-200 transition-all" : `${!ar ? "fixed" : "relative"}`}  z-[9999] top-0 left-0 w-full duration-200 transition-all `}>
      <div className="relative container max-w-[1170px] mx-auto">
        <div className="flex justify-between items-center  px-2">
          <div className="relative  bg-white px-2 py-2 rounded-b-full">
            <LazyImage src={logo} alt="" className='h-12 bg-transparent w-18' />
          </div>

          <ul className={`${scroll ? "text-black" : `${!ar ? "text-white" : "text-black"}`} hidden md:flex items-center md:gap-10`}>

            <NavLink to={"/"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"} onClick={() => setAr(false)} >
              Home
            </NavLink>
            <NavLink onClick={() => setAr(true)} to={"/projects"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
              Projects
            </NavLink >
            <NavLink onClick={() => setAr(true)} to={"/services"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
              Services
            </NavLink >
            <NavLink onClick={() => setAr(true)} to={"/aboutus"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
              About Us
            </NavLink >
            <NavLink onClick={() => setAr(true)} to={"/blog/name"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
              Blog
            </NavLink >
            <NavLink onClick={() => setAr(true)} to={"/contact"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
              Contact
            </NavLink >
            {user?.name &&
              <NavLink to={"/dashboard/home"} className={"block  font-semibold text-fourth hover:text-muted border-2 border-primary hover:border-thardary px-4 py-2 rounded-full bg-primary "}>
                Dashboard
              </NavLink >}
          </ul>
          {!open ? <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-primary "
            id="open-sidebar"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button> : <IoMdClose
            onClick={() => setOpen(!open)}
            className='w-10 h-10 text-thardary p-2  bg-fourth rounded-full shadow-md relative z-[999]  ' />}

        </div>
      </div>
      <div
        className={`fixed md:hidden top-0 bg-muted w-full text-secondary min-h-screen overflow-y-auto transition-transform transform
   ${open ? "translate-x-0" : "-translate-x-full"} ease-in-out duration-300"
  id="sidebar`}
      >
        {/* Your Sidebar Content */}
        <Menu setOpen={setOpen} open={open} />
      </div>
    </div>
  )
}

export default Header

{/* <div className={`fixed ${scroll && "bg-black/50"} w-full  py-2`}>
<div className="container max-w-[1170px] mx-auto">
  <div className="flex justify-between items-center py-4 px-2">
    <img src="https://anpsthemes.com/constructo-demo-3/wp-content/uploads/2015/03/constructo-logo-yelow1.png" alt="" />

    <ul className=" flex gap-10">
  
    <Link to={"/home"} className="block text-white font-semibold hover:text-indigo-400">
      Home
    </Link>            
    <Link to={"/about"} className="block text-white font-semibold hover:text-indigo-400">
      About
    </Link>            
    <Link to={"/Services"} className="block text-white font-semibold hover:text-indigo-400">
      Services
    </Link>            
    <Link to={"/Contact"} className="block text-white font-semibold hover:text-indigo-400">
      Contact
    </Link>  
</ul>
    <button
      onClick={()=> setOpen(!open)}
      className="md:hidden text-gray-500 hover:text-gray-600"
      id="open-sidebar"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 6h16M4 12h16M4 18h16"
        />
      </svg>
    </button>
   
  </div>
</div>
<div
  className={`absolute bg-gray-800 text-white w-56 min-h-screen overflow-y-auto transition-transform transform
   ${open ? "translate-x-0" : "-translate-x-full"} ease-in-out duration-300"
  id="sidebar`}
>
  {/* Your Sidebar Content */}
//   <Menu />
// </div>
// </div>   */}