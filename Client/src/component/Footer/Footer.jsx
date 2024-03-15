import { ImLinkedin } from "react-icons/im"; 
import { FiYoutube } from "react-icons/fi"; 
import { BsInstagram } from "react-icons/bs"; 
import { CiFacebook } from "react-icons/ci"; 
import React from 'react'
import logo from "../../assets/BMCLlogo.svg"
import icon from "../../assets/icon/x.png"
const Footer = () => {
  return (
    <div className='mt-5 pt-10 bg-secondary text-fourth'>
<div className='myContainer grid  lg:grid-cols-5   gap-4  py-3'>
     <div className='w-full col-span-2 '>
     {/* bg-muted */}
<div className="p-4  rounded-lg " >
      <img src={logo} height={100} width={100} 
      
        className=" custom-shadow mx-auto filter-[drop-shadow(30px 10px 4px #ffffff)]"
       />
      <p className="text-primary text-center"><span className="text-thardary">BUILDING </span> FUTURE</p>
</div>
      <p className='text-muted mt-2'>BMCl, a leading construction firm, excels in delivering top-notch projects with a focus on quality and innovation. Renowned for its commitment to excellence, BMCl consistently sets industry benchmarks in construction services.</p>

     </div>
<nav className="place-self-center" >
<h1 className="text-lg font-medium">Navigation</h1>
  
  <ul className='space-y-2 '>
    <li>Our Company </li>
    <li>Our Services </li>
    <li>Our Projects</li>
    <li>About Us</li>
    <li>Contact</li>
  </ul>
</nav>


<div className="place-self-center">
<h1 className="text-lg font-medium">OUR RECENT PROJECTS</h1>
<ul>
  <li>Modern Building</li>
  <li>Interior Concept</li>
  <li>Corporate concept</li>
  <li>Corporate Tower</li>
  <li>Sea side residence</li>
</ul>

</div>
      <div className="place-self-center mx-auto grid-cols-2">
       
    <h1  className="text-center font-bold text-lg">Subscription</h1>
      <div  className=' p-4 '>
  <label >
  <input type="email" className='w-full rounded-full' placeholder='Enter Your Email' />
  </label>
</div>
       <div className="flex flex-wrap gap-5 justify-center text-muted mt-3">

        <CiFacebook  size={30}/><BsInstagram  size={27}/> <img src={icon} className="h-7 filter invert" alt="x" /> <ImLinkedin  size={27}/>
        <FiYoutube  size={27}/>
       </div>
      </div>

     
    
   


</div>

<p  className='border-t p-4  border-primary  text-center '> © {new Date().getFullYear()} - {new Date().getFullYear() + 1} BMCL Company
All rights reserved</p>
    </div>
  )
}

export default Footer