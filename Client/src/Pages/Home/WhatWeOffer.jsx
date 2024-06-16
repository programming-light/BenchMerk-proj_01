import React, { useState } from 'react'
import { ImCheckboxChecked } from "react-icons/im";


const WhatWeOffer = () => {
    const [tab, setTab] = useState("construction")
  return (
    <section className='max-w-[1170px] mx-auto md:py-10 '>
      <div className="flex  flex-col  md:flex-row md:gap-10 md:overflow-hidden aos">
        {/* ------ Side Tab ------ */}
        <div data-aos="fade-right"  data-aos-delay="50"
     data-aos-anchor-placement="center-bottom" className="w-full font-semibold md:px-0 px-5 md:w-1/3 relative z-50 bg-fourth">
      <ul className='border md:border-l-0  flex md:block flex-wrap '>
        <li onClick={()=>setTab("construction")} className={`${tab === "construction" && "border-x-[8px] md:border-r-0 border-x-thardary text-red-600 border-t bg-muted font-bold"} cursor-pointer hover:text-thardary border-b py-5 md:text-right px-16 text-center w-full`}>Construction  </li>
        <li onClick={()=>setTab("renovations")} className={`${tab === "renovations" && "border-x-[8px] md:border-r-0 border-x-thardary text-red-600 bg-muted font-bold"} cursor-pointer hover:text-thardary border-b py-5 md:text-right px-16 text-center w-full`}>Renovations</li>
        <li onClick={()=>setTab("consulting")} className={`${tab === "consulting" && "border-x-[8px] md:border-r-0 border-x-thardary text-red-600 bg-muted font-bold"} cursor-pointer hover:text-thardary border-b py-5 md:text-right px-16 text-center w-full`}>Consulting</li>
        <li onClick={()=>setTab("architectural")} className={`${tab === "architectural" && "border-x-[8px] md:border-r-0 border-x-thardary text-red-600 bg-muted font-bold"} cursor-pointer hover:text-thardary border-b py-5 md:text-right px-16 text-center w-full`}>Architectural</li>
        <li onClick={()=>setTab("planning")} className={`${tab === "planning" && "border-x-[8px] md:border-r-0 border-x-thardary text-red-600 bg-muted font-bold"} cursor-pointer hover:text-thardary border-b py-5 md:text-right text-center px-16 w-full`}>Planning</li>
     
        
      </ul>
        </div>
    {/* -------- Tab Content ------- */}
    {tab === "construction" && <div className={`relative transition transform  duration-300 ${tab === "construction" ? "translate-y-0" : "-translate-y-full"} md:w-2/3 flex flex-col md:flex-row gap-8 md:px-0 px-5 md:mb-0 mb-10`} > <Construction /> </div>} 
    {tab === "renovations" && <div className={`relative transition transform  duration-300 ${tab === "renovations" ? "translate-y-0" : "-translate-y-full"} md:w-2/3 flex flex-col md:flex-row gap-8 md:px-0 px-5 md:mb-0 mb-10`} > <Renovation /> </div>}
    {tab === "consulting" && <div className={`relative transition transform  duration-300 ${tab === "consulting" ? "translate-y-0" : "-translate-y-full"} md:w-2/3 flex flex-col md:flex-row gap-8 md:px-0 px-5 md:mb-0 mb-10`} > <Consulting /> </div>}
    {tab === "architectural" && <div className={`relative transition transform  duration-300 ${tab === "architectural" ? "translate-y-0" : "-translate-y-full"} md:w-2/3 flex flex-col md:flex-row gap-8 md:px-0 px-5 md:mb-0 mb-10`} > <Archetectural /> </div>}
    {tab === "planning" && <div className={`relative transition transform  duration-300 ${tab === "planning" ? "translate-y-0" : "-translate-y-full"} md:w-2/3 flex flex-col md:flex-row gap-8 md:px-0 px-5 md:mb-0 mb-10`} > <Planning /> </div>}
      </div>
    </section>
  )
}

export default WhatWeOffer


const Construction = () => {
  return (
    <div className='aos flex gap-5 mt-3 flex-col justify-center sm:flex-row'>
    
      <div data-aos="fade-right"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className="w-full md:w-2/3 md:justify-start">               
          <h2 className='text-lg font-semibold mb-4 uppercase'>Construction</h2>
          <ul>
            <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Wooden Houses</li>
            <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Brick construction</li>
            <li className='flex text-sm gap-4 mb-2 items-center'> <ImCheckboxChecked /> Metal works</li>
            
          </ul>
          <p className='text-justify text-sm text-gray-500 mt-10 leading-7'>With precision and expertise, our construction team brings dreams to life, crafting each structure with care and attention to detail. From laying the foundation to erecting the final frame, we ensure that every aspect of the build meets the highest standards of quality and craftsmanship.</p>          
        </div>      
      <div data-aos="fade-left"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className=" w-full md:w-1/3">
        <img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/11/worker2.jpg" alt="" />
        <h2 className='text-lg font-semibold my-3 uppercase'>Construction</h2>
        <p className='text-sm text-gray-500 leading-7'>With precision and expertise, our construction team brings dreams to life, crafting each structure with care and attention to detail.</p>
      </div>    
    </div>
  )
}

