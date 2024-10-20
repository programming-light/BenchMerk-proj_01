import React from 'react'
import { Link } from 'react-router-dom'

const Banner = () => {
  return (
    <div className="mt-10 bg-[url('https://i.ibb.co/p41sJ0M/QOUTEBANNER.webp')] bg-center bg-cover bg-no-repeat">

      <div className="aos  max-w-[1170px] mx-auto w-full flex md:flex-row flex-col items-center justify-between px-12 pt-10 pb-28">
        <p className="text-xl text-center md:text-left text-white md:pb-0 pb-10 mt-7"
          data-aos="fade-right"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
        >
          FAST AND RELIABLE SERVICE FOR YOUR PROJECT OR A QUICK FIX, WE DO IT ALL!
        </p>
        <Link
          data-aos="fade-left"
          data-aos-offset="300"
          data-aos-easing="ease-in-sine"
          to='/aboutus' className="mt-7 rounded-md text-nowrap font-semibold bg-thardary px-10 py-3 text-fourth text-center hover:bg-primary border-2 hover:border-thardary transition-all duration-200 text-xl">
          Get a quote
        </Link>
      </div>
    </div>

  )
}

export default Banner