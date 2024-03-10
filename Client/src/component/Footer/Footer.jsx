import { ImLinkedin } from "react-icons/im"; 
import { FiYoutube } from "react-icons/fi"; 
import { BsInstagram } from "react-icons/bs"; 
import { CiFacebook } from "react-icons/ci"; 
import React from 'react'
import logo from "../../assets/BMCLlogo.svg"
import icon from "../../assets/icon/x.png"
const Footer = () => {
  return (
    <div className='my-5 py-10 bg-primary-foreground text-secondary'>
<div className='myContainer grid grid-cols-4    '>
     <div className='w-full border-r border-b p-4 border-primary'>

      <img src={logo} height={100} width={100} />
     </div>
<nav className='col-span-2 border-r border-b p-4 border-primary '>
  <ul className='flex flex-wrap gap-3 justify-center text-lg font-medium'>
    <link>Our Company </link>
    <li>Our Services </li>
    <li>Our Projects</li>
    <li>About Us</li>
    <li>Contact</li>
  </ul>
</nav>
      <div className='border-b p-4 border-primary flex flex-wrap gap-5 justify-center text-primary'>
        <CiFacebook  size={40}/><BsInstagram  size={40}/> <img src={icon} className="h-10" alt="x" /> <ImLinkedin  size={40}/>
        <FiYoutube  size={40}/>
      </div>

     
     <p  className='border-r p-4 border-primary '>© 2024 BMCL Company
All rights reserved</p>
      <p className='col-span-2 border-r p-4 border-primary h-40'>BMCl, a leading construction firm, excels in delivering top-notch projects with a focus on quality and innovation. Renowned for its commitment to excellence, BMCl consistently sets industry benchmarks in construction services.</p>

<div className='p-4 border-primary'>
  <label >
    Subscription
  <input type="email" className='w-full rounded-full' placeholder='Enter Your Email' />
  </label>
</div>
</div>
    </div>
  )
}

export default Footer