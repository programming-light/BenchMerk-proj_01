
import  {useState} from 'react'

import './Home.css'

import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
// import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';


export const HeroSection = () => {
  const [scroll, setScroll] = useState(false)

  const constructionCarousel = [
    {
      img: "https://i.ibb.co/RgcmJMX/qHoZ5kzJ.jpg",
      title: "Skyline Heights",
      des: "Luxury high-rise condominiums with breathtaking views."
    },
    {
      img: "https://i.ibb.co/tJ9SGhK/FFpasi-5.jpg",
      title: "Urban Oasis Plaza",
      des: "A commercial complex blending modern design with green spaces."
    },
    {
      img: "https://i.ibb.co/dsvYXQd/Oy5gQQ1d.jpg",
      title: "Steel Symphony Bridge",
      des: "Engineering marvel connecting communities with strength and style."
    },
   
  ];
  


  const onChange = () =>{
    if(window.scrollY >= 90){
        setScroll(true)
    }else{
        setScroll(false)
    }
  }
  window.addEventListener("scroll", onChange)
  
  
  return (
   
    <div >
        
        
        <div className='relative h-screen'>
          {/*--------------- Forward Arrow --------------*/}
        <div className=" swiper-button image-swiper-button-next">
        <IoIosArrowForward />
      </div>

          {/*--------------- Backwar Arrow --------------*/}
      <div className="swiper-button image-swiper-button-prev">
        <IoIosArrowBack />
      </div>
      <Swiper      
        slidesPerView={1}
        // spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,          
        }}
        
        speed={1200}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        navigation={{
          nextEl: ".image-swiper-button-next",
          prevEl: ".image-swiper-button-prev",
          disabledClass: "swiper-button-disabled"
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper w-full h-full"
      >

{constructionCarousel?.map(({img,title, des},idx)=>  <SwiperSlide key={idx} className=' relative bg-cover bg-center'>
          <img src={img} alt="" srcSet="" className='block w-full'/>
          <div className=' w-full h-full absolute bg-black/40 inset-0 top-0 left-0'></div>

          <div  className="absolute  py-4 px-6 w-2/3  top-1/2 transform  -translate-y-1/2 translate-x-[25%]    ">
        <h1 className="text-6xl text-center font-semibold text-white textShadow">{title}</h1>
        <p className='text-white text-2xl max-w-lg mx-auto mt-8 text-center textShadow'>{des}
        </p>
      </div>
          </SwiperSlide>)}

       
          {/* <SwiperSlide className=' relative bg-cover bg-center'>
          <img src="https://lirp.cdn-website.com/524ab2f6/dms3rep/multi/opt/Small+Home+Which+Optimises+Property+Value-640w.jpg" alt="" srcSet="" className='block w-full'/>
          <div  className="absolute bg-black/20 py-4 px-6 w-2/3  top-1/2 transform -translate-y-1/2 translate-x-[25%]    ">
        <h1 className="text-6xl text-center font-semibold text-white">Constriction Its Best</h1>
        <p className='text-white text-2xl mt-8 text-center'>Ideal theme for any construction buiness you nedd
          <br />
          With Visual Composer, Revoulation Slider and other awesome <br />
          features, just got batter, With new options you can't go wrong.
        </p>
      </div>
          </SwiperSlide> */}
       
      </Swiper>
    </div>
        
    </div>
  )
}
