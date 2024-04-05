import React from 'react'

const Banner = () => {
  return (
    <div className="bg-[url('https://i.ibb.co/PYrqH33/qote.jpg')] bg-center bg-cover bg-no-repeat">
        
  <div className="max-w-[1170px] mx-auto w-full flex md:flex-row flex-col items-center justify-between px-12 pt-10 pb-28">
    <p className="text-xl text-white md:pb-0 pb-10">
      FAST AND RELIABLE SERVICE FOR YOUR PROJECT OR A QUICK FIX, WE DO IT ALL!
    </p>
    <a href='/about' className=" text-nowrap px-4 py-2 bg-black hover:bg-primary border-thardary hover:border text-white font-light text-2xl rounded-md">
      Get a quote
    </a>
  </div>
</div>

  )
}

export default Banner