const Renovation = () => {
  return (
    <div className='aos flex gap-5 mt-3 flex-col justify-center sm:flex-row'>    
    <div data-aos="fade-right"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className="w-full md:w-2/3 md:justify-start">               
        <h2 className='text-lg font-semibold mb-4 uppercase'>Renovation</h2>
        <ul>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Wooden Houses</li>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Brick construction</li>
          <li className='flex text-sm gap-4 mb-2 items-center'> <ImCheckboxChecked /> Metal works</li>
          
        </ul>
        <p className='text-justify text-sm text-gray-500 mt-10 leading-7'>Breathing new life into spaces, our renovation services reimagine the possibilities of existing structures. Whether it's revamping a historic building or modernizing a tired interior, we blend innovation with preservation to create spaces that inspire and delight. </p>          
      </div>      
    <div data-aos="fade-left"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className=" w-full md:w-1/3">
      <img src="https://i.ibb.co/JQyh6Bf/image.png" alt="" />
      <h2 className='text-lg font-semibold my-3 uppercase'>Renovation</h2>
      <p className='text-sm text-gray-500 leading-7'>Breathing new life into spaces, our renovation services reimagine the possibilities of existing structures.</p>
    </div>    
  </div>
  )
}

const Consulting = () => {
  return (
    <div className='aos flex gap-5 mt-3 flex-col justify-center sm:flex-row'>    
    <div data-aos="fade-right"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className="w-full md:w-2/3 md:justify-start">               
        <h2 className='text-lg font-semibold mb-4 uppercase'>Consulting</h2>
        <ul>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Wooden Houses</li>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Brick construction</li>
          <li className='flex text-sm gap-4 mb-2 items-center'> <ImCheckboxChecked /> Metal works</li>
          
        </ul>
        <p className='text-justify text-sm text-gray-500 mt-10 leading-7'>Guiding clients through every stage of their project journey, our consulting services offer expert advice and strategic insight. From initial concept development to final execution, we provide tailored solutions to meet the unique needs and aspirations of each client.</p>          
      </div>      
    <div data-aos="fade-left"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className=" w-full md:w-1/3">
      <img src="https://i.ibb.co/j8PLLhK/image.png" alt="" />
      <h2 className='text-lg font-semibold my-3 uppercase'>Consulting</h2>
      <p className='text-sm text-gray-500 leading-7'>Guiding clients through every stage of their project journey, our consulting services offer expert advice and strategic insight.</p>
    </div>    
  </div>
  )
}

const Archetectural = () => {
  return (
    <div className='aos flex gap-5 mt-3 flex-col justify-center sm:flex-row'>    
    <div data-aos="fade-right"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className="w-full md:w-2/3 md:justify-start">               
        <h2 className='text-lg font-semibold mb-4 uppercase'>Archetectural</h2>
        <ul>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Wooden Houses</li>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Brick construction</li>
          <li className='flex text-sm gap-4 mb-2 items-center'> <ImCheckboxChecked /> Metal works</li>
          
        </ul>
        <p className='text-justify text-sm text-gray-500 mt-10 leading-7'>Nestled amidst the urban hustle, this architectural gem stands as a beacon of modernity and sophistication. Its sleek lines and minimalist design exude an air of understated elegance, inviting all who enter to bask in its serene ambiance. From the crisp facade of glass and steel to the meticulously curated interiors, every element whispers of refined luxury and timeless style. Welcome to a space where form meets function, and beauty knows no bounds.</p>          
      </div>      
    <div data-aos="fade-left"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className=" w-full md:w-1/3">
      <img src="https://i.ibb.co/Tt8MjBZ/image.png" alt="" />
      <h2 className='text-lg font-semibold my-3 uppercase'>Archetectural</h2>
      <p className='text-sm text-gray-500 leading-7'>Nestled amidst the urban hustle, this architectural gem stands as a beacon of modernity and sophistication. </p>
    </div>    
  </div>
  )
}

const Planning = () => {
  return (
    <div className='aos flex gap-5 mt-3 flex-col justify-center sm:flex-row'>    
    <div data-aos="fade-right"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className="w-full md:w-2/3 md:justify-start">               
        <h2 className='text-lg font-semibold mb-4 uppercase'>Planning</h2>
        <ul>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Wooden Houses</li>
          <li className='flex text-sm gap-4 mb-2 items-center'><ImCheckboxChecked /> Brick construction</li>
          <li className='flex text-sm gap-4 mb-2 items-center'> <ImCheckboxChecked /> Metal works</li>
          
        </ul>
        <p className='text-justify text-sm text-gray-500 mt-10 leading-7'>At the heart of every successful project lies meticulous planning. Our team of planners leverages experience and foresight to design comprehensive strategies that optimize resources, mitigate risks, and ensure seamless execution from start to finish.</p>          
      </div>      
    <div data-aos="fade-left"  data-aos-delay="200"
     data-aos-anchor-placement="center-bottom" className=" w-full md:w-1/3">
      <img src="https://i.ibb.co/2vN8MQW/image.png" alt="" />
      <h2 className='text-lg font-semibold my-3 uppercase'>Planning</h2>
      <p className='text-sm text-gray-500 leading-7'>At the heart of every successful project lies meticulous planning. </p>
    </div>    
  </div>
  )
}
