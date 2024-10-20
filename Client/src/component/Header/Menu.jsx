import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/BMCLlogo.webp'
import LazyImage from '../LazyLoader/LazyImage'


const Menu = ({ setOpen, open, user }) => {
  return (
    <div className="">
      <LazyImage src={logo} alt="benchmark bconsbd -  Logo" className='w-24 mx-auto bg-white  shadow-md mb-2 rounded-b-full p-2' />
      <ul className="mt-4 text-center space-y-3 p-4">
        <li onClick={() => setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
          <NavLink to={"/"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
            Home
          </NavLink>
        </li>
        <li onClick={() => setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
          <NavLink to={"/projects"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
            Projects
          </NavLink>
        </li>
        <li onClick={() => setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
          <NavLink to={"/services"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
            Service
          </NavLink>
        </li>

        <li onClick={() => setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
          <NavLink to={"/aboutus"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
            About Us
          </NavLink>
        </li>


        <li onClick={() => setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
          <NavLink to={"/contact"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
            Contact
          </NavLink>
        </li>

        {user?.name && <li onClick={() => setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
          <NavLink to={user?.role === 'admin' ? "/dashboard/home" : "/dashboard/profile"} className={({ isActive }) => isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400"}>
            Dashboard
          </NavLink>
        </li>}
      </ul>
    </div>
  )
}

export default Menu