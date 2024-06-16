import  {useState} from 'react'
import './home.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
// Import Swiper styles
import 'swiper/css';

// import 'swiper/css/navigation';

// import './styles.css';

// import required modules
import { Autoplay,  Navigation } from 'swiper/modules';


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
        
        
        <div className='relative h-[500px] md:h-screen'>
          {/*--------------- Forward Arrow --------------*/}
        <div className='hidden sm:block'>
        <div className=" swiper-button hidden sm:inline-block image-swiper-button-next">
        <IoIosArrowForward />
      </div>

          {/*--------------- Backwar Arrow --------------*/}
      <div className="swiper-button  image-swiper-button-prev">
        <IoIosArrowBack />
      </div>
        </div>
      <Swiper      
        slidesPerView={1}
        // spaceBetween={30}
        loop={true}
        
        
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
        modules={[Autoplay, Navigation]}
        className="mySwiper w-full h-full"
      >

{constructionCarousel?.map(({img,title, des},idx)=>  <SwiperSlide key={idx} className=' relative bg-cover bg-center'>
          <img src={img} alt="" srcSet="" className='block h-full lg:h-auto lg:-mt-40 w-full'/>
          <div className=' w-full h-full  absolute bg-black/70 inset-0 top-0 left-0'></div>

          <div  className="absolute  aos py-4 px-6 w-[95%] mx-auto md:w-2/3  top-1/2 transform  -translate-y-1/2 md:translate-x-[25%]    ">
        <h1  data-aos-duration="1000"   data-aos-delay="50" data-aos="flip-up" className="text-2xl text-nowrap md:text-4xl lg:text-6xl text-center font-semibold text-fourth textShadow">{title}</h1>
        <p   data-aos-duration="1000"  data-aos-delay="50" data-aos="flip-down" className='text-fourth sm:text-xl md:text-2xl max-w-lg mx-auto mt-8 text-center textShadow '>{des}
        </p>
      </div>
          </SwiperSlide>)}
 </Swiper>
    </div>
        
    </div>
  )
}
