import React,{useCallback, useRef} from 'react'
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

import { Swiper, SwiperSlide } from 'swiper/react';

import style  from './Works.module.css'

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { IoCaretBackSharp, IoCaretForwardSharp } from "react-icons/io5";

import { Autoplay,  Navigation } from 'swiper/modules';
import { Link } from 'react-router-dom';

const Works = () => {
    const sliderRef= useRef(null)

    const handlePre = useCallback(()=>{
        if(!sliderRef.current) return;
        sliderRef.current.swiper.slidePrev()
    },[])


    const handleNext = useCallback(()=>{
        if(!sliderRef.current) return;
        sliderRef.current.swiper.slideNext()
    },[])
  return (
    <div className='max-w-[1170px] bg-green-700/5 py-20 mx-auto px-10 rounded-md'>
    <div className="flex justify-between mb-10  items-center md:px-10">
    <p className='text-primary md:text-2xl text-lg font-semibold'>FEATURED WORK</p>

    <div className="flex gap-5 text-primary ">
   <button onClick={handlePre} className='px-2 hover:text-thardary rounded-sm py-1.5 md:px-5 md:py-2 hover:bg-primary border-primary border'><IoIosArrowBack /></button>
   <button onClick={handleNext} className='px-2 hover:text-thardary rounded-sm py-1.5 md:px-5 md:py-2 hover:bg-primary border-primary border'><IoIosArrowForward /></button>
   </div>
    </div>
    <Swiper
    ref={sliderRef}
    slidesPerView={1}
    spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
       speed={800}
        autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
        modules={[ Autoplay, Navigation]}
        className={style.swiper}
        breakpoints={{
            640: {
                slidesPerView: 1,
                spaceBetween: 0,
            },
            768: {
                slidesPerView: 1,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 30,
            },
        }}
    > 
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/4-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>
    
   </Link>
   </SwiperSlide>
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/2-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>
    
   </Link>
   </SwiperSlide>
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/12/3-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>
    
   </Link>
   </SwiperSlide>
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/11/12-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />

    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>    
   </Link>
   </SwiperSlide>
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/11/house4-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>    
   </Link>
   </SwiperSlide>
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/11/house3-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>    
   </Link>
   </SwiperSlide>
    <SwiperSlide>
   <Link to={`/projects/ads`} class="block card w-full lg:w-[250px] h-[250px] relative overflow-hidden group">
        <div className='absolute top-0 left-0 h-full w-full'>
<img src="https://anpsthemes.com/constructo-new-demos/4/wp-content/uploads/2014/11/house1-360x267.jpg" alt="" srcset="" className='h-full w-full object-cover group-hover:scale-110 transition duration-200' />
    <div className="absolute top-0 left-0 h-full w-full flex items-center justify-center bg-black/40 text-white text-xl">Sonrgaon</div>
        </div>    
   </Link>
   </SwiperSlide>  
   </Swiper>
 </div>
  )
}

export default Works