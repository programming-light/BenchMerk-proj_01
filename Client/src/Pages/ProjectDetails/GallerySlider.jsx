import React, { useCallback, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { Autoplay, Navigation } from 'swiper/modules';
import style from './GallerySlider.module.css'
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const GallerySlider = ({images}) => {
    const sliderRef = useRef(null);

    const handlePre = useCallback(()=>{
        if(!sliderRef.current) return;
        sliderRef.current.swiper.slidePrev()
    }, []);

    const hendleNext = useCallback(()=>{
        if(!sliderRef.current) return;   
        sliderRef.current.swiper.slideNext()     
    },[])
console.log(images)
  return (
    <div className='myContainer  my-10'>
        <Swiper
        ref={sliderRef}
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        pagination={{
            clickable: true,
        }}
        speed={1200}
        autoplay={{
            delay:2000, 
            disableOnInteraction: false,
        }}
        modules={[Autoplay, Navigation]}
        className={style.swiper}        
        >    
        {images && images.map(img=>
        <SwiperSlide key={img} className=' '>
            <div className="h-[70vh]">

            
            <img src={img} alt="" className='h-full w-full object-cover' />
            </div>
        </SwiperSlide>
        )} 
        
        </Swiper>
    </div>
  )
}

export default GallerySlider