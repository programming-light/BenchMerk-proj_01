import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/BMCLlogo.svg'


const Menu = ({setOpen, open}) => {
  return (
    <div className="p-4">
        <img src={logo} alt="" className='w-24 mx-auto' />
        <ul className="mt-6 text-center space-y-3">
          <li onClick={()=>setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
            <NavLink to={"/"} className={({isActive})=>isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400" }>
              Home
            </NavLink>
          </li>
          <li onClick={()=>setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
            <NavLink to={"/projects"} className={({isActive})=>isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400" }>
              Projects
            </NavLink>
          </li>
          <li onClick={()=>setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
            <NavLink to={"/services"} className={({isActive})=>isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400" }>
              Service
            </NavLink>
          </li>
          
          <li onClick={()=>setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
            <NavLink to={"/aboutus"} className={({isActive})=>isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400" }>
            About Us
            </NavLink>
          </li>
          
        

          <li onClick={()=>setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
            <NavLink to={"/blog/name"} className={({isActive})=>isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400" }>
              Blog
            </NavLink>
          </li>
          <li onClick={()=>setOpen(!open)} className="border-b-2 border-gray-200 pb-3">
            <NavLink to={"/contact"} className={({isActive})=>isActive ? "block  font-semibold text-red-600 hover:text-indigo-400" : "block  font-semibold hover:text-indigo-400" }>
              Contact
            </NavLink>
          </li>          
        </ul>
      </div>
  )
}

export default Menu