import { ImLinkedin } from "react-icons/im";
import { FiYoutube } from "react-icons/fi";
import { CiFacebook } from "react-icons/ci";
import React from 'react'
import logo from "../../assets/BMCLlogo.svg"
import icon from "../../assets/icon/x.png"
import { Link } from "react-router-dom";
import LazyImage from "../LazyLoader/LazyImage";
const Footer = () => {
  return (
    <div className='mt-5 pt-10 bg-secondary text-fourth'>

      <div className='myContainer grid md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 items-start justify-center text-center md:text-start gap-6 py-3'>
        <div className='w-full md:col-span-2  align-top '>
          <div className="p-4  rounded-lg " >
            <LazyImage src={logo}
              className=" custom-shadow mx-auto bg-transparent h-28 w-28"
            />
            <p className="text-primary text-center"><span className="text-thardary">BUILDING </span> FUTURE</p>
          </div>
          <p className='text-muted mt-2'>BENCHMARK (BMCl) - bconsbd, a leading construction firm, excels in delivering top-notch projects with a focus on quality and innovation. Renowned for its commitment to excellence, BMCl consistently sets industry benchmarks in construction services.</p>

        </div>
        <nav className="" >
          <h1 className="text-lg font-medium  border-b-2 border-primary mb-2">Navigation</h1>

          <ul className='space-y-2 '>
            <li><Link rel="canonical" to="/aboutus">Our Company </Link></li>
            <li><Link rel="canonical" to="/projects">Our Projects</Link></li>
            <li><Link rel="canonical" to="/services">Our Services</Link> </li>
            <li><Link rel="canonical" to="/aboutus">About Us</Link></li>
            <li><Link rel="canonical" to="/contact">Contact</Link></li>
            <li><Link rel="canonical" to="/privacy-policy">Privacy Policy</Link></li>
          </ul>
        </nav>


        <div className="">
          <h1 className="text-lg font-medium border-b-2 border-primary mb-2"><Link rel="canonical" to="/projects">OUR RECENT PROJECTS</Link></h1>
          <ul className="space-y-2">
            <li><Link rel="canonical" to="/projects">Modern Building</Link></li>
            <li><Link rel="canonical" to="/projects">Interior Concept</Link></li>
            <li><Link rel="canonical" to="/projects">Corporate concept</Link></li>
            <li><Link rel="canonical" to="/projects">Corporate Tower</Link></li>
            <li><Link rel="canonical" to="/projects">Sea side residence</Link> </li>
          </ul>

        </div>
        <div className=" mx-auto md:col-span-2 lg:col-span-4  2xl:col-span-1">

          <h1 className="text-center font-bold text-lg ">Subscription</h1>
          <div className=' p-4 '>
            <div className='relative mx-auto w-full '>
              {/* Subscribe Email */}
              <input required className='pl-4 h-10 w-full  lg:w-80 text-[10px] md:text-base md:max-w-[400px] bg-transparent border-2 border-primary focus:outline-thardary rounded-full' type="email" placeholder='Enter Your Email' />
              {/* Subscribe button */}
              <button className='absolute -top-4  right-0 drop-shadow-md transition-all duration-200 border-2 border-primary px-2 text-fourth sm:px-5 rounded-full text-lg font-bold py-1 mt-4 bg-primary  hover:bg-red-700 ' type="submit">Subscribe</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-5 justify-center items-center text-muted mt-3">

            <Link to={"https://www.facebook.com/bmclbd/"}><CiFacebook size={33} /></Link>
            <Link to={"https://www.linkedin.com/company/benchmark-consultants-bd/"}><ImLinkedin size={27} /></Link>
            {/* <Link to={"https://www.linkedin.com/company/benchmark-consultants-bd/"}><LazyImage src={icon} className="h-7 bg-transparent filter invert" alt="x" /></Link> */}
            {/* <Link to={"https://www.linkedin.com/company/benchmark-consultants-bd/"}><BsInstagram  size={27}/> </Link> */}
            <Link to={"https://www.youtube.com/@bconsbd"}> <FiYoutube size={33} /></Link>


          </div>
        </div>






      </div>

      <p className='border-t p-4  border-primary  text-center '> © {new Date().getFullYear()} - {new Date().getFullYear() + 1} BMCL Company
        All rights reserved</p>
    </div>
  )
}

export default Footer